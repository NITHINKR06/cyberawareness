import React, { useState, useEffect } from 'react';
import { getApiBaseUrl, getFirebaseIdToken } from '../../services/backendApi';
import { toastService } from '../../utils/toast';
import DataTable, { Column } from './shared/DataTable';
import { Avatar, Button, Chip, Modal, PageHeader, Select, Tabs } from '../../components/ui';

interface UserRow extends Record<string, unknown> {
  _id: string;
  username: string;
  email: string;
  role: string;
  isBanned: boolean;
  isActive: boolean;
  level: number;
  totalPoints: number;
  createdAt: string;
}

const UsersManager: React.FC = () => {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [selectedUser, setSelectedUser] = useState<UserRow | null>(null);
  const [selectedRole, setSelectedRole] = useState('user');
  const [showBanModal, setShowBanModal] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const token = await getFirebaseIdToken();
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '10',
        search: searchQuery,
      });
      const response = await fetch(`${getApiBaseUrl()}/admin/users?${params}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        const list: UserRow[] = Array.isArray(data.users) ? data.users : [];
        setUsers(list);
        setTotalPages(data.totalPages || 1);
        setTotalUsers(data.totalUsers || list.length);
        if (!selectedUser && list.length > 0) {
          setSelectedUser(list[0]);
          setSelectedRole(list[0].role || 'user');
        }
      }
    } catch {
      // keep empty
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, searchQuery]);

  const handleSaveRole = async () => {
    if (!selectedUser) return;
    try {
      const token = await getFirebaseIdToken();
      const res = await fetch(`${getApiBaseUrl()}/admin/users/${selectedUser._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ role: selectedRole }),
      });
      if (res.ok) {
        toastService.success('User updated.');
        fetchUsers();
      } else {
        toastService.error('Could not update user.');
      }
    } catch {
      toastService.error('Could not update user.');
    }
  };

  const handleBanToggle = async () => {
    if (!selectedUser) return;
    try {
      const token = await getFirebaseIdToken();
      const res = await fetch(`${getApiBaseUrl()}/admin/users/${selectedUser._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isBanned: !selectedUser.isBanned }),
      });
      if (res.ok) {
        toastService.success(selectedUser.isBanned ? 'User unbanned.' : 'User banned.');
        setShowBanModal(false);
        fetchUsers();
      }
    } catch {
      toastService.error('Action failed.');
    }
  };

  const filteredUsers = users.filter((u) => {
    if (roleFilter === 'All') return true;
    if (roleFilter === 'Banned') return u.isBanned;
    if (roleFilter === 'Admins') return u.role === 'admin' || u.role === 'superadmin';
    if (roleFilter === 'Moderators') return u.role === 'moderator';
    return true;
  });

  const columns: Column<UserRow>[] = [
    {
      key: 'username',
      label: 'User',
      render: (_, row) => (
        <div className="flex items-center gap-2.5">
          <Avatar name={row.username} id={row._id} size={34} />
          <div className="flex flex-col">
            <b className="font-semibold text-ink dark:text-ground">{row.username}</b>
            <span className="text-[12px] text-secondary dark:text-secondary-dark">
              {row.email}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      label: 'Role',
      render: (val) => <span className="capitalize">{String(val || 'user')}</span>,
    },
    { key: 'level', label: 'Level' },
    {
      key: 'totalPoints',
      label: 'Points',
      render: (val) => <span className="tabular-nums">{Number(val || 0).toLocaleString()}</span>,
    },
    {
      key: 'isBanned',
      label: 'Status',
      render: (_, row) => (
        <Chip tone={row.isBanned ? 'scam' : row.isActive ? 'safe' : 'neutral'}>
          {row.isBanned ? 'Banned' : row.isActive ? 'Active' : 'Inactive'}
        </Chip>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        isAdmin
        title="Users"
        count={totalUsers.toLocaleString()}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="search"
              aria-label="Search users"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search name or email…"
              className="h-11 w-[240px] px-4 rounded-full bg-surface text-[14px] text-ink border-0 focus:outline-none dark:bg-surface-dark dark:text-ground"
            />
            <Tabs
              variant="pills"
              ariaLabel="Filter users"
              value={roleFilter}
              onChange={setRoleFilter}
              items={[
                { id: 'All', label: 'All' },
                { id: 'Admins', label: 'Admins' },
                { id: 'Moderators', label: 'Moderators' },
                { id: 'Banned', label: 'Banned' },
              ]}
            />
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-8">
          <DataTable
            columns={columns}
            data={filteredUsers}
            loading={loading}
            selectedId={selectedUser?._id}
            onSelectRow={(row) => {
              setSelectedUser(row);
              setSelectedRole(row.role || 'user');
            }}
            onEdit={(row) => {
              setSelectedUser(row);
              setSelectedRole(row.role || 'user');
            }}
            pagination={{
              currentPage,
              totalPages,
              onPageChange: setCurrentPage,
            }}
          />
        </div>

        <aside
          aria-label="Edit user"
          className="lg:col-span-4 bg-lilac rounded-3xl p-6 flex flex-col gap-4 dark:bg-lilac-dark"
        >
          {selectedUser ? (
            <>
              <div className="flex items-center gap-3.5">
                <Avatar name={selectedUser.username} id={selectedUser._id} size={56} />
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-display text-[24px] font-bold text-ink dark:text-ground truncate">
                    {selectedUser.username}
                  </span>
                  <span className="text-[13px] text-lilac-ink dark:text-lilac-ink-dark truncate">
                    {selectedUser.email}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="bg-surface rounded-input p-3 dark:bg-surface-dark">
                  <span className="font-display text-[22px] font-bold block tabular-nums">
                    {(selectedUser.totalPoints || 0).toLocaleString()}
                  </span>
                  <span className="text-[12px] text-secondary dark:text-secondary-dark">
                    points
                  </span>
                </div>
                <div className="bg-surface rounded-input p-3 dark:bg-surface-dark">
                  <span className="font-display text-[22px] font-bold block tabular-nums">
                    {selectedUser.level || 1}
                  </span>
                  <span className="text-[12px] text-secondary dark:text-secondary-dark">
                    level
                  </span>
                </div>
                <div className="bg-surface rounded-input p-3 dark:bg-surface-dark">
                  <span className="font-display text-[22px] font-bold block">
                    {selectedUser.isBanned ? 'Yes' : 'No'}
                  </span>
                  <span className="text-[12px] text-secondary dark:text-secondary-dark">
                    banned
                  </span>
                </div>
              </div>

              <Select
                label="Role"
                onLilacPanel
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                options={[
                  { value: 'user', label: 'User' },
                  { value: 'moderator', label: 'Moderator' },
                  { value: 'admin', label: 'Admin' },
                  { value: 'superadmin', label: 'Super Admin' },
                ]}
              />

              <Button onClick={handleSaveRole}>Save changes</Button>
              <Button variant="destructive" onClick={() => setShowBanModal(true)}>
                {selectedUser.isBanned ? 'Unban user…' : 'Ban user…'}
              </Button>
            </>
          ) : (
            <p className="text-[14px] text-lilac-ink dark:text-lilac-ink-dark m-0">
              Select a user row to edit role or status.
            </p>
          )}
        </aside>
      </div>

      <Modal
        open={showBanModal}
        onClose={() => setShowBanModal(false)}
        title={selectedUser?.isBanned ? 'Unban user?' : 'Ban user?'}
        description={
          selectedUser?.isBanned
            ? `Restore access for ${selectedUser?.username}?`
            : `${selectedUser?.username} will lose access to posting and checks.`
        }
        actions={
          <>
            <Button variant="secondary" onClick={() => setShowBanModal(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleBanToggle}>
              {selectedUser?.isBanned ? 'Unban' : 'Ban user'}
            </Button>
          </>
        }
      />
    </div>
  );
};

export default UsersManager;
