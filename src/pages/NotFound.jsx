import { Link } from "react-router-dom";
import { RibbonBow } from "@/components/RibbonBow";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-5 bg-cream">
      <RibbonBow className="w-14 h-14 mb-6 opacity-70" />
      <h1 className="font-display text-4xl mb-3">Page not found</h1>
      <p className="text-ink-soft mb-8 max-w-sm">
        The page you're looking for may have been moved or doesn't exist.
      </p>
      <Link
        to="/"
        className="bg-pastel-green text-ink font-ui font-semibold px-8 py-3.5 rounded-full hover:bg-sage transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
