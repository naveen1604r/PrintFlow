
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

function Cart() {
  const { cartItems, removeFromCart, cartTotal } = useCart();

  return (
    <main className="min-h-screen bg-[#FDF2F4] px-4 pb-16 pt-28 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-[1200px]">

        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#7A0C2E] sm:text-sm">
          YOUR SHOPPING BAG
        </p>

        <h1 className="text-3xl font-extrabold text-[#141414] sm:text-5xl">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="mt-8 rounded-3xl bg-white px-5 py-12 text-center shadow-sm sm:mt-12 sm:px-6 sm:py-16">

            <ShoppingBag
              size={44}
              className="mx-auto text-[#7A0C2E] sm:h-12 sm:w-12"
            />

            <h2 className="mt-5 text-xl font-bold text-[#211B1D] sm:text-2xl">
              Your cart is empty
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
              Explore our products and add something to your cart.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#7A0C2E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5E0822] sm:px-7 sm:text-base"
            >
              Explore Products
              <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid items-start gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-[1fr_340px]">

            {/* Cart Items */}
            <div className="min-w-0 space-y-5">

              {cartItems.map((item) => (
                <div
                  key={item.cartId}
                  className="flex min-w-0 flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm sm:flex-row sm:gap-5 sm:p-5"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-40 w-full shrink-0 rounded-xl object-contain sm:h-36 sm:w-36"
                  />

                  <div className="flex min-w-0 flex-1 flex-col justify-between">

                    <div>
                      <h3 className="break-words text-lg font-bold text-[#211B1D] sm:text-xl">
                        {item.name}
                      </h3>

                      <div className="mt-3 space-y-1.5 text-sm text-gray-500">
                        <p>
                          Size: {item.size}
                        </p>

                        <p>
                          Material: {item.material}
                        </p>

                        <p>
                          Quantity: {item.quantity}
                        </p>

                        <p className="break-all">
                          Artwork: {item.artworkName || 'Not uploaded'}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">

                      <p className="text-xl font-extrabold text-[#7A0C2E]">
                        ₹{item.price.toLocaleString('en-IN')}
                      </p>

                      <button
                        onClick={() => removeFromCart(item.cartId)}
                        className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-red-600 transition hover:text-red-800"
                      >
                        <Trash2 size={17} />
                        Remove
                      </button>

                    </div>

                  </div>
                </div>
              ))}

            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-2xl bg-white p-5 shadow-sm sm:p-6">

              <h2 className="text-xl font-bold text-[#211B1D]">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between text-sm text-gray-600 sm:text-base">
                <span>Items</span>
                <span>{cartItems.length}</span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-4">

                <span className="font-bold text-[#211B1D]">
                  Estimated Total
                </span>

                <span className="text-xl font-extrabold text-[#7A0C2E]">
                  ₹{cartTotal.toLocaleString('en-IN')}
                </span>

              </div>

              <Link
                to="/checkout"
                className="mt-7 block w-full rounded-full bg-[#7A0C2E] px-4 py-4 text-center text-sm font-semibold text-white transition hover:bg-[#5E0822] sm:text-base"
              >
                Proceed to Checkout
              </Link>

              <Link
                to="/products"
                className="mt-4 block text-center text-sm font-semibold text-[#7A0C2E] hover:underline"
              >
                Continue Shopping
              </Link>

            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default Cart;
