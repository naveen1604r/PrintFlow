
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from 'lucide-react';

function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-[#211B1D] px-4 pt-12 text-white sm:px-8 sm:pt-16">
      <div className="mx-auto max-w-[1360px]">

        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 min-[480px]:grid-cols-2 md:gap-12 md:pb-14 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link
              to="/"
              onClick={handleScrollToTop}
              className="inline-flex items-center gap-2.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#7A0C2E] text-xl font-extrabold text-white">
                P
              </div>

              <span className="text-2xl font-extrabold tracking-tight">
                PrintFlow<span className="text-[#E9A9BC]">.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-300 sm:mt-6">
              Your Ideas, Perfectly Printed.
              Quality printing solutions for every occasion
              and every business.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-4 text-sm text-gray-300 sm:mt-6">
              <li>
                <Link to="/" onClick={handleScrollToTop} className="transition hover:text-[#E9A9BC]">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/products" onClick={handleScrollToTop} className="transition hover:text-[#E9A9BC]">
                  Products
                </Link>
              </li>

              <li>
                <Link to="/#about" onClick={handleScrollToTop} className="transition hover:text-[#E9A9BC]">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/contact" onClick={handleScrollToTop} className="transition hover:text-[#E9A9BC]">
                  Contact
                </Link>
              </li>

              <li>
                <Link to="/track-order" onClick={handleScrollToTop} className="transition hover:text-[#E9A9BC]">
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-bold">
              Our Products
            </h3>

            <ul className="mt-5 space-y-4 text-sm text-gray-300 sm:mt-6">
              <li>Business Cards</li>
              <li>Wedding Invitations</li>
              <li>Flyers & Brochures</li>
              <li>Bill Books</li>
              <li>Stickers & Labels</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold">
              Get In Touch
            </h3>

            <p className="mt-5 text-sm leading-7 text-gray-300 sm:mt-6">
              Have a printing requirement?
              Get in touch with us for enquiries and custom orders.
            </p>

            <div className="mt-5 space-y-5 text-sm text-gray-300 sm:mt-6">

              <div className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-[#E9A9BC]" />
                <Link
                  to="/contact"
                  onClick={handleScrollToTop}
                  className="transition hover:text-[#E9A9BC]"
                >
                  Send us a message
                </Link>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-[#E9A9BC]" />
                <span>Contact number coming soon</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={18} className="shrink-0 text-[#E9A9BC]" />
                <span>Location details coming soon</span>
              </div>

            </div>

            <Link
              to="/contact"
              onClick={handleScrollToTop}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#7A0C2E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5E0822]"
            >
              Get a Quote
              <ArrowRight size={16} />
            </Link>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-3 py-6 text-center text-xs leading-6 text-gray-400 sm:gap-4 sm:py-7 sm:text-left md:flex-row">

          <p>
            © 2026 PrintFlow. All rights reserved.
          </p>

          <p>
            Your Ideas, <span className="text-[#E9A9BC]">Perfectly Printed.</span>
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
