import { Outlet, ScrollRestoration } from 'react-router';
import AppShell from '../components/layout/AppShell';

const RootLayout = () => (
  <AppShell>
    <Outlet />
    <ScrollRestoration />
  </AppShell>
);

export default RootLayout;
