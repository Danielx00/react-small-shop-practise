import { NavLink, Link, useLocation } from 'react-router-dom';
import appLogo from '../../assets/logo.png';

import SearchBar from '../common/SearchBar/SearchBar';
import { useContext } from 'react';
import ThemeContext from '../../context/ThemeContext';
import { ShoppingCart, Moon, Sun } from 'lucide-react';
import { useAppSelector } from '../../store/cart/hooks';
import { useAppDispatch } from '../../store/cart/hooks';
import { toggleCart } from '../../store/cart/cart-slice';

interface Routes {
  to: string;
  end?: boolean;
  name: string;
}

const iconClasses = `border border-line rounded-lg cursor-pointer transition duration-300 hover:bg-active-bg hover:-translate-y-0.5 hover:scale-105
         h-11 w-11`;

const baseNavItemClasses = 'font-medium transition duration-200';

const defaultNavItemClasses = `${baseNavItemClasses} text-subtle hover:text-content`;

const activeItemClasses = `${baseNavItemClasses} text-content`;

const routes: Routes[] = [
  {
    to: '/',
    end: true,
    name: 'Products',
  },
  {
    to: '/account',
    end: false,
    name: 'Account',
  },
];
const Header = () => {
  const { toggleTheme, theme } = useContext(ThemeContext);
  const cartCount = useAppSelector(state => state.cart.totalQuantity);
  const dispatch = useAppDispatch();
  const { pathname } = useLocation();
  const isCheckoutPage = pathname === '/checkout';

  const handleOpenCart = () => {
    dispatch(toggleCart());
  };
  return (
    <>
      <header className="sticky top-0 z-50 bg-surface border-b border-line">
        <div className="mx-auto flex w-full max-w-360 items-center justify-between gap-8 p-4 md:justify-start md:px-8 md:py-4.5 lg:gap-10">
          <Link to="/" className="flex items-center shrink-0">
            <img
              className="mr-2 w-8 h-8 md:w-9 md:h-8 object-cover cursor-pointer"
              alt="Logo"
              src={appLogo}
            />
            <p className="text-2xl md:text-3xl text-content font-medium">Mini Shop</p>
          </Link>
          <nav className="hidden md:block shrink-0">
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
              <button
                className={iconClasses}
                onClick={toggleTheme}
                type="button"
                aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
              >
                {theme === 'light' ? (
                  <Moon aria-hidden className="size-5 mx-auto" />
                ) : (
                  <Sun aria-hidden className="size-5 mx-auto" />
                )}
              </button>
              {!isCheckoutPage && (
                <button
                  aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
                  className={`${iconClasses} relative`}
                  type="button"
                  onClick={handleOpenCart}
                >
                  <ShoppingCart aria-hidden className="size-5 mx-auto" />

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
    </>
  );
};

export default Header;
