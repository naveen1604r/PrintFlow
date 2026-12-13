
import { motion } from 'framer-motion';
import {
  Printer,
  Palette,
  ShieldCheck,
  HeartHandshake,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

function About() {
  const features = [
    {
      icon: Printer,
      title: 'Quality Printing',
      description:
        'We focus on delivering clean, professional prints with attention to every detail.',
    },
    {
      icon: Palette,
      title: 'Custom Designs',
      description:
        'Choose your preferred design, size and material to match your requirements.',
    },
    {
      icon: ShieldCheck,
      title: 'Reliable Service',
      description:
        'We aim to make the printing process simple, clear and dependable.',
    },
    {
      icon: HeartHandshake,
      title: 'Customer First',
      description:
        'Your ideas and requirements guide every order we handle.',
    },
  ];

  return (
    <main className="overflow-hidden bg-[#FDF2F4] text-[#211B1D]">

      {/* Hero */}
      <section className="relative px-6 py-28 sm:py-36">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7A0C2E]">
              GET TO KNOW US
            </p>

            <h1 className="mt-6 text-5xl font-extrabold leading-tight sm:text-7xl">
              Your Ideas,
              <span className="block text-[#7A0C2E]">
                Perfectly Printed.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
              At PrintFlow, we bring your ideas to life through
              thoughtful customization and quality printing.
              From business essentials to special occasions,
              we make every print meaningful.
            </p>

            <Link
              to="/products"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#7A0C2E] px-8 py-4 font-semibold text-white transition hover:bg-[#5E0822]"
            >
              Explore Our Products
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#7A0C2E]">
              OUR STORY
            </p>

            <h2 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
              Every great idea deserves a
              <span className="text-[#7A0C2E]"> great print.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5 text-base leading-8 text-gray-600"
          >
            <p>
              PrintFlow was created to make custom printing easier
              and more accessible. We believe printed materials
              help people share ideas, build businesses and
              celebrate important moments.
            </p>

            <p>
              Our goal is to bring different printing needs
              together in one simple experience, where customers
              can explore products, customize their requirements
              and place orders conveniently.
            </p>
          </motion.div>

        </div>
      </section>

      {/* What We Do */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#7A0C2E]">
              WHAT WE DO
            </p>

            <h2 className="mt-5 text-4xl font-extrabold sm:text-5xl">
              Printing solutions for every occasion.
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Whether it is for your business, personal events
              or everyday needs, we offer a range of customizable
              printing products.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-3xl border border-[#EBDDE1] bg-white p-7 transition hover:-translate-y-2 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FDF2F4] text-[#7A0C2E]">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Promise */}
      <section className="bg-[#211B1D] px-6 py-24 text-white">
        <div className="mx-auto max-w-4xl text-center">

          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#E9A9BC]">
            OUR PROMISE
          </p>

          <h2 className="mt-6 text-4xl font-extrabold leading-tight sm:text-6xl">
            Your vision matters.
            <span className="block text-[#E9A9BC]">
              Every detail counts.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl leading-8 text-gray-300">
            We are committed to making your printing experience
            simple and convenient, while giving your ideas
            the attention they deserve.
          </p>

          <Link
            to="/products"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-semibold text-[#7A0C2E] transition hover:bg-[#FDF2F4]"
          >
            Start Exploring
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
}

export default About;
