import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import RootLayout from './layouts/Root';
import ErrorPage from './pages/Error/Error';
import HomePage from './pages/Home/Home';
import AccountPage from './pages/Account/Account';
import CheckoutPage from './pages/Checkout/Checkout';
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
        path: '/account',
        element: <AccountPage />,
      },
      {
        path: '/checkout',
        element: <CheckoutPage />,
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
