import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
  sendEmailVerification,
  deleteUser,
  User as FirebaseUser
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { authService, userService, DEMO_TOKEN_KEY, DEMO_USER_KEY } from '../services/backendApi';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  demoLogin: () => Promise<User>;
  register: (username: string, email: string, password: string) => Promise<void>;
  updateUser: (updateData: { username?: string; email?: string; currentPassword?: string; newPassword?: string }) => Promise<void>;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
  deleteAccount: () => Promise<void>;
  isLoading: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function FirebaseAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);

  // Listen to Firebase auth state changes and restore demo session if present
  useEffect(() => {
    let active = true;
    const demoToken = localStorage.getItem(DEMO_TOKEN_KEY);
    const demoUserRaw = localStorage.getItem(DEMO_USER_KEY);

    if (demoToken && demoUserRaw) {
      try {
        const parsedDemoUser = JSON.parse(demoUserRaw) as User;
        setUser(parsedDemoUser);
        setIsLoading(false);
        authService.verify().catch(() => {
          if (!active) return;
          authService.clearDemoAuth();
          setUser(null);
        });
      } catch {
        authService.clearDemoAuth();
      }
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        authService.clearDemoAuth();
        setFirebaseUser(firebaseUser);
        // Fetch additional user data from Firestore
        await loadUserData(firebaseUser.uid);
      } else if (!localStorage.getItem(DEMO_TOKEN_KEY)) {
        setFirebaseUser(null);
        setUser(null);
        // Clear Firebase user ID from localStorage on logout
        localStorage.removeItem('firebaseUserId');
        localStorage.removeItem('user');
      }
      if (active) setIsLoading(false);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  // Load user data from Firestore
  const loadUserData = async (uid: string) => {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      
      if (userDoc.exists()) {
        const userData = userDoc.data();
        const userObj = {
          id: uid,
          username: userData.username || 'User',
          email: userData.email || '',
          totalPoints: userData.totalPoints || 0,
          currentStreak: userData.currentStreak || 0,
          level: userData.level || 1,
          isAdmin: userData.isAdmin || false,
          role: userData.role || 'user',
        };
        
        setUser(userObj);
        
        // Store user ID in localStorage for API authentication
        // The backend expects the Firebase UID as the Bearer token
        localStorage.setItem('firebaseUserId', uid);
        // Also store user object for compatibility
        localStorage.setItem('user', JSON.stringify(userObj));

        // Update last login
        await updateDoc(doc(db, 'users', uid), {
          lastLoginDate: serverTimestamp(),
          lastActivity: serverTimestamp()
        });

        // Update streak
        await updateStreak(uid, userData);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  // Update user streak
  const updateStreak = async (uid: string, userData: any) => {
    try {
      const now = new Date();
      const lastLogin = userData.lastLoginDate ? userData.lastLoginDate.toDate() : new Date();
      const daysDiff = Math.floor((now.getTime() - lastLogin.getTime()) / (1000 * 60 * 60 * 24));
      
      let newStreak = userData.currentStreak || 0;
      if (daysDiff === 1) {
        newStreak += 1;
      } else if (daysDiff > 1) {
        newStreak = 1;
      }

      if (newStreak !== userData.currentStreak) {
        await updateDoc(doc(db, 'users', uid), {
          currentStreak: newStreak
        });
      }
    } catch (error) {
      console.error('Error updating streak:', error);
    }
  };

  // Demo login function (standard user only; posts to backend and receives real signed JWT)
  const demoLogin = async (): Promise<User> => {
    try {
      if (auth.currentUser) {
        await signOut(auth);
      }
      const data = await authService.demoLogin();
      const demoUser: User = data.user;
      setFirebaseUser(null);
      setUser(demoUser);
      localStorage.setItem('user', JSON.stringify(demoUser));
      return demoUser;
    } catch (error: any) {
      console.error('Demo login error:', error);
      throw new Error(error?.response?.data?.error || 'Demo login failed. Please check that the backend server is running.');
    }
  };

  // Login function
  const login = async (email: string, password: string) => {
    try {
      authService.clearDemoAuth();
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      await loadUserData(userCredential.user.uid);
    } catch (error: any) {
      console.error('Login error:', error);
      
      // Provide user-friendly error messages
      let errorMessage = 'Login failed. Please try again.';
      if (error.code === 'auth/user-not-found') {
        errorMessage = 'No user found with this email address.';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Incorrect password.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email address.';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Too many failed login attempts. Please try again later.';
      }
      
      throw new Error(errorMessage);
    }
  };

  // Register function
  const register = async (username: string, email: string, password: string) => {
    try {
      // Create Firebase auth user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update display name
      await updateProfile(userCredential.user, {
        displayName: username
      });

      // Send email verification to prevent fake emails
      try {
        await sendEmailVerification(userCredential.user, {
          url: window.location.origin + '/auth?verified=true',
          handleCodeInApp: false
        });
        console.log('Email verification sent');
      } catch (verificationError: any) {
        console.warn('Failed to send verification email:', verificationError);
        // Continue with registration even if email verification fails
        // The user can verify later
      }

      // Create user document in Firestore with emailVerified flag
      await setDoc(doc(db, 'users', userCredential.user.uid), {
        username,
        email,
        emailVerified: false, // Track verification status
        level: 1,
        totalPoints: 0,
        currentStreak: 0,
        isAdmin: false,
        role: 'user',
        isActive: true,
        isBanned: false,
        createdAt: serverTimestamp(),
        lastLoginDate: serverTimestamp(),
        lastActivity: serverTimestamp()
      });

      // Load the user data
      await loadUserData(userCredential.user.uid);
    } catch (error: any) {
      console.error('Registration error:', error);
      
      // Provide user-friendly error messages
      let errorMessage = 'Registration failed. Please try again.';
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'An account with this email already exists.';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'Password should be at least 6 characters.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email address.';
      }
      
      throw new Error(errorMessage);
    }
  };

  // Update user profile
  const updateUser = async (updateData: { 
    username?: string; 
    email?: string; 
    currentPassword?: string; 
    newPassword?: string 
  }) => {
    if (!firebaseUser) {
      throw new Error('No user logged in');
    }

    try {
      const updates: any = {};

      // Update username
      if (updateData.username && updateData.username !== user?.username) {
        await updateProfile(firebaseUser, {
          displayName: updateData.username
        });
        updates.username = updateData.username;
      }

      // Update password
      if (updateData.newPassword && updateData.currentPassword) {
        // Re-authenticate user first
        const credential = EmailAuthProvider.credential(
          firebaseUser.email!,
          updateData.currentPassword
        );
        await reauthenticateWithCredential(firebaseUser, credential);
        
        // Update password
        await updatePassword(firebaseUser, updateData.newPassword);
      }

      // Update Firestore document if there are changes
      if (Object.keys(updates).length > 0) {
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          ...updates,
          lastActivity: serverTimestamp()
        });
        
        // Reload user data
        await loadUserData(firebaseUser.uid);
      }
    } catch (error: any) {
      console.error('Profile update error:', error);
      
      let errorMessage = 'Failed to update profile.';
      if (error.code === 'auth/wrong-password') {
        errorMessage = 'Current password is incorrect.';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'New password should be at least 6 characters.';
      }
      
      throw new Error(errorMessage);
    }
  };

  // Logout function
  const logout = async () => {
    try {
      authService.logout();
      if (auth.currentUser) {
        await signOut(auth);
      }
      setUser(null);
      setFirebaseUser(null);
      // Clear Firebase user ID from localStorage
      localStorage.removeItem('firebaseUserId');
      localStorage.removeItem('user');
    } catch (error) {
      console.error('Logout error:', error);
      throw new Error('Failed to logout. Please try again.');
    }
  };

  // Refresh user data from Firestore
  const refreshUser = async () => {
    if (firebaseUser) {
      await loadUserData(firebaseUser.uid);
    }
  };

  // Delete account permanently
  const deleteAccount = async () => {
    try {
      if (firebaseUser?.metadata?.lastSignInTime) {
        const lastSignInMs = new Date(firebaseUser.metadata.lastSignInTime).getTime();
        if (Number.isFinite(lastSignInMs) && Date.now() - lastSignInMs > 4 * 60 * 1000) {
          throw new Error('For security, please log out and sign back in before deleting your account.');
        }
      }
      await userService.deleteAccount();
      if (firebaseUser) {
        await deleteDoc(doc(db, 'users', firebaseUser.uid));
        await deleteUser(firebaseUser);
      }
      authService.logout();
      setUser(null);
      setFirebaseUser(null);
      localStorage.removeItem('firebaseUserId');
      localStorage.removeItem('user');
      if (user?.id) {
        localStorage.removeItem(`walrus_hygiene_${user.id}`);
      }
    } catch (error: unknown) {
      console.error('Delete account error:', error);
      const err = error as { code?: string; message?: string };
      if (err?.code === 'auth/requires-recent-login') {
        throw new Error('For security, please log out and sign back in before deleting your account.');
      }
      throw new Error(err?.message || 'Failed to delete account. Please try again.');
    }
  };

  const isAdmin = user?.isAdmin || user?.role === 'admin' || user?.role === 'superadmin' || user?.role === 'moderator' || false;

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      demoLogin,
      register, 
      updateUser, 
      refreshUser,
      logout, 
      deleteAccount,
      isLoading, 
      isAdmin 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
