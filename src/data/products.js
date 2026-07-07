// ============================================================
// PRODUCT DATA
// Currently set up for a single, custom-order-only offering with
// multiple size/style options (each with its own price), since
// only one real product photo is available so far. Add more
// products or options here later — the option picker on the
// product page reads directly from the `options` array below.
// ============================================================

export const products = [
  {
    id: "custom-bouquet",
    name: "Custom Pipe Cleaner Bouquet",
    tag: "Made to Order",
    image: "/images/pink-daisy-bouquet.jpg",
    // `price` reflects the lowest option, used for "Starting at" copy
    price: 250,
    category: "Custom",
    shortDescription:
      "A one-of-a-kind bouquet twisted by hand in your choice of colours, made just for you.",
    description:
      "Every Custom Bouquet is designed around you — choose your colour palette and size below, and share any occasion details when you order. Each stem is shaped and twisted entirely by hand from soft chenille pipe cleaners, then gathered and wrapped for a bouquet that keeps its shape and colour for years.",
    materials: "Chenille pipe cleaner stems, floral wire core, wrap style of your choice.",
    dimensions: "Varies by option selected below",
    prepTime: "2–5 days, depending on size",
    images: ["/images/pink-daisy-bouquet.jpg"],
    options: [
      {
        id: "single-flower",
        label: "Single Flower (No Bouquet)",
        description: "One handmade stem, unwrapped.",
        price: 250,
      },
      {
        id: "single-bouquet",
        label: "Single Flower Bouquet",
        description: "One stem, wrapped as a small gift-ready bouquet.",
        price: 400,
      },
      {
        id: "medium-bouquet",
        label: "Medium Bouquet (3 Flowers)",
        description: "Three blooms gathered into a fuller bouquet.",
        price: 750,
      },
      {
        id: "fairy-light-bouquet",
        label: "Fairy Light Flower Bouquet",
        description: "A bouquet finished with woven fairy lights.",
        price: 1000,
      },
      {
        id: "big-bouquet",
        label: "Big Bouquet (4 Flowers + Filler Flowers)",
        description: "Four main blooms with filler flowers for a fuller look.",
        price: 1200,
      },
    ],
  },
];

export const getProductById = (id) => products.find((p) => p.id === id);
