import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/#custom-orders", label: "Custom Orders" },
  { to: "/#faq", label: "FAQ" },
  { to: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-ivory/90 backdrop-blur-md border-line shadow-[0_8px_24px_rgba(58,66,52,0.06)] py-2.5"
          : "bg-ivory/60 backdrop-blur-sm border-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display italic text-xl md:text-2xl text-sage-deep">
          <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
            <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.8" />
            <path d="M20 12v16M14 16l12 8M26 16l-12 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          Dulcis &amp; Bloom
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              className={({ isActive }) =>
                `font-ui text-sm font-medium tracking-wide transition-colors ${
                  isActive ? "text-sage-deep" : "text-ink-soft hover:text-sage-deep"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open cart, ${itemCount} items`}
            className="relative w-11 h-11 rounded-full bg-light-sage flex items-center justify-center hover:bg-pastel-green transition-colors"
          >
            <ShoppingBag className="w-[18px] h-[18px] text-sage-deep" strokeWidth={2} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[19px] h-[19px] px-1 rounded-full bg-sage-deep text-white text-[10px] font-bold flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>

          <button
            className="md:hidden w-11 h-11 rounded-full bg-light-sage flex items-center justify-center"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5 text-sage-deep" /> : <Menu className="w-5 h-5 text-sage-deep" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-ivory border-t border-line ${
          menuOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-5 py-4">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              onClick={() => setMenuOpen(false)}
              className="font-ui text-base font-medium text-ink py-3 border-b border-line last:border-0"
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
