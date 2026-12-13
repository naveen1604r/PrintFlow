
import { Link, useSearchParams } from 'react-router-dom';
import { productDesigns } from '../data/productDesigns';

function Products() {
  const [searchParams] = useSearchParams();

  const selectedCategoryId = Number(searchParams.get('category'));

  const categories = [
    {
      id: 1,
      title: 'Business Cards',
      description:
        'Choose your favourite business card design and customize it according to your needs.',
    },
    {
      id: 2,
      title: 'Wedding Invitations',
      description:
        'Explore elegant wedding invitation designs for your special occasion.',
    },
    {
      id: 3,
      title: 'Flyers & Brochures',
      description:
        'Explore creative flyer and brochure designs for your business and promotions.',
    },
    {
      id: 4,
      title: 'Bill Books',
      description:
        'Choose your preferred bill book design for your business.',
    },
    {
      id: 5,
      title: 'Stickers & Labels',
      description:
        'Explore creative sticker and label designs for your products and packaging.',
    },
  ];

  const displayedCategories = selectedCategoryId
    ? categories.filter((category) => category.id === selectedCategoryId)
    : categories;

  return (
    <main className="min-h-screen bg-[#FDF2F4] px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-36">
      <div className="mx-auto max-w-[1360px]">

        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#7A0C2E] sm:mb-4 sm:text-sm">
          OUR COLLECTION
        </p>

        {displayedCategories.length === 0 ? (
          <div className="py-16 text-center sm:py-20">
            <h1 className="text-2xl font-bold text-[#141414] sm:text-3xl">
              Category Not Found
            </h1>

            <Link
              to="/products"
              className="mt-6 inline-block rounded-full bg-[#7A0C2E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#590820] sm:text-base"
            >
              View All Products
            </Link>
          </div>
        ) : (
          displayedCategories.map((category) => (
            <section key={category.id} className="mb-14 sm:mb-20">

              <h1 className="text-3xl font-extrabold leading-tight text-[#141414] sm:text-4xl md:text-5xl">
                {category.title}
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-600 sm:mt-4 sm:text-base">
                {category.description}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">

                {(productDesigns[category.id] || []).map((design) => {
                  const productDetailsLink = `/products/${category.id}?design=${design.id}`;

                  return (
                    <div
                      key={design.id}
                      className="overflow-hidden rounded-2xl border border-[#7A0C2E]/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <Link
                        to={productDetailsLink}
                        aria-label={`Customize ${design.name}`}
                        className="block h-56 overflow-hidden bg-white sm:h-64"
                      >
                        <img
                          src={design.image}
                          alt={design.name}
                          loading="lazy"
                          className="h-full w-full object-contain p-3 transition duration-500 hover:scale-105"
                        />
                      </Link>

                      <div className="p-4 sm:p-5">
                        <h2 className="text-base font-bold text-[#211B1D] sm:text-lg">
                          {design.name}
                        </h2>

                        <Link
                          to={productDetailsLink}
                          className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#7A0C2E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#590820] sm:mt-5 sm:w-auto sm:px-6"
                        >
                          Customize Design
                        </Link>
                      </div>
                    </div>
                  );
                })}

              </div>
            </section>
          ))
        )}

      </div>
    </main>
  );
}

export default Products;
