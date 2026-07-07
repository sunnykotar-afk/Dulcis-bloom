import { motion } from "framer-motion";

/**
 * Reveal — subtle fade/rise-in on scroll. Intentionally restrained
 * (per the brief: no flashy animation) — used consistently instead
 * of one-off transition definitions scattered through pages.
 */
export default function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 0.7, 0.34, 1] }}
    >
      {children}
    </MotionTag>
  );
}
