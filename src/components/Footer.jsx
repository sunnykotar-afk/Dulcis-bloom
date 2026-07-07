import { Link } from "react-router-dom";
import { Mail, ArrowUp } from "lucide-react";
import InstagramIcon from "./InstagramIcon";

export default function Footer() {
  return (
    <footer className="bg-[#2E362A] text-cream pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 font-display italic text-xl text-white mb-3">
              <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
                <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.8" />
                <path d="M20 12v16M14 16l12 8M26 16l-12 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              Dulcis &amp; Bloom
            </div>
            <p className="text-sm text-white/60 max-w-xs leading-relaxed">
              Handcrafted pipe cleaner bouquets, made individually to order and built to last.
            </p>
          </div>

          <div>
            <h4 className="font-ui font-bold text-xs uppercase tracking-widest text-white/90 mb-4">Explore</h4>
            <ul className="flex flex-col gap-3 text-sm text-white/60">
              <li><Link to="/product/custom-bouquet" className="hover:text-pastel-green transition-colors">Custom Orders</Link></li>
              <li><Link to="/#faq" className="hover:text-pastel-green transition-colors">FAQ</Link></li>
              <li><Link to="/checkout" className="hover:text-pastel-green transition-colors">Checkout</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-ui font-bold text-xs uppercase tracking-widest text-white/90 mb-4">Contact</h4>
            <ul className="flex flex-col gap-3 text-sm text-white/60">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:kbsbrbnb@gmail.com" className="hover:text-pastel-green transition-colors">
                  kbsbrbnb@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <InstagramIcon className="w-4 h-4" />
                <a href="https://instagram.com/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-pastel-green transition-colors">
                  @yourusername
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-xs text-white/45">
          <p>&copy; {new Date().getFullYear()} Dulcis &amp; Bloom. All rights reserved.</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}

function BackToTop() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="flex items-center gap-2 text-white/70 hover:text-pastel-green transition-colors font-ui font-semibold"
    >
      Back to top <ArrowUp className="w-3.5 h-3.5" />
    </button>
  );
}
