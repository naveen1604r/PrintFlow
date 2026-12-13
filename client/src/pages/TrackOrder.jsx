
import { useState } from 'react';
import {
  Search,
  Package,
  Clock,
  CheckCircle,
  Truck,
  FileImage,
  ExternalLink,
} from 'lucide-react';

function TrackOrder() {
  const [orderNumber, setOrderNumber] = useState('');
  const [phone, setPhone] = useState('');

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_URL = 'http://127.0.0.1:5000';

  const handleTrackOrder = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError('');
    setOrder(null);

    try {
      const response = await fetch(`${API_URL}/api/orders/track`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderNumber,
          phone,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to find your order.');
      }

      setOrder(result.order);
    } catch (error) {
      setError(error.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const statusStyles = {
    Pending: 'bg-yellow-100 text-yellow-700',
    Processing: 'bg-blue-100 text-blue-700',
    Completed: 'bg-green-100 text-green-700',
    Cancelled: 'bg-red-100 text-red-700',
  };

  return (
    <main className="min-h-screen bg-[#FDF2F4] px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32">
      <div className="mx-auto max-w-3xl">

        {/* Heading */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A0C2E] sm:text-sm">
            ORDER TRACKING
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-[#211B1D] sm:text-4xl md:text-5xl">
            Track Your Order
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-500 sm:text-base">
            Enter your order number and registered mobile number to check your order status.
          </p>
        </div>

        {/* Tracking Form */}
        <div className="mt-8 rounded-3xl bg-white p-5 shadow-sm sm:mt-12 sm:p-8 md:p-10">
          <form onSubmit={handleTrackOrder} className="space-y-5 sm:space-y-6">

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#211B1D]">
                Order Number
              </label>

              <input
                type="text"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                required
                placeholder="Example: PF-1797062508653"
                className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-base outline-none transition focus:border-[#7A0C2E]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#211B1D]">
                Registered Mobile Number
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                pattern="[6-9][0-9]{9}"
                placeholder="Enter 10-digit mobile number"
                className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-base outline-none transition focus:border-[#7A0C2E]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#7A0C2E] py-3.5 text-sm font-semibold text-white transition hover:bg-[#5E0822] disabled:cursor-not-allowed disabled:opacity-60 sm:py-4 sm:text-base"
            >
              <Search size={19} />
              {loading ? 'Searching...' : 'Track Order'}
            </button>
          </form>

          {error && (
            <p className="mt-5 rounded-xl bg-red-50 p-4 text-center text-sm leading-relaxed text-red-600">
              {error}
            </p>
          )}
        </div>

        {/* Order Details */}
        {order && (
          <div className="mt-6 rounded-3xl bg-white p-5 shadow-sm sm:mt-8 sm:p-8 md:p-10">

            {/* Order Header */}
            <div className="flex flex-col gap-4 border-b border-gray-100 pb-6 sm:flex-row sm:items-center sm:justify-between">

              <div className="min-w-0">
                <p className="text-sm text-gray-500">
                  Order Number
                </p>

                <h2 className="mt-1 break-all text-lg font-extrabold text-[#7A0C2E] sm:text-xl">
                  {order.order_number}
                </h2>
              </div>

              <span
                className={`w-fit rounded-full px-4 py-2 text-xs font-bold sm:text-sm ${
                  statusStyles[order.order_status] ||
                  'bg-gray-100 text-gray-700'
                }`}
              >
                {order.order_status}
              </span>
            </div>

            {/* Customer Details */}
            <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-7 sm:grid-cols-2">

              <div>
                <p className="text-sm text-gray-500">
                  Customer Name
                </p>

                <p className="mt-1 break-words font-semibold text-[#211B1D]">
                  {order.customer_name}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Delivery Method
                </p>

                <p className="mt-1 font-semibold capitalize text-[#211B1D]">
                  {order.delivery_method}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Order Date
                </p>

                <p className="mt-1 font-semibold text-[#211B1D]">
                  {new Date(order.created_at).toLocaleDateString('en-IN')}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Total Amount
                </p>

                <p className="mt-1 text-xl font-extrabold text-[#7A0C2E]">
                  ₹{Number(order.total_amount).toLocaleString('en-IN')}
                </p>
              </div>

            </div>

            {/* Ordered Products */}
            <div className="mt-8 border-t border-gray-100 pt-6 sm:mt-9 sm:pt-7">

              <h3 className="text-lg font-bold text-[#211B1D] sm:text-xl">
                Ordered Products
              </h3>

              <div className="mt-5 space-y-4">

                {(order.items || []).map((item, index) => {
                  const artworkUrl = item.artwork_path
                    ? `${API_URL}${item.artwork_path.startsWith('/') ? '' : '/'}${item.artwork_path}`
                    : null;

                  return (
                    <div
                      key={index}
                      className="rounded-xl bg-[#FDF2F4] p-4 sm:p-5"
                    >

                      <div className="flex min-w-0 items-start gap-3">
                        <Package
                          className="mt-0.5 shrink-0 text-[#7A0C2E]"
                          size={22}
                        />

                        <p className="break-words font-bold text-[#211B1D]">
                          {item.product_name}
                        </p>
                      </div>

                      <div className="mt-3 space-y-1 text-sm text-gray-500">
                        <p>Size: {item.size}</p>
                        <p>Material: {item.material}</p>
                        <p>Quantity: {item.quantity}</p>

                        <p>
                          Amount: ₹
                          {Number(item.line_total).toLocaleString('en-IN')}
                        </p>
                      </div>

                      {/* Customer Artwork */}
                      <div className="mt-5 border-t border-pink-200 pt-4">

                        <p className="mb-3 text-sm font-bold text-[#211B1D]">
                          Customer Artwork
                        </p>

                        {item.artwork_name ? (
                          <div className="space-y-3">

                            <div className="flex min-w-0 items-start gap-2 text-sm text-gray-700">
                              <FileImage
                                size={18}
                                className="mt-0.5 shrink-0 text-[#7A0C2E]"
                              />

                              <span className="break-all font-medium">
                                {item.artwork_name}
                              </span>
                            </div>

                            {artworkUrl ? (
                              <a
                                href={artworkUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex max-w-full items-center justify-center gap-2 rounded-full bg-[#7A0C2E] px-4 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-[#5E0822] sm:px-5 sm:text-sm"
                              >
                                View Uploaded Artwork
                                <ExternalLink size={15} className="shrink-0" />
                              </a>
                            ) : (
                              <p className="text-sm text-gray-500">
                                Artwork path is unavailable.
                              </p>
                            )}

                            {item.artwork_path && (
                              <p className="break-all text-xs text-gray-400">
                                File path: {item.artwork_path}
                              </p>
                            )}

                          </div>
                        ) : (
                          <p className="text-sm text-gray-500">
                            No custom artwork uploaded.
                          </p>
                        )}

                      </div>
                    </div>
                  );
                })}

              </div>
            </div>

            {/* Status Information */}
            <div className="mt-7 rounded-2xl border border-gray-100 p-4 sm:mt-8 sm:p-5">
              <div className="flex items-start gap-3">

                {order.order_status === 'Completed' ? (
                  <CheckCircle className="mt-0.5 shrink-0 text-green-600" />
                ) : order.order_status === 'Processing' ? (
                  <Truck className="mt-0.5 shrink-0 text-blue-600" />
                ) : (
                  <Clock className="mt-0.5 shrink-0 text-yellow-600" />
                )}

                <p className="text-sm font-semibold leading-relaxed text-[#211B1D] sm:text-base">
                  {order.order_status === 'Completed'
                    ? 'Your order has been completed.'
                    : order.order_status === 'Processing'
                    ? 'Your order is currently being processed.'
                    : order.order_status === 'Cancelled'
                    ? 'This order has been cancelled.'
                    : 'Your order has been received and is awaiting processing.'}
                </p>

              </div>
            </div>

          </div>
        )}

      </div>
    </main>
  );
}

export default TrackOrder;
