
import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { productDesigns } from '../data/productDesigns';
import API_URL from '../api';

// Product details
const products = {
  1: {
    name: 'Visiting Cards',
    description:
      'Create a professional first impression with premium quality visiting cards.',
    options: ['Standard', 'Square'],
    materials: ['300 GSM Matte', '300 GSM Glossy', '350 GSM Premium'],
  },
  2: {
    name: 'Wedding Invitations',
    description:
      'Make your special day memorable with beautifully designed invitations.',
    options: ['A5', 'A6'],
    materials: ['350 GSM Matte', 'Textured Paper', 'Pearl Finish'],
  },
  3: {
    name: 'Flyers & Brochures',
    description:
      'Promote your business with high-quality flyers and brochures.',
    options: ['A5', 'A4'],
    materials: ['130 GSM Matte', '170 GSM Glossy', '250 GSM Art Paper'],
  },
  4: {
    name: 'Bill Books',
    description:
      'Organize your business transactions with professionally designed bill books.',
    options: ['50 Pages', '100 Pages'],
    materials: ['Single Copy', 'Duplicate Copy', 'Triplicate Copy'],
  },
  5: {
    name: 'Stickers & Labels',
    description:
      'Give your products a unique identity with custom stickers and labels.',
    options: ['2 × 2 inches', '3 × 3 inches', '4 × 4 inches'],
    materials: ['Paper Sticker', 'Vinyl Sticker'],
  },
};

const materialPrices = {
  1: {
    '300 GSM Matte': 250,
    '300 GSM Glossy': 300,
    '350 GSM Premium': 400,
  },
  2: {
    '350 GSM Matte': 800,
    'Textured Paper': 1200,
    'Pearl Finish': 1500,
  },
  3: {
    '130 GSM Matte': 450,
    '170 GSM Glossy': 600,
    '250 GSM Art Paper': 850,
  },
  4: {
    'Single Copy': 1,
    'Duplicate Copy': 1.6,
    'Triplicate Copy': 2.2,
  },
  5: {
    'Paper Sticker': 180,
    'Vinyl Sticker': 300,
  },
};

