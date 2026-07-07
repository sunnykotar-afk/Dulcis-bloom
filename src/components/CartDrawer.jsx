import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { X, Plus, Minus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import PlaceholderImage from "./PlaceholderImage";
import { RibbonBow } from "./RibbonBow";

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    increaseQty,
    decreaseQty,
    removeFromCart,
    subtotal,
    shipping,
    total,
    freeShippingThreshold,
  } = useCart();

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-ink/30 backdrop-blur-[2px] z-[60]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          />
          <motion.aside
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-ivory z-[70] flex flex-col shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.22, 0.7, 0.34, 1] }}
            role="dialog"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-line">
              <h2 className="font-display text-xl">Your Cart</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
                className="w-9 h-9 rounded-full bg-light-sage flex items-center justify-center hover:bg-pastel-green transition-colors"
              >
                <X className="w-4 h-4 text-sage-deep" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 px-8 text-center">
                <RibbonBow className="w-14 h-14 opacity-70" />
                <p className="font-display text-lg">Your cart is empty</p>
                <p className="text-sm text-ink-soft">
                  Browse the collection to find a bouquet worth keeping.
                </p>
                <Link
                  to="/product/custom-bouquet"
                  onClick={() => setIsCartOpen(false)}
                  className="mt-2 bg-pastel-green text-ink font-ui font-semibold text-sm px-6 py-3 rounded-full hover:bg-sage transition-colors"
                >
                  Custom Orders
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto scroll-thin px-6 py-5 flex flex-col gap-5">
                  {remainingForFreeShipping > 0 ? (
                    <p className="text-xs font-ui font-semibold bg-light-sage text-sage-deep rounded-full px-4 py-2 text-center">
                      Add ₹{remainingForFreeShipping} more for free shipping
                    </p>
                  ) : (
                    <p className="text-xs font-ui font-semibold bg-light-sage text-sage-deep rounded-full px-4 py-2 text-center">
                      You've unlocked free shipping 🌿
                    </p>
                  )}

                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-20 h-20 flex-shrink-0">
                        <PlaceholderImage src={item.image} alt={item.name} rounded="rounded-xl" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-ui font-semibold text-sm text-ink truncate">{item.name}</h3>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-ink-soft hover:text-blush-deep transition-colors flex-shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-sage-deep font-ui font-bold text-sm mt-1">₹{item.price}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <button
                            onClick={() => decreaseQty(item.id)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 rounded-full border border-line flex items-center justify-center hover:bg-light-sage transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-ui font-semibold w-4 text-center">{item.qty}</span>
                          <button
                            onClick={() => increaseQty(item.id)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 rounded-full border border-line flex items-center justify-center hover:bg-light-sage transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-line px-6 py-5 flex flex-col gap-2.5">
                  <div className="flex justify-between text-sm text-ink-soft">
                    <span>Subtotal</span>
                    <span className="font-ui font-semibold text-ink">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm text-ink-soft">
                    <span>Shipping</span>
                    <span className="font-ui font-semibold text-ink">
                      {shipping === 0 ? "Free" : `₹${shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base pt-2 border-t border-line mt-1">
                    <span className="font-display">Total</span>
                    <span className="font-ui font-bold text-sage-deep">₹{total}</span>
                  </div>
                  <Link
                    to="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-3 w-full text-center bg-pastel-green text-ink font-ui font-semibold text-sm px-6 py-3.5 rounded-full hover:bg-sage transition-colors shadow-[0_10px_20px_rgba(169,196,160,0.45)]"
                  >
                    Proceed to Checkout
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
