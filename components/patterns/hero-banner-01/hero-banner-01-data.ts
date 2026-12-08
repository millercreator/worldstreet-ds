import { createElement } from "react";
import { ShieldCheckIcon, TruckIcon, WalletIcon } from "@worldstreet/icons";

const PRODUCTS = "https://worldstreet-ds.vercel.app/templates/ecommerce-01";
const PHOTOS = "https://worldstreet-ds.vercel.app/patterns/hero-banner-01";

const cut = (name: string, alt: string) => ({ src: `${PHOTOS}/cut-${name}.webp`, alt });
const product = (name: string, alt: string) => ({ src: `${PRODUCTS}/${name}.webp`, alt });
const photo = (name: string, alt: string) => ({ src: `${PHOTOS}/${name}.webp`, alt });
const go = (label: string) => ({ label, href: "#" });

export const OFFER = {
  title: "Year-end finds",
  figure: { prefix: "Up to", value: "₦50k", suffix: "off" },
  body: "Watches, audio and accessories for the finishing touch.",
  action: go("Shop the sale"),
  code: "YEAREND26",
  terms: go("Ends 31 December. Min. spend ₦250,000. Once per account. See terms."),
  images: [
    photo("wrist", "A rose gold watch worn with denim"),
    photo("listen", "Black headphones resting around a woman's neck"),
    photo("style", "A woman in sunglasses and a patterned coat holding shopping"),
  ],
};

export const MEMBER = {
  title: "Members hear about price drops first",
  body: "Save items, track orders and get deals made for members.",
  action: go("Sign in"),
  image: { ...photo("friends", "Two friends in hats laughing together"), position: "50% 30%" },
};

export const APP = {
  title: "Shop from your sofa",
  body: "Order today and follow your delivery on your phone.",
  action: go("Start shopping"),
  image: photo("app", "A woman on a sofa using her phone, with a shopping bag beside her"),
};

export const COLLECTION = {
  title: "Still time for something special",
  body: "New and pre-loved finds, picked this week.",
  action: go("See the collection"),
  perk: "Free delivery",
  images: [
    { ...photo("style", "A woman in sunglasses and a patterned coat holding shopping"), position: "50% 25%" },
    photo("wrist", "A rose gold watch worn with denim"),
    product("handbag", "Black leather handbag"),
    photo("listen", "Black headphones resting around a woman's neck"),
    product("perfume", "Pink perfume bottle"),
  ],
};

export const SALE = {
  title: "Gadget week",
  body: "Phones, audio and tablets at their lowest price this month.",
  action: go("Shop gadgets"),
  endedAction: go("See current deals"),
};

export const SPOTLIGHT = {
  eyebrow: "New arrival",
  title: "Studio wireless headphones",
  body: "Noise cancelling, 30 hours of play and a folding frame.",
  image: product("headphones", "Black over-ear headphones"),
  price: 159000,
  originalPrice: 249000,
  currency: "NGN",
  locale: "en-NG",
  details: go("See details"),
};

export const CATEGORIES = {
  title: "What are you shopping for?",
  action: go("All categories"),
  categories: [
    { label: "Phones", note: "New and used", href: "#", image: product("category-phones", "A hand holding a phone at sunset") },
    { label: "Fashion", note: "This season", href: "#", image: product("category-fashion", "A man in a denim jacket") },
    { label: "Home", note: "Furniture and decor", href: "#", image: product("category-home", "A living room table") },
    { label: "Beauty", note: "Skin and hair", href: "#", image: product("category-beauty", "A woman applying face serum") },
  ],
};

export const SELLER = {
  title: "Sell what you no longer wear",
  action: go("Start selling"),
  image: photo("preloved", "A woman looking through a clothing rail"),
  benefits: [
    { icon: createElement(WalletIcon), title: "Paid to your wallet", text: "Money arrives after the buyer confirms." },
    { icon: createElement(TruckIcon), title: "Delivery arranged", text: "A rider collects from you." },
    { icon: createElement(ShieldCheckIcon), title: "Protected sales", text: "Buyers pay before you hand anything over." },
  ],
};

export const SPLIT = {
  items: [
    { title: "Sound that follows you", body: "Headphones from ₦18,000.", action: go("Shop audio"), image: photo("street", "A woman holding white headphones on a street"), tone: "cobalt" as const },
    { title: "Time, well kept", body: "Watches from ₦25,000.", action: go("Shop watches"), image: photo("cuff", "A dark dial watch on a wrist in a brown jacket"), tone: "red" as const },
  ],
};

const HEADPHONES = cut("headphones", "Black over-ear headphones");
const CONTROLLER = cut("controller", "White wireless game controller");
const HANDHELD = cut("handheld", "Purple handheld game console");
const POCKET = cut("pocket", "Silver pocket game console");
const WATCH = cut("watch", "Black digital sports watch");

export const DEAL = {
  eyebrow: "10 to 27 December",
  title: "Take a seat for less",
  figure: { prefix: "Up to", value: "70%", suffix: "off" },
  body: "Chairs and furniture, just in time for guests.",
  action: go("Shop home"),
  images: [cut("armchair", "Upholstered armchair with a carved wooden frame")],
  tone: "orange" as const,
};

export const PAY_LATER = {
  eyebrow: "Pay in parts",
  title: "Spread the cost",
  figure: { value: "0%", suffix: "interest" },
  body: "Over three months on orders from ₦100,000.",
  action: go("How it works"),
  terms: go("Subject to approval. See terms."),
  images: [WATCH],
  tone: "cobalt" as const,
};

export const EVENT = {
  label: "Flash sale",
  date: "12.12",
  body: "One day only on gaming and audio.",
  action: go("See the deals"),
  images: [CONTROLLER, HEADPHONES],
};

export const PRICE = {
  name: "Studio wireless headphones",
  price: 159000,
  originalPrice: 249000,
  currency: "NGN",
  locale: "en-NG",
  perk: "Free delivery",
  action: go("Buy now"),
  terms: go("While stock lasts. See terms."),
  image: HEADPHONES,
};

export const SHOWCASE = {
  title: "Everything for",
  highlight: "game night",
  sticker: "Up to 40% off",
  decor: ["star", "spark", "coin", "plus", "spark"] as const,
  action: go("Shop gaming"),
  images: [CONTROLLER, HANDHELD, POCKET],
};

export const CAMPAIGN = {
  title: "New home?",
  figure: { prefix: "Save", value: "5%" },
  body: "On your first home order this month.",
  action: go("Shop for your home"),
  image: photo("app", "A woman on a sofa using her phone, with a shopping bag beside her"),
};

export const BESTSELLERS = {
  title: "Bestsellers",
  figure: { value: "10%", suffix: "off" },
  code: "BEST10",
  terms: go("Ends 31 December. Selected items. See terms."),
  images: [HANDHELD, HEADPHONES, WATCH],
};

export const CARDS = {
  items: [
    { title: "Holiday cashback", body: "Up to 5% back to your wallet until 31 December.", action: go("Get cashback"), image: CONTROLLER, tone: "sunny" as const },
    { title: "Win a console", body: "Every order over ₦50,000 enters the draw.", action: go("How to enter"), image: HANDHELD, tone: "violet" as const },
    { title: "Trade in, trade up", body: "Swap an old watch for credit on a new one.", action: go("Get a quote"), image: WATCH, tone: "mint" as const },
  ],
};
