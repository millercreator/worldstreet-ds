import { createElement } from "react";
import { MessagesIcon, RocketIcon } from "@worldstreet/icons";

const PRODUCTS = "https://worldstreet-ds.vercel.app/templates/ecommerce-01";

export const PROMOS = [
  { title: "Play Moonshot", tagline: "A quick game: cash out in time.", href: "#", platform: "arcade", art: createElement(RocketIcon) },
  { title: "WorldSpace", tagline: "Where traders talk.", href: "#", platform: "worldspace", art: createElement(MessagesIcon) },
];

export const CODE = {
  title: "10% off your first order",
  terms: "Up to ₦5,000. New accounts only. Ends 31 December.",
  code: "HELLO10",
};

export const NOTICE = {
  message: "Order by 18 December to get your delivery before Christmas.",
  action: { label: "Delivery dates", href: "#" },
};

export const DELIVERY = {
  subtotal: 20500,
  threshold: 25000,
  action: { label: "Keep shopping", href: "#" },
  currency: "NGN",
  locale: "en-NG",
};

export const CART = {
  count: 3,
  total: 214000,
  currency: "NGN",
  locale: "en-NG",
  action: { label: "Go to cart", href: "#" },
  images: [
    { src: `${PRODUCTS}/headphones.webp`, alt: "Black headphones" },
    { src: `${PRODUCTS}/sneakers.webp`, alt: "White running shoe" },
    { src: `${PRODUCTS}/sunglasses.webp`, alt: "Round sunglasses" },
  ],
};
