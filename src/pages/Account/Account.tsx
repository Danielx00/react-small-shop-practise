import { Link } from 'react-router-dom';
import { ArrowLeft, Hammer, UserRound } from 'lucide-react';

const AccountPage = () => {
  return (
    <section className="flex flex-1 items-center justify-center py-10">
      <div className="flex w-full max-w-md flex-col items-center rounded-2xl border border-line bg-surface p-8 text-center shadow-sm">
        <div className="relative mb-6">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-line">
            <UserRound className="h-12 w-12 text-muted" />
          </div>
          <div className="absolute -right-1 -bottom-1 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface">
            <Hammer className="h-5 w-5 text-content" />
          </div>
        </div>

        <h1 className="mb-2 text-2xl font-bold text-content">Account page</h1>
        <p className="mb-6 text-sm text-muted">
          We're working on this page. Check back soon!
        </p>

        <Link
          to="/"
          className="flex items-center text-sm text-subtle transition-colors hover:text-muted"
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          Back to home
        </Link>
      </div>
    </section>
  );
};

export default AccountPage;
