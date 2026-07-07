// ============================================================
// ORDER EMAIL (EmailJS)
// ------------------------------------------------------------
// This file isolates all "send the order to us" logic so the rest
// of the app never touches EmailJS directly. There is no payment
// gateway anywhere in this project — checkout only collects order
// details and emails them to the shop owner for manual follow-up.
//
// To go live:
//   1. Create a free account at https://www.emailjs.com
//   2. Add an Email Service (e.g. Gmail) connected to
//      kbsbrbnb@gmail.com
//   3. Create an Email Template with the variables referenced in
//      `buildTemplateParams` below (customer_name, customer_email,
//      customer_phone, delivery_address, order_notes, order_items,
//      total_amount, order_date) — EmailJS lets you design the
//      email layout around these variables in its dashboard.
//   4. Copy your Service ID, Template ID, and Public Key into a
//      `.env` file (see `.env.example`).
//
// Nothing here is hardcoded, and no secret key is ever required on
// the front end — EmailJS's Public Key is safe to expose in client
// code by design.
//
// If an online payment gateway is added later, this file can stay
// exactly as-is: a payment step would simply run before
// `sendOrderEmail` is called in Checkout.jsx.
// ============================================================

import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || null;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || null;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || null;

const SHOP_EMAIL = "kbsbrbnb@gmail.com";

/** Formats the cart into a clean, readable line-item list for the email body. */
function formatOrderItems(items) {
  return items
    .map((item, i) => {
      const lineTotal = item.price * item.qty;
      return `${i + 1}. ${item.name}\n   Qty: ${item.qty}  ×  ₹${item.price}  =  ₹${lineTotal}`;
    })
    .join("\n\n");
}

/** Builds the exact variable set the EmailJS template expects. */
function buildTemplateParams({ customer, items, total }) {
  return {
    to_email: SHOP_EMAIL,
    customer_name: customer.name,
    customer_email: customer.email,
    customer_phone: customer.phone,
    delivery_address: customer.address,
    order_notes: customer.notes?.trim() ? customer.notes : "—",
    order_items: formatOrderItems(items),
    total_amount: `₹${total}`,
    order_date: new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }),
  };
}

/**
 * Sends the order summary email via EmailJS.
 * Returns { success: boolean, error?: string }.
 */
export async function sendOrderEmail({ customer, items, total }) {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    console.warn(
      "[email] EmailJS env vars are not set — running in preview/demo mode. " +
        "See .env.example to connect a real email service."
    );
    // Demo mode: simulate success so the flow can still be reviewed end-to-end.
    await new Promise((resolve) => setTimeout(resolve, 900));
    return { success: true, demo: true };
  }

  try {
    const templateParams = buildTemplateParams({ customer, items, total });
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
      publicKey: PUBLIC_KEY,
    });
    return { success: true };
  } catch (err) {
    console.error("[email] Failed to send order email:", err);
    return { success: false, error: err?.text || "Something went wrong sending your order." };
  }
}
