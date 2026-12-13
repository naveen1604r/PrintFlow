
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle, Package, ShoppingBag } from 'lucide-react';

function OrderSuccess() {
  const location = useLocation();
  const orderNumber = location.state?.orderNumber;

  if (!orderNumber) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FDF2F4] px-4 py-24 sm:px-6">
        <div className="w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-sm sm:p-10">
          <Package
            size={48}
            className="mx-auto text-[#7A0C2E]"
          />

          <h1 className="mt-5 text-xl font-bold text-[#211B1D] sm:text-2xl">
            No Order Details Found
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-gray-500 sm:text-base">
            Please place an order to view your confirmation.
          </p>

          <Link
            to="/products"
            className="mt-7 inline-block rounded-full bg-[#7A0C2E] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#5E0822] sm:text-base"
          >
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FDF2F4] px-4 py-24 sm:px-6">
      <div className="w-full max-w-xl rounded-3xl bg-white p-6 text-center shadow-sm sm:p-10 md:p-12">

        <CheckCircle
          size={64}
          strokeWidth={1.5}
          className="mx-auto text-green-600 sm:h-[76px] sm:w-[76px]"
        />

        <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#7A0C2E] sm:mt-7 sm:text-sm">
          ORDER CONFIRMED
        </p>

        <h1 className="mt-4 text-2xl font-extrabold leading-tight text-[#211B1D] sm:text-3xl md:text-4xl">
          Thank You for Your Order!
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-gray-500 sm:text-base">
          Your order has been successfully placed. Our team will review your
          requirements and contact you regarding the next steps.
        </p>

        <div className="mt-7 rounded-2xl bg-[#FDF2F4] p-5 sm:mt-9 sm:p-6">
          <p className="text-sm font-medium text-gray-500">
            Your Order Number
          </p>

          <p className="mt-2 break-all text-lg font-extrabold text-[#7A0C2E] sm:text-xl">
            {orderNumber}
          </p>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:justify-center">

          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7A0C2E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5E0822] sm:px-7 sm:text-base"
          >
            <ShoppingBag size={18} />
            Continue Shopping
          </Link>

          <Link
            to="/"
            className="rounded-full border border-gray-200 px-6 py-3 text-sm font-semibold text-[#211B1D] transition hover:bg-gray-50 sm:px-7 sm:text-base"
          >
            Back to Home
          </Link>

        </div>
      </div>
    </main>
  );
}

export default OrderSuccess;
