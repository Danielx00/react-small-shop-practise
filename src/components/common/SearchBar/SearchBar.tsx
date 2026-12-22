import type { ChangeEvent } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { Search } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

interface Props {
  placeholder?: string;
  id: string;
  className?: string;
}

const SEARCH_PAGE = '/';

const SearchBar = ({ placeholder, id, className }: Props) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.currentTarget.value;

    // Products are only listed on the home page, so searching from elsewhere takes user there.
    if (pathname !== SEARCH_PAGE) {
      void navigate({
        pathname: SEARCH_PAGE,
        search: value ? `?q=${encodeURIComponent(value)}` : '',
      });
      return;
    }

    // `replace` so each keystroke doesn't add a browser history entry.
    setSearchParams(
      prev => {
        const next = new URLSearchParams(prev);
        if (value) next.set('q', value);
        else next.delete('q');
        return next;
      },
      { replace: true }
    );
  };

  return (
    <search
      className={twMerge(
        'flex items-center p-3 border border-field rounded-lg bg-field-bg focus-within:border-accent-line hover:border-accent-line transition',
        className
      )}
    >
      <Search className="size-5 mr-2" aria-hidden />

      <input
        className="w-full border-none outline-none focus:ring-0 bg-transparent text-sm font-medium text-content"
        type="search"
        aria-label={placeholder ?? 'Search'}
        placeholder={placeholder}
        id={id}
        name={id}
        value={pathname === SEARCH_PAGE ? (searchParams.get('q') ?? '') : ''}
        onChange={handleChange}
      />
    </search>
  );
};

export default SearchBar;
