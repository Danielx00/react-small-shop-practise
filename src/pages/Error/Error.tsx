import { useEffect } from 'react';
import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import AppShell from '../../components/layout/AppShell';

const getErrorContent = (error: unknown) => {
  if (isRouteErrorResponse(error) && error.status === 404) {
    return {
      title: 'Page not found',
      message: "The page you're looking for doesn't exist or has been moved.",
    };
  }
  if (isRouteErrorResponse(error)) {
    return { title: `Error ${error.status}`, message: error.statusText || 'Something went wrong.' };
  }
  return {
    title: 'Something went wrong',
    message: 'An unexpected error occurred. Please try again later.',
  };
};

const ErrorPage = () => {
  const error = useRouteError();
  const { title, message } = getErrorContent(error);

  useEffect(() => {
    if (import.meta.env.DEV) console.error(error);
  }, [error]);

  return (
    <AppShell>
      <section className="flex flex-1 items-center justify-center py-10">
        <div className="flex w-full max-w-md flex-col items-center rounded-2xl border border-line bg-surface p-8 text-center shadow-sm">
          <h1 className="mb-2 text-2xl font-bold text-content">{title}</h1>
          <p className="mb-6 text-sm text-muted">{message}</p>
          <Link
            to="/"
            className="flex items-center text-sm text-subtle transition-colors hover:text-muted"
          >
            <ArrowLeft aria-hidden className="mr-1 h-4 w-4" />
            Back to products
          </Link>
        </div>
      </section>
    </AppShell>
  );
};

export default ErrorPage;
