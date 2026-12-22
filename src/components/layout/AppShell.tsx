import type { ReactNode } from 'react';
import Header from './Header';
import CartModal from '../../features/cart/components/CartModal';

const AppShell = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-screen flex-col">
    <Header />
    <main className="px-4 md:px-8 mx-auto w-full max-w-360 flex flex-1 flex-col">{children}</main>
    <CartModal />
  </div>
);

export default AppShell;
