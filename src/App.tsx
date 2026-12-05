import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { keepAliveService } from './services/backendApi';
import ServerWakeMonitor from './components/ServerWakeMonitor';

function App() {
  useEffect(() => {
    // Set up interval to ping every 10 minutes (600000 ms)
    // This ensures the server stays awake (Render sleeps after 15 min of inactivity)
    const intervalId = setInterval(() => {
      keepAliveService.ping();
    }, 10 * 60 * 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <>
      <RouterProvider router={router} />
      <ServerWakeMonitor />
    </>
  );
}

export default App;