
import { useState } from 'react';
import API_URL from '../api';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
} from 'lucide-react';

function Contact() {
  const initialFormData = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  };

  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to submit your message.');
      }

      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FDF2F4] px-4 pb-16 pt-28 text-[#211B1D] sm:px-6 sm:pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl">

        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A0C2E] sm:text-sm sm:tracking-[0.25em]">
            GET IN TOUCH
          </p>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:mt-5 sm:text-5xl md:text-6xl">
            Let's talk about
            <span className="text-[#7A0C2E]"> your next print.</span>
          </h1>

          <p className="mt-4 text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base sm:leading-8">
            Have a question or need a custom printing quote?
            Send us a message. We'd be happy to hear from you.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:mt-16 lg:grid-cols-5 lg:gap-10">

          <div className="rounded-2xl bg-[#211B1D] p-6 text-white sm:rounded-3xl sm:p-8 lg:col-span-2 lg:p-10">
            <h2 className="text-xl font-bold sm:text-2xl">
              Contact Information
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-300 sm:mt-4">
              Reach out to us for product details, order enquiries
              and custom printing requirements.
            </p>

            <div className="mt-8 space-y-7 sm:mt-12 sm:space-y-9">

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="shrink-0 rounded-xl bg-white/10 p-2.5 sm:p-3">
                  <Phone className="text-[#E9A9BC]" size={22} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold">Phone</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-300">
                    Contact number will be updated soon.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="shrink-0 rounded-xl bg-white/10 p-2.5 sm:p-3">
                  <Mail className="text-[#E9A9BC]" size={22} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold">Email</h3>
                  <p className="mt-2 break-all text-sm leading-6 text-gray-300">
                    Contact email will be updated soon.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="shrink-0 rounded-xl bg-white/10 p-2.5 sm:p-3">
                  <MapPin className="text-[#E9A9BC]" size={22} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold">Location</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-300">
                    Location details will be updated soon.
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-4 sm:mt-16 sm:p-5">
              <MessageCircle className="text-[#E9A9BC]" size={25} />
              <p className="mt-4 font-semibold">We're here to help.</p>
              <p className="mt-2 text-sm leading-6 text-gray-300">
                Let us know what you need, and we'll get back to you.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm sm:rounded-3xl sm:p-8 lg:col-span-3 lg:p-10">

            {submitted ? (
              <div className="flex min-h-[350px] flex-col items-center justify-center px-2 py-10 text-center sm:min-h-[450px]">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FDF2F4] text-[#7A0C2E] sm:h-20 sm:w-20">
                  <Send size={30} />
                </div>

                <h2 className="mt-6 text-2xl font-bold sm:mt-7 sm:text-3xl">
                  Thank You!
                </h2>

                <p className="mt-4 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
                  Your message has been submitted successfully.
                  Our team can review your enquiry.
                </p>

                <button
                  onClick={() => {
                    setFormData(initialFormData);
                    setSubmitted(false);
                    setError('');
                  }}
                  className="mt-8 rounded-full bg-[#7A0C2E] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#5E0822] sm:px-8 sm:text-base"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold sm:text-2xl">
                  Send Us a Message
                </h2>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  Fill in the details below and tell us how we can help.
                </p>

                {error && (
                  <p className="mt-5 break-words rounded-xl bg-red-50 p-4 text-sm text-red-700">
                    {error}
                  </p>
                )}

                <form onSubmit={handleSubmit} className="mt-7 space-y-5 sm:mt-9 sm:space-y-6">

                  <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                    <div className="min-w-0">
                      <label className="mb-2 block text-sm font-semibold">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                        className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#7A0C2E] sm:text-base"
                      />
                    </div>

                    <div className="min-w-0">
                      <label className="mb-2 block text-sm font-semibold">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                        className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#7A0C2E] sm:text-base"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                    <div className="min-w-0">
                      <label className="mb-2 block text-sm font-semibold">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        required
                        className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#7A0C2E] sm:text-base"
                      />
                    </div>

                    <div className="min-w-0">
                      <label className="mb-2 block text-sm font-semibold">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Enter subject"
                        required
                        className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#7A0C2E] sm:text-base"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your requirements..."
                      rows="5"
                      required
                      className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#7A0C2E] sm:text-base"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#7A0C2E] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#5E0822] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8 sm:py-4 sm:text-base"
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                    {!loading && <Send size={18} />}
                  </button>

                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Contact;
