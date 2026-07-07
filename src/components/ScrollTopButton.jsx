import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className={`fixed bottom-7 right-7 w-12 h-12 rounded-full bg-sage-deep text-white flex items-center justify-center shadow-[0_12px_26px_rgba(91,120,82,0.4)] transition-all duration-300 z-40 ${
        show ? "opacity-100 translate-y-0 visible" : "opacity-0 translate-y-3 invisible"
      }`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