// Custom Dropdown Component
function CustomSelect({ label, value, options, onChange }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <label className="mb-3 block text-sm font-semibold text-gray-800 sm:text-base">
        {label}
      </label>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className={`flex w-full items-center justify-between rounded-xl border bg-white p-3 text-left text-sm transition-all duration-200 sm:text-base ${
          isOpen
            ? 'border-[#7A0C2E] ring-2 ring-[#7A0C2E]/10'
            : 'border-gray-200 hover:border-[#7A0C2E]/50'
        }`}
      >
        <span className="text-gray-800">{value}</span>

        <ChevronDown
          size={18}
          className={`shrink-0 text-[#7A0C2E] transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="mt-2 w-full overflow-hidden rounded-xl border border-[#7A0C2E]/15 bg-white shadow-lg">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
              className={`block w-full px-4 py-3 text-left text-sm transition-colors sm:text-base ${
                value === option
                  ? 'bg-[#FDF2F4] font-semibold text-[#7A0C2E]'
                  : 'text-gray-700 hover:bg-[#FDF2F4] hover:text-[#7A0C2E]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ProductDetails() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const product = products[id];
  const designs = productDesigns[id] || [];

  const designId = searchParams.get('design');

  const selectedDesign =
    designs.find((design) => design.id === designId) || designs[0];

  const [quantity, setQuantity] = useState(id === '4' ? 10 : 100);

  const [material, setMaterial] = useState(
    products[id]?.materials[0] || ''
  );

  const [size, setSize] = useState(
    products[id]?.options[0] || ''
  );

  const [artwork, setArtwork] = useState(null);
  const [uploadError, setUploadError] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const { addToCart } = useCart();

  // Artwork Upload
  const handleArtworkUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'application/pdf',
    ];

    if (!allowedTypes.includes(file.type)) {
      setUploadError('Only JPG, PNG and PDF files are allowed.');
      setArtwork(null);
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError('File size must be less than 5 MB.');
      setArtwork(null);
      e.target.value = '';
      return;
    }

    setArtwork(file);
    setUploadError('');
  };

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FDF2F4] px-6">
        <h1 className="text-3xl font-bold text-[#7A0C2E]">
          Product Not Found
        </h1>
      </main>
    );
  }

  if (!selectedDesign) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FDF2F4] px-6">
        <h1 className="text-2xl font-bold text-[#7A0C2E]">
          Product Design Not Found
        </h1>
      </main>
    );
  }

  // Price Calculation
  const sizeMultipliers = {
    Standard: 1,
    Square: 1.15,
    A5: 1,
    A6: 0.8,
    A4: 1.5,
    '2 × 2 inches': 1,
    '3 × 3 inches': 1.5,
    '4 × 4 inches': 2,
  };

  const materialPrice = materialPrices[id][material];

  let estimatedPrice = 0;

  if (id === '1' || id === '2' || id === '3') {
    estimatedPrice =
      (materialPrice / 100) *
      quantity *
      sizeMultipliers[size];
  }

  if (id === '4') {
    const pagePrice = size === '50 Pages' ? 120 : 200;
    estimatedPrice = pagePrice * quantity * materialPrice;
  }

  if (id === '5') {
    estimatedPrice =
      (materialPrice / 100) *
      quantity *
      sizeMultipliers[size];
  }

  // Add to Cart
  const handleAddToCart = async () => {
    if (isUploading) return;

    setIsUploading(true);
    setUploadError('');

    try {
      let artworkName = '';
      let artworkPath = '';

      if (artwork) {
        const formData = new FormData();
        formData.append('artwork', artwork);

        const response = await fetch(
          `${API_URL}/api/orders/upload-artwork`,
          {
            method: 'POST',
            body: formData,
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || 'Artwork upload failed.'
          );
        }

        artworkName = data.artworkName;
        artworkPath = data.artworkPath;
      }

      addToCart({
        name: `${product.name} - ${selectedDesign.name}`,
        image: selectedDesign.image,
        designId: selectedDesign.id,
        size,
        material,
        quantity,
        artworkName,
        artworkPath,
        price: estimatedPrice,
      });

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth',
      });

    } catch (error) {
      console.error('Artwork upload error:', error);

      setUploadError(
        error.message || 'Unable to add product to cart.'
      );
    } finally {
      setIsUploading(false);
    }
  };

  const minimumQuantity = id === '4' ? 10 : 100;
  const quantityStep = id === '4' ? 10 : 100;

  return (
    <main className="min-h-screen bg-[#FDF2F4] px-4 pb-16 pt-28 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-[1200px]">

        {/* Back to Products */}
        <Link
          to="/products"
          onClick={() => {
            window.scrollTo({
              top: 0,
              behavior: 'smooth',
            });
          }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#7A0C2E]/20 bg-white px-4 py-3 text-sm font-semibold text-[#7A0C2E] shadow-sm transition-all duration-300 hover:border-[#7A0C2E] hover:bg-[#7A0C2E] hover:text-white sm:mb-8 sm:px-5"
        >
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#7A0C2E] sm:text-sm">
          PRODUCT DETAILS
        </p>

        <h1 className="text-3xl font-extrabold text-[#141414] sm:text-5xl">
          {product.name}
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600 sm:mt-4 sm:text-base">
          {product.description}
        </p>

        <div className="mt-8 grid items-start gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-[1fr_1.15fr]">

          {/* Product Preview */}
          <div className="flex items-start justify-center">
            <div className="w-full max-w-[520px] overflow-hidden rounded-3xl bg-white p-3 shadow-sm sm:p-4">

              <img
                src={selectedDesign.image}
                alt={selectedDesign.name}
                className="h-[280px] w-full rounded-2xl object-contain sm:h-[360px] lg:h-[420px]"
              />

              <div className="px-2 pb-2 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7A0C2E]">
                  Selected Design
                </p>

                <h2 className="mt-1 text-base font-bold text-[#211B1D] sm:text-lg">
                  {selectedDesign.name}
                </h2>
              </div>

            </div>
          </div>

          {/* Customization */}
          <div className="rounded-3xl bg-white p-5 shadow-sm sm:p-8">

            <h2 className="text-xl font-bold text-[#211B1D] sm:text-2xl">
              Customize Your Order
            </h2>

            {/* Size or Pages */}
            <div className="mt-6 sm:mt-8">
              <CustomSelect
                label={id === '4' ? 'Select Pages' : 'Select Size'}
                value={size}
                options={product.options}
                onChange={setSize}
              />
            </div>

            {/* Material */}
            <div className="mt-5 sm:mt-6">
              <CustomSelect
                label={id === '4' ? 'Copy Type' : 'Select Material'}
                value={material}
                options={product.materials}
                onChange={setMaterial}
              />
            </div>

            {/* Quantity */}
            <div className="mt-5 sm:mt-6">
              <label className="mb-3 block text-sm font-semibold text-gray-800 sm:text-base">
                {id === '4' ? 'Number of Books' : 'Quantity'}
              </label>

              <input
                type="number"
                min={minimumQuantity}
                step={quantityStep}
                value={quantity}
                onChange={(e) => {
                  const value = Number(e.target.value);

                  setQuantity(
                    value >= minimumQuantity
                      ? value
                      : minimumQuantity
                  );
                }}
                className="w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#7A0C2E] sm:text-base"
              />
            </div>

            {/* Artwork Upload */}
            <div className="mt-5 sm:mt-6">
              <label className="mb-3 block text-sm font-semibold text-gray-800 sm:text-base">
                Upload Your Artwork
              </label>

              <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={handleArtworkUpload}
                className="w-full min-w-0 rounded-xl border border-gray-200 bg-white p-3 text-xs sm:text-sm"
              />

              <p className="mt-2 text-xs leading-5 text-gray-500">
                Supported formats: JPG, PNG, PDF (Maximum 5 MB)
              </p>

              {artwork && (
                <div className="mt-4 rounded-xl border border-gray-200 bg-white p-3 sm:p-4">
                  <p className="mb-3 text-sm font-semibold text-gray-800">
                    Selected Artwork
                  </p>

                  {artwork.type.startsWith('image/') ? (
                    <img
                      src={URL.createObjectURL(artwork)}
                      alt="Uploaded artwork preview"
                      className="h-40 w-full rounded-lg object-contain sm:h-48"
                    />
                  ) : (
                    <p className="break-all text-sm text-gray-600">
                      PDF: {artwork.name}
                    </p>
                  )}

                  <p className="mt-3 break-all text-xs text-gray-500">
                    File: {artwork.name}
                  </p>
                </div>
              )}

              {uploadError && (
                <p className="mt-3 text-sm font-medium text-red-600">
                  {uploadError}
                </p>
              )}
            </div>

            {/* Estimated Price */}
            <div className="mt-6 rounded-2xl bg-[#FDF2F4] p-4 sm:mt-8 sm:p-5">
              <p className="text-sm font-medium text-gray-600">
                Estimated Price
              </p>

              <h3 className="mt-2 text-2xl font-extrabold text-[#7A0C2E] sm:text-3xl">
                ₹
                {estimatedPrice.toLocaleString('en-IN', {
                  maximumFractionDigits: 2,
                })}
              </h3>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                Price changes based on your selected options and quantity.
              </p>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={isUploading}
              className="mt-5 w-full rounded-full bg-[#7A0C2E] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#5E0822] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 sm:mt-6 sm:text-base"
            >
              {isUploading ? 'Uploading Artwork...' : 'Add to Cart'}
            </button>

          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
