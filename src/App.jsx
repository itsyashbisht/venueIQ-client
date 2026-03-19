// CUSTOM IMPORTS
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import Dashboard from './Pages/Dashboard';
import History from './Pages/History';

// ROUTING
const ROUTER = createBrowserRouter([
  {
    // PARENT ROUTE
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'history',
        element: <History />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={ROUTER} />;
}

export default App;
