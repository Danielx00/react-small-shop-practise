import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import { ThemeContextProvider } from '../context/ThemeContext';
import CheckoutCart from '../features/dashboard/components/CheckoutCart';

const RootLayout = () => {
  return (
    <ThemeContextProvider>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="px-4 md:px-8 mx-auto w-full max-w-360 flex flex-1 flex-col">
          <CheckoutCart />
          <Outlet />
        </main>
      </div>
    </ThemeContextProvider>
  );
};

export default RootLayout;
