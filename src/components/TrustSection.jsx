import { Heart, PackageCheck, Sparkles, ClipboardCheck, MessageCircle } from "lucide-react";
import Reveal from "./Reveal";

const signals = [
  { icon: Heart, label: "Handmade with care" },
  { icon: PackageCheck, label: "Carefully packed" },
  { icon: Sparkles, label: "Custom-made on order" },
  { icon: ClipboardCheck, label: "Order confirmed by email" },
  { icon: MessageCircle, label: "Responsive customer support" },
];

export default function TrustSection() {
  return (
    <section className="py-14 border-y border-line bg-ivory">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <Reveal className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {signals.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-light-sage flex items-center justify-center">
                <Icon className="w-5 h-5 text-sage-deep" strokeWidth={2} />
              </div>
              <span className="text-xs font-ui font-semibold text-ink-soft leading-snug">{label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
