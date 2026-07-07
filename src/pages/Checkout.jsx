import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { sendOrderEmail } from "@/lib/email";
import PlaceholderImage from "@/components/PlaceholderImage";
import Reveal from "@/components/Reveal";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  notes: "",
};

export default function Checkout() {
  const { items, subtotal, shipping, total, clearCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    setStatus("sending");
    setErrorMsg("");

    const result = await sendOrderEmail({ customer: form, items, total });

    if (result.success) {
      setStatus("success");
      clearCart();
    } else {
      setStatus("error");
      setErrorMsg(result.error || "Something went wrong. Please try again or email us directly.");
    }
  };

  // ---------------- Success screen ----------------
  if (status === "success") {
    return (
      <div className="pt-40 pb-32 text-center max-w-lg mx-auto px-5">
        <span className="w-16 h-16 rounded-full bg-light-sage flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-7 h-7 text-sage-deep" />
        </span>
        <h1 className="font-display text-3xl mb-3">Order received</h1>
        <p className="text-ink-soft mb-8">
          Thank you! We've received your order. We'll contact you shortly through email or
          Instagram to confirm your order and provide payment details.
        </p>
        <Link
          to="/"
          className="inline-block bg-pastel-green text-ink font-ui font-semibold px-8 py-3.5 rounded-full hover:bg-sage transition-colors"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  // ---------------- Empty cart ----------------
  if (items.length === 0) {
    return (
      <div className="pt-40 pb-32 text-center max-w-lg mx-auto px-5">
        <h1 className="font-display text-3xl mb-3">Your cart is empty</h1>
        <p className="text-ink-soft mb-8">Add a bouquet to your cart before checking out.</p>
        <Link
          to="/product/custom-bouquet"
          className="inline-block bg-pastel-green text-ink font-ui font-semibold px-8 py-3.5 rounded-full hover:bg-sage transition-colors"
        >
          Start a Custom Order
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 md:pt-36 pb-24 bg-cream">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal className="mb-10">
          <span className="eyebrow">Checkout</span>
          <h1 className="font-display text-3xl md:text-4xl mt-4">Send your order</h1>
          <p className="mt-3 text-ink-soft max-w-xl">
            No payment is collected here — just fill in your details and we'll follow up by
            email or Instagram to confirm everything and arrange payment.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-10">
          {/* Form */}
          <Reveal>
            <form onSubmit={handleSubmit} className="bg-ivory border border-line rounded-2xl p-6 md:p-8">
              <h2 className="font-display text-xl mb-6">Your Details</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Full Name" name="name" value={form.name} onChange={handleChange} required className="sm:col-span-2" />
                <Field label="Email Address" name="email" type="email" value={form.email} onChange={handleChange} required />
                <Field label="Phone Number" name="phone" type="tel" value={form.phone} onChange={handleChange} required />
                <Field label="Delivery Address" name="address" value={form.address} onChange={handleChange} required className="sm:col-span-2" as="textarea" />
                <Field label="Order Notes (optional)" name="notes" value={form.notes} onChange={handleChange} className="sm:col-span-2" as="textarea" />
              </div>

              {status === "error" && (
                <div className="mt-6 flex items-start gap-3 bg-blush/60 border border-blush-deep rounded-xl px-4 py-3.5">
                  <AlertCircle className="w-4.5 h-4.5 text-ink flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-ink">{errorMsg}</p>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-line">
                <p className="text-xs text-ink-soft mb-5">
                  We'll email your order details to our team — no payment is taken on this site.
                </p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-pastel-green text-ink font-ui font-semibold px-8 py-4 rounded-full shadow-[0_12px_26px_rgba(169,196,160,0.5)] hover:bg-sage transition-all disabled:opacity-60"
                >
                  {status === "sending" ? "Sending..." : "Send Order"}
                </button>
              </div>
            </form>
          </Reveal>

          {/* Order summary */}
          <Reveal delay={0.1}>
            <div className="bg-ivory border border-line rounded-2xl p-6 md:p-8 sticky top-28">
              <h2 className="font-display text-xl mb-6">Order Summary</h2>
              <div className="flex flex-col gap-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-16 flex-shrink-0">
                      <PlaceholderImage src={item.image} alt={item.name} rounded="rounded-lg" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-ui font-semibold text-sm">{item.name}</p>
                      <p className="text-xs text-ink-soft">Qty {item.qty}</p>
                    </div>
                    <p className="font-ui font-semibold text-sm text-sage-deep">₹{item.price * item.qty}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-line pt-4 flex flex-col gap-2.5">
                <div className="flex justify-between text-sm text-ink-soft">
                  <span>Subtotal</span>
                  <span className="font-semibold text-ink">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm text-ink-soft">
                  <span>Shipping</span>
                  <span className="font-semibold text-ink">{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between text-base pt-2 border-t border-line mt-1">
                  <span className="font-display">Total</span>
                  <span className="font-ui font-bold text-sage-deep">₹{total}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

function Field({ label, name, type = "text", value, onChange, required, className = "", as = "input" }) {
  const Tag = as;
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-xs font-ui font-bold text-ink-soft uppercase tracking-wide">{label}</span>
      <Tag
        type={as === "input" ? type : undefined}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        rows={as === "textarea" ? 3 : undefined}
        className="w-full px-4 py-3 rounded-xl border border-line bg-cream focus:bg-white focus:border-sage-deep outline-none transition-colors text-sm resize-none"
      />
    </label>
  );
}
