import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import RootLayout from './layouts/Root';
import ErrorPage from './pages/Error/Error';
import HomePage from './pages/Home/Home';
import DealsPage from './pages/Deals/Deals';
import AccountPage from './pages/Account/Account';
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: '/deals',
        element: <DealsPage />,
      },
      {
        path: '/account',
        element: <AccountPage />,
      },
    ],
  },
]);
function App() {
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
}

export default App;
