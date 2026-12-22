import { NavLink, Link, useLocation } from 'react-router';
import { ShoppingCart, Moon, Sun, UserRound } from 'lucide-react';
import appLogo from '../../assets/logo.png';
import SearchBar from '../common/SearchBar/SearchBar';
import { useTheme } from '../../context/theme/useTheme';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { openCart, selectCartCount } from '../../store/cart/cart-slice';
import { SHOP_NAME } from '../../config/shop';

interface NavRoute {
  to: string;
  end?: boolean;
  name: string;
}

const iconClasses =
  'flex items-center justify-center border border-line rounded-lg cursor-pointer transition duration-300 hover:bg-active-bg motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-105 h-11 w-11';

const baseNavItemClasses = 'font-medium transition duration-200';
const defaultNavItemClasses = `${baseNavItemClasses} text-subtle hover:text-content`;
const activeItemClasses = `${baseNavItemClasses} text-content`;

const routes: NavRoute[] = [
  { to: '/', end: true, name: 'Products' },
  { to: '/account', name: 'Account' },
];

const Header = () => {
  const { toggleTheme, theme } = useTheme();
  const cartCount = useAppSelector(selectCartCount);
  const dispatch = useAppDispatch();
  const { pathname } = useLocation();
  const isCheckoutPage = pathname === '/checkout';

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-line">
      <div className="mx-auto flex w-full max-w-360 items-center justify-between gap-8 p-4 md:justify-start md:px-8 md:py-4.5 lg:gap-10">
        <Link to="/" className="flex items-center shrink-0">
          <img className="mr-2 w-8 h-8 md:w-9 md:h-8 object-cover" alt="" src={appLogo} />
          <p className="text-2xl md:text-3xl text-content font-medium">{SHOP_NAME}</p>
        </Link>
        <nav aria-label="Main" className="hidden md:block shrink-0">
          <ul className="flex items-center gap-6 text-lg">
            {routes.map(item => (
              <li key={item.name}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    isActive ? activeItemClasses : defaultNavItemClasses
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex gap-4 items-center min-w-0 md:ml-auto">
          {!isCheckoutPage && (
            <SearchBar
              id="search-desktop"
              placeholder="Search products"
              className="hidden lg:flex w-75"
            />
          )}

          <div className="flex gap-2 shrink-0">
            <NavLink to="/account" aria-label="Account" className={`${iconClasses} md:hidden`}>
              <UserRound aria-hidden className="size-5" />
            </NavLink>
            <button
              className={iconClasses}
              onClick={toggleTheme}
              type="button"
              aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            >
              {theme === 'light' ? (
                <Moon aria-hidden className="size-5" />
              ) : (
                <Sun aria-hidden className="size-5" />
              )}
            </button>
            {!isCheckoutPage && (
              <button
                aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
                className={`${iconClasses} relative`}
                type="button"
                onClick={() => dispatch(openCart())}
              >
                <ShoppingCart aria-hidden className="size-5" />

                {cartCount > 0 && (
                  <span
                    key={cartCount}
                    aria-hidden
                    className="motion-safe:animate-pop flex items-center justify-center text-xs absolute font-semibold -top-2 -right-2 min-w-5 h-5 px-1 rounded-full text-on-accent bg-accent"
                  >
                    {cartCount}
                  </span>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
