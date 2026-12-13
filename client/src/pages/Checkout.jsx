
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import API_URL from '../api';

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    deliveryMethod: 'pickup',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim()
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone.trim())) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const orderData = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        address: formData.address.trim(),
        deliveryMethod: formData.deliveryMethod,

        items: cartItems.map((item) => ({
          name: item.name,
          size: item.size,
          material: item.material,
          quantity: item.quantity,
          price: item.price,
          artworkName: item.artworkName || null,
          artworkPath: item.artworkPath || null,
        })),

        totalAmount: cartTotal,
      };

      const response = await fetch(
        `${API_URL}/api/orders`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(orderData),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Unable to place your order.'
        );
      }

      clearCart();

      navigate('/order-success', {
        state: {
          orderNumber: data.orderNumber,
        },
      });

    } catch (error) {
      console.error('Checkout Error:', error);

      setError(
        error.message || 'Something went wrong. Please try again.'
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FDF2F4] px-4 py-12 sm:px-5">
        <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-sm sm:p-10">

          <h2 className="mb-3 text-xl font-bold text-[#211B1D] sm:text-2xl">
            Your Cart is Empty
          </h2>

          <p className="mb-6 text-sm leading-6 text-gray-500 sm:text-base">
            Add some printing products before proceeding to checkout.
          </p>

          <Link
            to="/products"
            className="inline-block rounded-full bg-[#7A0C2E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5F0923] sm:px-7 sm:text-base"
          >
            Explore Products
          </Link>

        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#FDF2F4] px-4 pb-16 pt-28 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">

        {/* Page Heading */}
        <div className="mb-8 sm:mb-10">

          <Link
            to="/cart"
            className="text-sm font-semibold text-[#7A0C2E] hover:underline"
          >
            ← Back to Cart
          </Link>

          <h1 className="mt-5 text-3xl font-bold text-[#211B1D] sm:text-4xl">
            Checkout
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500 sm:text-base">
            Enter your details to complete your printing order.
          </p>

        </div>

        <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-3">

          {/* Customer Details */}
          <div className="min-w-0 lg:col-span-2">

            <form
              onSubmit={handlePlaceOrder}
              className="rounded-2xl bg-white p-5 shadow-sm sm:p-8"
            >

              <h2 className="mb-6 text-xl font-bold text-[#211B1D]">
                Customer Information
              </h2>

              <div className="space-y-5">

                {/* Full Name */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-base outline-none transition focus:border-[#7A0C2E]"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter 10-digit phone number"
                    maxLength={10}
                    inputMode="numeric"
                    required
                    className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-base outline-none transition focus:border-[#7A0C2E]"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-base outline-none transition focus:border-[#7A0C2E]"
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Delivery Address *
                  </label>

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your complete address"
                    rows={4}
                    required
                    className="w-full min-w-0 resize-none rounded-xl border border-gray-200 px-4 py-3 text-base outline-none transition focus:border-[#7A0C2E]"
                  />
                </div>

              </div>

              {/* Delivery Method */}
              <div className="mt-8">

                <h2 className="mb-5 text-xl font-bold text-[#211B1D]">
                  Delivery Method
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  {/* Store Pickup */}
                  <label
                    className={`block cursor-pointer rounded-xl border p-4 transition sm:p-5 ${
                      formData.deliveryMethod === 'pickup'
                        ? 'border-[#7A0C2E] bg-[#FDF2F4]'
                        : 'border-gray-200 hover:border-[#7A0C2E]/50'
                    }`}
                  >

                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="pickup"
                        checked={formData.deliveryMethod === 'pickup'}
                        onChange={handleChange}
                        className="accent-[#7A0C2E]"
                      />

                      <span className="text-sm font-semibold text-[#211B1D] sm:text-base">
                        Store Pickup
                      </span>
                    </div>

                    <p className="mt-2 pl-6 text-sm leading-6 text-gray-500">
                      Collect your order from our shop.
                    </p>

                  </label>

                  {/* Home Delivery */}
                  <label
                    className={`block cursor-pointer rounded-xl border p-4 transition sm:p-5 ${
                      formData.deliveryMethod === 'delivery'
                        ? 'border-[#7A0C2E] bg-[#FDF2F4]'
                        : 'border-gray-200 hover:border-[#7A0C2E]/50'
                    }`}
                  >

                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="delivery"
                        checked={formData.deliveryMethod === 'delivery'}
                        onChange={handleChange}
                        className="accent-[#7A0C2E]"
                      />

                      <span className="text-sm font-semibold text-[#211B1D] sm:text-base">
                        Home Delivery
                      </span>
                    </div>

                    <p className="mt-2 pl-6 text-sm leading-6 text-gray-500">
                      Get your order delivered to your address.
                    </p>

                  </label>

                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-600">
                  {error}
                </div>
              )}

              {/* Place Order */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-7 w-full rounded-full bg-[#7A0C2E] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#5F0923] disabled:cursor-not-allowed disabled:opacity-60 sm:mt-8 sm:text-base"
              >
                {isSubmitting
                  ? 'Placing Order...'
                  : 'Place Order'}
              </button>

            </form>
          </div>

          {/* Order Summary */}
          <div className="min-w-0">

            <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-6">

              <h2 className="mb-6 text-xl font-bold text-[#211B1D]">
                Order Summary
              </h2>

              <div className="space-y-5">

                {cartItems.map((item) => (
                  <div
                    key={item.cartId}
                    className="flex min-w-0 gap-3 border-b border-gray-100 pb-5 sm:gap-4"
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 shrink-0 rounded-xl object-contain"
                    />

                    <div className="min-w-0 flex-1">

                      <h3 className="break-words text-sm font-semibold text-[#211B1D]">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Size: {item.size}
                      </p>

                      <p className="text-xs text-gray-500">
                        Material: {item.material}
                      </p>

                      <p className="text-xs text-gray-500">
                        Quantity: {item.quantity}
                      </p>

                      {item.artworkName && (
                        <p className="mt-1 break-all text-xs text-green-700">
                          Artwork: {item.artworkName}
                        </p>
                      )}

                      <p className="mt-2 font-bold text-[#7A0C2E]">
                        ₹{Number(item.price).toFixed(2)}
                      </p>

                    </div>
                  </div>
                ))}

              </div>

              {/* Total */}
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-4">

                <span className="font-semibold text-gray-600">
                  Total Amount
                </span>

                <span className="text-xl font-bold text-[#7A0C2E] sm:text-2xl">
                  ₹{Number(cartTotal).toFixed(2)}
                </span>

              </div>

              <p className="mt-4 text-xs leading-5 text-gray-400">
                Final order details will be confirmed after placing your order.
              </p>

            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

export default Checkout;
