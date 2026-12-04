import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import { ThemeContextProvider } from '../context/ThemeContext';

const RootLayout = () => {
  return (
    <ThemeContextProvider>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="mx-4 md:mx-8 lg:mx-20 flex flex-1 flex-col">
          <Outlet />
        </main>
      </div>
    </ThemeContextProvider>
  );
};

export default RootLayout;
