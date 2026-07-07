import { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "Are these real flowers?",
    a: "No — each bloom is handcrafted from pipe cleaners (chenille stems), shaped to resemble real flowers but designed to last for years without water or sunlight.",
  },
  {
    q: "Can I customize a bouquet?",
    a: "Yes. You can choose your colour palette, bloom types, size, and wrap style. Mention your preferences in the order notes at checkout or reach out beforehand.",
  },
  {
    q: "How long do the bouquets last?",
    a: "With normal care, a pipe cleaner bouquet holds its shape and colour for years — there's no wilting, watering, or maintenance required.",
  },
  {
    q: "How are orders packed?",
    a: "Every bouquet is wrapped and cushioned securely before shipping, so it arrives in the same condition it left our hands.",
  },
  {
    q: "Do you deliver across India?",
    a: "Yes, we currently ship pan-India. Delivery timelines vary slightly by location and are confirmed at checkout.",
  },
  {
    q: "How long does it take to make an order?",
    a: "Most bouquets take 2–4 days to craft, and custom designs can take up to a week depending on complexity. Estimated preparation time is listed on each product page.",
  },
  {
    q: "How do I pay for my order?",
    a: "There's no online payment on this site — submitting the checkout form simply sends us your order details. We'll follow up by email or Instagram to confirm everything and arrange payment.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="flex flex-col gap-3 max-w-2xl mx-auto">
      {faqs.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={item.q}
            className={`border border-line rounded-2xl bg-ivory overflow-hidden transition-shadow ${
              isOpen ? "shadow-[0_10px_24px_rgba(58,66,52,0.08)]" : ""
            }`}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-ui font-semibold text-[0.98rem] text-ink">{item.q}</span>
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                  isOpen ? "bg-sage-deep rotate-45" : "bg-light-sage"
                }`}
              >
                <Plus className={`w-3.5 h-3.5 ${isOpen ? "text-white" : "text-sage-deep"}`} />
              </span>
            </button>
            <div
              className="grid transition-all duration-300 ease-in-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-5 text-sm text-ink-soft leading-relaxed">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
