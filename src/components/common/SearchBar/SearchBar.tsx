import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';

interface Props {
  placeholder?: string;
  id: string;
  className?: string;
}

const SearchBar = ({ placeholder, id, className = '' }: Props) => {
  const [searchParams, setSearchParams] = useSearchParams('');

  const searchHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.currentTarget.value;
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      if (value) next.set('q', value);
      else next.delete('q');
      return next;
    });
  };
  return (
    <div
      className={`${className} flex items-center p-3 border border-field rounded-lg bg-field-bg focus-within:border-accent hover:border-accent transition`}
    >
      <Search className="size-5 mr-2" aria-hidden />

      <input
        className="w-full border-none outline-none focus:ring-0 bg-transparent text-sm font-medium text-content"
        type="search"
        placeholder={placeholder}
        id={id}
        name={id}
        value={searchParams.get('q') ?? ''}
        onChange={searchHandler}
      />
    </div>
  );
};

export default SearchBar;
