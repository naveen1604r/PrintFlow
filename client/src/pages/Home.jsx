
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import {
  ArrowRight,
  BadgeCheck,
  Zap,
  Headset,
  Printer,
  Palette,
  ShieldCheck,
} from 'lucide-react';

import heroBg from '../assets/printflow-hero.png';
import ProductsSection from './ProductsSection';

const Home = () => {
  const location = useLocation();

  // Scroll to About section when Navbar About is clicked
  useEffect(() => {
    if (location.hash === '#about') {
      const timer = setTimeout(() => {
        document.getElementById('about')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <div
        className="relative min-h-screen w-full overflow-hidden bg-[#FDF2F4] text-[#1A1A1A] selection:bg-[#7A0C2E] selection:text-white"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {/* Background Hero Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${heroBg})`,
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FDF2F4]/95 via-[#FDF2F4]/70 to-[#FDF2F4]/20 lg:w-[55%]" />

        {/* Decorative Wave */}
        <svg
          className="pointer-events-none absolute bottom-0 right-0 z-10 w-full max-w-[900px]"
          viewBox="0 0 1440 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M500 220C750 160 1050 40 1440 20V220H500Z"
            fill="#E05A7A"
            fillOpacity="0.85"
          />
          <path
            d="M680 220C920 180 1180 80 1440 60V220H680Z"
            fill="#7A0C2E"
          />
        </svg>

        {/* Hero Main Content */}
        <main className="relative z-20 mx-auto flex min-h-screen max-w-[1360px] flex-col justify-between px-5 pb-12 pt-32 sm:px-8 sm:pb-10 sm:pt-40">

          <div className="grid grid-cols-1 items-start lg:grid-cols-12">
            <div className="max-w-full lg:col-span-6">

              <div className="mb-4 flex items-center gap-3 sm:mb-5 sm:gap-4">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#7A0C2E] sm:text-sm sm:tracking-[0.2em]">
                  YOUR CREATIVE PRINTING PARTNER
                </span>
              </div>

              <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-[#141414] sm:text-7xl lg:text-[84px]">
                Design. <br />
                Print. <br />
                <span className="text-[#7A0C2E]">Inspire.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-7 text-gray-800 sm:mt-6 sm:text-lg sm:leading-relaxed">
                Bring your ideas to life with premium printing solutions.
                Quality prints, beautiful designs, and every detail matters.
              </p>

              <div className="mt-7 sm:mt-8">
                <a
                  href="#products"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#7A0C2E] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(122,12,46,0.35)] transition-all hover:-translate-y-1 hover:bg-[#5E0822] sm:gap-3 sm:px-8 sm:py-4 sm:text-base"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 sm:h-5 sm:w-5" />
                </a>
              </div>
            </div>

            <div className="hidden lg:col-span-6 lg:block" />
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-5 sm:mt-14 sm:gap-x-8">

            <div className="flex items-center gap-2 sm:gap-3">
              <BadgeCheck
                className="h-7 w-7 text-[#7A0C2E] sm:h-8 sm:w-8"
                strokeWidth={2.2}
              />
              <div className="text-[13px] font-bold leading-tight text-gray-900 sm:text-sm">
                Premium <br /> Quality
              </div>
            </div>

            <div className="hidden h-8 w-[1px] bg-[#7A0C2E]/30 sm:block" />

            <div className="flex items-center gap-2 sm:gap-3">
              <Zap className="h-7 w-7 fill-[#7A0C2E] text-[#7A0C2E] sm:h-8 sm:w-8" />
              <div className="text-[13px] font-bold leading-tight text-gray-900 sm:text-sm">
                Fast <br /> Delivery
              </div>
            </div>

            <div className="hidden h-8 w-[1px] bg-[#7A0C2E]/30 sm:block" />

            <div className="flex items-center gap-2 sm:gap-3">
              <Headset
                className="h-7 w-7 text-[#7A0C2E] sm:h-8 sm:w-8"
                strokeWidth={2.2}
              />
              <div className="text-[13px] font-bold leading-tight text-gray-900 sm:text-sm">
                Customer <br /> Support
              </div>
            </div>

          </div>
        </main>
      </div>

      {/* ================= PRODUCTS SECTION ================= */}
      <ProductsSection />

      {/* ================= ABOUT SECTION ================= */}
      <section
        id="about"
        className="scroll-mt-24 bg-white px-4 py-16 sm:px-6 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-10 sm:gap-16 lg:grid-cols-2">

            {/* Left Content */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#7A0C2E] sm:text-sm">
                ABOUT PRINTFLOW
              </p>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#211B1D] sm:mt-6 sm:text-5xl">
                Turning your ideas into
                <span className="text-[#7A0C2E]"> something tangible.</span>
              </h2>

              <p className="mt-6 text-sm leading-7 text-gray-600 sm:mt-7 sm:text-base sm:leading-8">
                PrintFlow makes custom printing simple and convenient.
                We bring together a range of printing products so customers
                can explore designs, choose their requirements and place
                orders in one place.
              </p>

              <p className="mt-4 text-sm leading-7 text-gray-600 sm:mt-5 sm:text-base sm:leading-8">
                From business cards and wedding invitations to flyers,
                bill books and stickers, our goal is to help turn your
                ideas into printed materials that serve a purpose.
              </p>

              <a
                href="/products"
                className="group mt-7 inline-flex items-center gap-3 font-bold text-sm text-[#7A0C2E] transition hover:text-[#5E0822] sm:mt-9 sm:text-base"
              >
                Explore Our Collection
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Right Content */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

              <div className="rounded-3xl bg-[#FDF2F4] p-6 sm:p-8">
                <Printer
                  size={30}
                  className="text-[#7A0C2E] sm:h-[34px] sm:w-[34px]"
                />

                <h3 className="mt-5 text-lg font-bold text-[#211B1D] sm:mt-6 sm:text-xl">
                  Quality Printing
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Attention to detail in every printing requirement.
                </p>
              </div>

              <div className="rounded-3xl bg-[#211B1D] p-6 text-white sm:mt-12 sm:p-8">
                <Palette
                  size={30}
                  className="text-[#E9A9BC] sm:h-[34px] sm:w-[34px]"
                />

                <h3 className="mt-5 text-lg font-bold sm:mt-6 sm:text-xl">
                  Custom Choices
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-300">
                  Choose designs, sizes and materials for your needs.
                </p>
              </div>

              <div className="rounded-3xl bg-[#211B1D] p-6 text-white sm:p-8">
                <ShieldCheck
                  size={30}
                  className="text-[#E9A9BC] sm:h-[34px] sm:w-[34px]"
                />

                <h3 className="mt-5 text-lg font-bold sm:mt-6 sm:text-xl">
                  Simple Ordering
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-300">
                  Explore products and place your printing orders online.
                </p>
              </div>

              <div className="rounded-3xl bg-[#FDF2F4] p-6 sm:mt-12 sm:p-8">
                <BadgeCheck
                  size={30}
                  className="text-[#7A0C2E] sm:h-[34px] sm:w-[34px]"
                />

                <h3 className="mt-5 text-lg font-bold text-[#211B1D] sm:mt-6 sm:text-xl">
                  Customer Focus
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Your requirements are at the centre of every order.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
