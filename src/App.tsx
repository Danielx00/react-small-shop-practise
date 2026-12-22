import { createBrowserRouter, RouterProvider } from 'react-router';
import RootLayout from './layouts/Root';
import ErrorPage from './pages/Error/Error';
import HomePage from './pages/Home/Home';

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: ErrorPage,
    children: [
      { index: true, Component: HomePage },
      {
        path: 'account',
        lazy: async () => ({ Component: (await import('./pages/Account/Account')).default }),
      },
      {
        path: 'checkout',
        lazy: async () => ({ Component: (await import('./pages/Checkout/Checkout')).default }),
      },
    ],
  },
]);

const App = () => <RouterProvider router={router} />;

export default App;
