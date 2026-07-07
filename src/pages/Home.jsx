import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import PlaceholderImage from "@/components/PlaceholderImage";
import TrustSection from "@/components/TrustSection";
import FAQAccordion from "@/components/FAQAccordion";
import Reveal from "@/components/Reveal";
import { products } from "@/data/products";

const customBouquet = products[0];

export default function Home() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="pt-32 md:pt-40 pb-20 md:pb-28 relative overflow-hidden bg-gradient-to-b from-light-sage/50 via-cream to-cream">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <span className="eyebrow">Handcrafted, Made to Order</span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.08] mt-4 text-ink">
              Flowers That<br /><span className="italic text-sage-deep">Never Fade.</span>
            </h1>
            <p className="mt-6 text-lg text-ink-soft max-w-md leading-relaxed">
              Handcrafted pipe cleaner bouquets made with care, designed to become lasting memories.
            </p>
            <p className="mt-3 font-ui font-semibold text-sage-deep">
              Custom orders start at ₹250
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to={`/product/${customBouquet.id}`}
                className="bg-pastel-green text-ink font-ui font-semibold px-8 py-4 rounded-full shadow-[0_12px_26px_rgba(169,196,160,0.5)] hover:bg-sage hover:-translate-y-0.5 transition-all"
              >
                Custom Orders
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative rounded-[28px] overflow-hidden shadow-[0_30px_60px_rgba(58,66,52,0.14)] aspect-[4/5]">
              <PlaceholderImage
                src={customBouquet.image}
                alt="Handmade pink pipe cleaner daisy bouquet"
                rounded="rounded-none"
                className="w-full h-full"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <TrustSection />

      {/* ================= CUSTOM ORDERS ================= */}
      <section id="custom-orders" className="py-24 md:py-28 bg-cream">
        <div className="max-w-5xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="rounded-[24px] overflow-hidden aspect-square shadow-[0_20px_44px_rgba(58,66,52,0.1)]">
              <PlaceholderImage
                src={customBouquet.image}
                alt="Handmade pink pipe cleaner daisy bouquet"
                rounded="rounded-none"
                className="w-full h-full"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Made Just For You</span>
            <h2 className="font-display text-3xl md:text-4xl mt-4 leading-tight">
              Design your custom bouquet
            </h2>
            <p className="mt-5 text-ink-soft leading-relaxed">
              {customBouquet.description}
            </p>
            <p className="mt-5 text-2xl font-ui font-bold text-sage-deep">
              Starting at ₹{customBouquet.price}
            </p>
            <Link
              to={`/product/${customBouquet.id}`}
              className="inline-block mt-6 bg-pastel-green text-ink font-ui font-semibold px-8 py-4 rounded-full shadow-[0_12px_26px_rgba(169,196,160,0.5)] hover:bg-sage transition-all"
            >
              Start Your Custom Order
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section id="faq" className="py-20 md:py-28 bg-ivory border-t border-line">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Reveal className="text-center max-w-lg mx-auto mb-14">
            <span className="eyebrow justify-center">Questions</span>
            <h2 className="font-display text-3xl md:text-4xl mt-4">Frequently asked questions</h2>
          </Reveal>
          <Reveal>
            <FAQAccordion />
          </Reveal>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="py-20 md:py-28 bg-cream">
        <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
          <Reveal>
            <span className="eyebrow justify-center">Get in Touch</span>
            <h2 className="font-display text-3xl md:text-4xl mt-4">We'd love to hear from you</h2>
            <p className="mt-4 text-ink-soft">
              For custom orders, questions, or anything else — reach out directly.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center">
              <a
                href="mailto:kbsbrbnb@gmail.com"
                className="flex items-center gap-3 bg-ivory border border-line rounded-2xl px-7 py-5 hover:shadow-[0_14px_30px_rgba(58,66,52,0.08)] transition-shadow"
              >
                <span className="w-11 h-11 rounded-full bg-light-sage flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4.5 h-4.5 text-sage-deep" />
                </span>
                <span className="text-left">
                  <span className="block text-xs font-ui font-bold uppercase tracking-widest text-ink-soft">Email</span>
                  <span className="block font-ui font-semibold text-ink">kbsbrbnb@gmail.com</span>
                </span>
              </a>
              <a
                href="https://instagram.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-ivory border border-line rounded-2xl px-7 py-5 hover:shadow-[0_14px_30px_rgba(58,66,52,0.08)] transition-shadow"
              >
                <span className="w-11 h-11 rounded-full bg-light-sage flex items-center justify-center flex-shrink-0">
                  <InstagramIcon className="w-4.5 h-4.5 text-sage-deep" />
                </span>
                <span className="text-left">
                  <span className="block text-xs font-ui font-bold uppercase tracking-widest text-ink-soft">Instagram</span>
                  <span className="block font-ui font-semibold text-ink">@yourusername</span>
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
