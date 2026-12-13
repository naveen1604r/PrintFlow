
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import visitingCards from '../assets/visiting-cards.png';
import weddingInvitations from '../assets/wedding-invitations.png';
import flyersBrochures from '../assets/flyers-brochures.png';
import billBooks from '../assets/bill books.png';
import stickersLabels from '../assets/stickers1.png';

const categories = [
  {
    id: 1,
    name: 'Visiting Cards',
    image: visitingCards,
  },
  {
    id: 2,
    name: 'Wedding Invitations',
    image: weddingInvitations,
  },
  {
    id: 3,
    name: 'Flyers & Brochures',
    image: flyersBrochures,
  },
  {
    id: 4,
    name: 'Bill Books',
    image: billBooks,
  },
  {
    id: 5,
    name: 'Stickers & Labels',
    image: stickersLabels,
  },
];

function ProductsSection() {
  return (
    <section
      id="products"
      className="bg-[#FDF2F4] px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px]">

        {/* Section Heading */}
        <div className="mb-9 sm:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#7A0C2E] sm:text-sm">
            WHAT WE PRINT
          </p>

          <h2 className="text-3xl font-extrabold text-[#141414] sm:text-4xl lg:text-5xl">
            Explore Our Products
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            From business essentials to special celebrations,
            find the perfect printing solution for your needs.
          </p>
        </div>

        {/* Product Categories */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">

          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="group relative block h-[250px] overflow-hidden rounded-2xl border border-[#7A0C2E]/10 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:h-[280px]"
            >

              {/* Product Image */}
              <div className="flex h-full w-full items-center justify-center p-4 sm:p-5">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-[75%] w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Bottom Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

              {/* Category Name */}
              <div className="absolute bottom-0 flex w-full items-end justify-between gap-2 p-4 sm:p-6">

                <h3 className="max-w-[80%] text-xl font-bold leading-tight text-white sm:text-2xl">
                  {category.name}
                </h3>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#7A0C2E] transition-all duration-300 group-hover:rotate-45 sm:h-11 sm:w-11">
                  <ArrowUpRight size={21} />
                </span>

              </div>

            </Link>
          ))}

        </div>
      </div>
    </section>
  );
}

export default ProductsSection;
