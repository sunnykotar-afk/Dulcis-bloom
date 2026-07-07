import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Minus, Plus, Clock, Layers } from "lucide-react";
import PlaceholderImage from "@/components/PlaceholderImage";
import Reveal from "@/components/Reveal";
import { useCart } from "@/context/CartContext";
import { getProductById } from "@/data/products";

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const [selectedOptionId, setSelectedOptionId] = useState(product?.options?.[0]?.id);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="pt-40 pb-24 text-center">
        <p className="text-ink-soft mb-4">This bouquet couldn't be found.</p>
        <Link to="/" className="text-sage-deep font-semibold underline">
          Back to home
        </Link>
      </div>
    );
  }

  const selectedOption =
    product.options.find((o) => o.id === selectedOptionId) || product.options[0];

  const buildCartItem = () => ({
    id: `${product.id}--${selectedOption.id}`,
    name: `${product.name} — ${selectedOption.label}`,
    price: selectedOption.price,
    image: product.image,
  });

  const handleBuyNow = () => {
    addToCart(buildCartItem(), qty);
    navigate("/checkout");
  };

  return (
    <div className="pt-28 md:pt-36 pb-24 bg-cream">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Breadcrumb */}
        <Reveal className="text-xs font-ui font-semibold text-ink-soft mb-8 flex gap-2 items-center">
          <Link to="/" className="hover:text-sage-deep">Home</Link> /
          <span className="text-ink">{product.name}</span>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Gallery */}
          <Reveal>
            <div className="rounded-[24px] overflow-hidden aspect-square mb-4 shadow-[0_20px_44px_rgba(58,66,52,0.1)]">
              <PlaceholderImage
                src={product.images?.[activeImage]}
                alt={product.name}
                rounded="rounded-none"
                label={product.name}
                className="w-full h-full"
              />
            </div>
            {product.images?.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`aspect-square rounded-xl overflow-hidden border-2 transition-colors ${
                      activeImage === i ? "border-sage-deep" : "border-transparent"
                    }`}
                  >
                    <PlaceholderImage src={img} label={`view ${i + 1}`} rounded="rounded-none" className="w-full h-full" />
                  </button>
                ))}
              </div>
            )}
          </Reveal>

          {/* Details */}
          <Reveal delay={0.1}>
            {product.tag && (
              <span className="inline-block bg-light-sage text-sage-deep text-xs font-ui font-bold px-3 py-1.5 rounded-full mb-4">
                {product.tag}
              </span>
            )}
            <h1 className="font-display text-3xl md:text-4xl">{product.name}</h1>
            <p className="mt-3 text-2xl font-ui font-bold text-sage-deep">
              ₹{selectedOption.price}
            </p>
            <p className="mt-5 text-ink-soft leading-relaxed">{product.description}</p>

            {/* Option / size picker */}
            <div className="mt-8">
              <span className="block font-ui font-bold text-xs uppercase tracking-widest text-ink-soft mb-3">
                Choose an Option
              </span>
              <div className="flex flex-col gap-3">
                {product.options.map((option) => {
                  const isSelected = option.id === selectedOption.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedOptionId(option.id)}
                      className={`w-full flex items-center justify-between gap-4 text-left px-5 py-4 rounded-2xl border-2 transition-all ${
                        isSelected
                          ? "border-sage-deep bg-light-sage"
                          : "border-line bg-ivory hover:border-sage"
                      }`}
                    >
                      <span className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                            isSelected ? "border-sage-deep" : "border-line"
                          }`}
                        >
                          {isSelected && <span className="w-2 h-2 rounded-full bg-sage-deep" />}
                        </span>
                        <span>
                          <span className="block font-ui font-semibold text-sm text-ink">
                            {option.label}
                          </span>
                          <span className="block text-xs text-ink-soft mt-0.5">
                            {option.description}
                          </span>
                        </span>
                      </span>
                      <span className="font-ui font-bold text-sage-deep whitespace-nowrap">
                        ₹{option.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 grid sm:grid-cols-2 gap-4">
              <InfoChip icon={Layers} label="Materials" value={product.materials} />
              <InfoChip icon={Clock} label="Prep Time" value={product.prepTime} />
            </div>

            {/* Quantity selector */}
            <div className="mt-8 flex items-center gap-5">
              <span className="font-ui font-semibold text-sm text-ink-soft">Quantity</span>
              <div className="flex items-center gap-4 border border-line rounded-full px-2 py-1.5">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-light-sage transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-5 text-center font-ui font-semibold">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-light-sage transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => addToCart(buildCartItem(), qty)}
                className="flex-1 border-2 border-sage-deep text-sage-deep font-ui font-semibold px-8 py-4 rounded-full hover:bg-sage-deep hover:text-white transition-all"
              >
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 bg-pastel-green text-ink font-ui font-semibold px-8 py-4 rounded-full shadow-[0_12px_26px_rgba(169,196,160,0.5)] hover:bg-sage transition-all"
              >
                Buy Now
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

function InfoChip({ icon: Icon, label, value }) {
  return (
    <div className="bg-ivory border border-line rounded-xl px-4 py-3.5">
      <div className="flex items-center gap-2 text-sage-deep mb-1">
        <Icon className="w-3.5 h-3.5" />
        <span className="text-[11px] font-ui font-bold uppercase tracking-wide">{label}</span>
      </div>
      <p className="text-xs text-ink-soft leading-snug">{value}</p>
    </div>
  );
}
