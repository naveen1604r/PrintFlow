
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Mail,
  ChevronDown,
  ShoppingCart,
  PackageSearch,
  Menu,
  X,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';

function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  const { cartItems } = useCart();
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileProductsOpen(false);
    setDropdownOpen(false);
  }, [location.pathname, location.search]);

  const categories = [
    { id: 1, name: 'Business Cards' },
    { id: 2, name: 'Wedding Invitations' },
    { id: 3, name: 'Flyers & Brochures' },
    { id: 4, name: 'Bill Books' },
    { id: 5, name: 'Stickers & Labels' },
  ];

  const navLinkClass =
    "relative inline-flex items-center gap-1.5 py-1 transition-colors duration-300 hover:text-[#800020] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#800020] after:transition-all after:duration-300 hover:after:w-full";

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileProductsOpen(false);
  };

  const handleAboutClick = (e) => {
    e.preventDefault();
    closeMobileMenu();

    if (window.location.pathname !== '/') {
      window.location.href = '/#about';
      return;
    }

    document.getElementById('about')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <header className="absolute left-0 top-0 z-30 w-full px-2 pt-3 sm:px-8 sm:pt-6">

      <nav className="relative mx-auto flex w-full max-w-[1360px] items-center justify-between gap-1.5 rounded-2xl border border-white/70 bg-white/90 px-2.5 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.06)] backdrop-blur-md sm:gap-5 sm:rounded-full sm:px-6 sm:py-3.5">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="flex min-w-0 shrink items-center gap-1.5 sm:gap-2.5"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#800020] text-lg font-extrabold text-white shadow-sm sm:h-9 sm:w-9 sm:text-xl">
            P
          </div>

          <span className="whitespace-nowrap text-base font-extrabold tracking-tight text-[#800020] sm:text-2xl">
            PrintFlow<span className="text-[#E8A0A8]">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-7 text-[15px] font-medium text-[#211B1D] lg:flex">

          <li>
            <Link
              to="/"
              className={`${navLinkClass} font-semibold text-[#800020] hover:text-[#650019]`}
            >
              Home
            </Link>
          </li>

          {/* Products Dropdown */}
          <li
            className="relative py-2"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <Link to="/products" className={navLinkClass}>
              Products
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </Link>

            {dropdownOpen && (
              <div className="absolute left-0 top-full w-56 rounded-2xl border border-gray-100 bg-white p-2 shadow-xl">
                {categories.map((item) => (
                  <Link
                    key={item.id}
                    to={`/products?category=${item.id}`}
                    onClick={() => setDropdownOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm text-gray-700 transition-colors hover:bg-[#FFF4F3] hover:text-[#800020]"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </li>

          <li>
            <a
              href="/#about"
              onClick={handleAboutClick}
              className={navLinkClass}
            >
              About
            </a>
          </li>

          <li>
            <Link to="/track-order" className={navLinkClass}>
              <PackageSearch size={17} />
              Track Order
            </Link>
          </li>

          <li>
            <Link to="/contact" className={navLinkClass}>
              Contact
            </Link>
          </li>

        </ul>

        {/* Cart, Quote and Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">

          {/* Cart */}
          <Link
            to="/cart"
            onClick={closeMobileMenu}
            aria-label="Shopping cart"
            className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#800020]/20 bg-white text-[#800020] transition-all hover:border-[#800020] hover:bg-[#FFF4F3] sm:h-11 sm:w-11"
          >
            <ShoppingCart size={18} />

            {cartItems.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#800020] px-1 text-xs font-bold text-white">
                {cartItems.length}
              </span>
            )}
          </Link>

          {/* Get a Quote */}
          <Link
            to="/contact"
            onClick={closeMobileMenu}
            aria-label="Get a Quote"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#800020] text-white shadow-md transition-all hover:bg-[#650019] active:scale-95 sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3"
          >
            <Mail className="h-4 w-4" />
            <span className="hidden sm:inline">Get a Quote</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#800020]/20 bg-white text-[#800020] transition hover:bg-[#FFF4F3] lg:hidden sm:h-11 sm:w-11"
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>

        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="absolute left-0 right-0 top-full mt-2 max-h-[75vh] overflow-y-auto rounded-2xl border border-[#800020]/10 bg-white p-3 shadow-xl sm:p-4 lg:hidden">

            <div className="flex flex-col gap-1 text-sm font-medium text-[#211B1D]">

              <Link
                to="/"
                onClick={closeMobileMenu}
                className="rounded-xl px-4 py-3 transition hover:bg-[#FFF4F3] hover:text-[#800020]"
              >
                Home
              </Link>

              {/* Mobile Products */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                  aria-expanded={mobileProductsOpen}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition hover:bg-[#FFF4F3] hover:text-[#800020]"
                >
                  Products

                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-200 ${
                      mobileProductsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {mobileProductsOpen && (
                  <div className="ml-4 border-l-2 border-[#800020]/20 py-1 pl-3">

                    <Link
                      to="/products"
                      onClick={closeMobileMenu}
                      className="block rounded-lg px-3 py-2.5 font-semibold text-[#800020] hover:bg-[#FFF4F3]"
                    >
                      View All Products
                    </Link>

                    {categories.map((item) => (
                      <Link
                        key={item.id}
                        to={`/products?category=${item.id}`}
                        onClick={closeMobileMenu}
                        className="block rounded-lg px-3 py-2.5 text-gray-600 transition hover:bg-[#FFF4F3] hover:text-[#800020]"
                      >
                        {item.name}
                      </Link>
                    ))}

                  </div>
                )}
              </div>

              <a
                href="/#about"
                onClick={handleAboutClick}
                className="rounded-xl px-4 py-3 transition hover:bg-[#FFF4F3] hover:text-[#800020]"
              >
                About
              </a>

              <Link
                to="/track-order"
                onClick={closeMobileMenu}
                className="flex items-center gap-2 rounded-xl px-4 py-3 transition hover:bg-[#FFF4F3] hover:text-[#800020]"
              >
                <PackageSearch size={17} />
                Track Order
              </Link>

              <Link
                to="/contact"
                onClick={closeMobileMenu}
                className="rounded-xl px-4 py-3 transition hover:bg-[#FFF4F3] hover:text-[#800020]"
              >
                Contact
              </Link>

            </div>
          </div>
        )}

      </nav>
    </header>
  );
}

export default Navbar;
