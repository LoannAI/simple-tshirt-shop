// Simple in-memory product catalog (could be loaded from a CMS)
const PRODUCTS = [
  {
    id: "tee-black",
    name: "T‑Shirt Noir Classique",
    description: "Coton bio 180g/m², coupe unisexe.",
    price: 2490, // in cents
    oldPrice: 2990,
    image: "assets/tee-black.jpg",
    sizes: ["S","M","L","XL"],
    // Optional: Stripe Price ID if you configure Stripe
    stripePriceId: "price_REPLACE_ME_BLACK"
  },
  {
    id: "tee-white",
    name: "T‑Shirt Blanc Minimal",
    description: "Logo brodé, ultra‑confort.",
    price: 2790,
    oldPrice: null,
    image: "assets/tee-white.jpg",
    sizes: ["S","M","L","XL"],
    stripePriceId: "price_REPLACE_ME_WHITE"
  },
  {
    id: "tee-color",
    name: "T‑Shirt Couleur Pop",
    description: "Couleurs vives, toucher doux.",
    price: 2990,
    oldPrice: 3490,
    image: "assets/tee-color.jpg",
    sizes: ["S","M","L","XL"],
    stripePriceId: "price_REPLACE_ME_COLOR"
  }
];

// Helpers
const formatPrice = (cents, currency = 'EUR') =>
  (cents/100).toLocaleString('fr-FR', { style: 'currency', currency });
