import { stays } from "../data/stays";
import { categories, allItems } from "../data/menu";
import { places } from "../data/explore";

// =====================================================
// ATS chatbot (frontend only, rule-based).
// Baad me backend aane par sirf getReply() badlo.
// =====================================================

// Real number aane par yahan badlo (country code ke saath, bina +).
const WHATSAPP_NUMBER = "917075200000";
const ADDRESS =
  "Katagla Village, near Hangover Bridge, Kasol, Himachal Pradesh 175105";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=ATS+Cafe+and+Stay+Katagla+Kasol";

const rupee = (n) => `₹${n.toLocaleString("en-IN")}`;
const wa = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const WELCOME = {
  text: "Hi! I'm the ATS assistant. Ask me about our stays, café menu, places nearby or how to reach us.",
  links: [],
};

export const START_CHIPS = [
  "Stays & prices",
  "Menu",
  "Things to do",
  "How to reach",
  "Book a stay",
];

// ---------- Matching helpers ----------
function prep(message) {
  const q = message
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return { q, tokens: q.split(" ") };
}

// Chhote words (3 letter tak) exact match, lambe words prefix match
function any(p, list) {
  return list.some((w) => {
    if (w.includes(" ")) return p.q.includes(w);
    if (w.length < 4) return p.tokens.includes(w);
    return p.tokens.some((t) => t.startsWith(w));
  });
}

const STAY_KEYS = {
  "riverside-room": ["riverside room", "river room"],
  "garden-cottage": ["garden", "cottage"],
  "dorm-bed": ["dorm", "hostel", "bunk", "shared"],
};

const PLACE_KEYS = {
  "hangover-bridge": ["hangover", "bridge"],
  "kasol-market": ["market", "bazaar"],
  chalal: ["chalal"],
  rasol: ["rasol", "trek"],
  manikaran: ["manikaran", "gurudwara", "hot spring"],
};

const GENERIC = new Set([
  "coffee",
  "tea",
  "cafe",
  "hot",
  "cold",
  "fresh",
  "iced",
  "chicken",
  "paneer",
  "cheese",
]);

const norm = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

function findItems(p) {
  const exact = allItems.filter((i) => p.q.includes(norm(i.name)));
  if (exact.length) return exact.slice(0, 3);
  return allItems
    .filter((i) =>
      norm(i.name)
        .split(" ")
        .some((w) => w.length >= 4 && !GENERIC.has(w) && p.tokens.includes(w))
    )
    .slice(0, 3);
}

// ---------- Replies ----------
function stayReply(stay) {
  return {
    text: `${stay.name}: ${stay.tagline} From ${rupee(stay.priceFrom)} ${stay.priceUnit}. Includes ${stay.amenities
      .slice(0, 3)
      .join(", ")}. This is a starting price, the final rate is confirmed by the café.`,
    links: [
      { label: "View & book", href: `/stays/${stay.slug}` },
      {
        label: "Ask on WhatsApp",
        href: wa(`Hi ATS, I have a question about the ${stay.name}.`),
      },
    ],
    chips: ["Stays & prices", "Menu", "How to reach"],
  };
}

function staysReply() {
  const lines = stays.map(
    (s) => `• ${s.name}: from ${rupee(s.priceFrom)} ${s.priceUnit}`
  );
  return {
    text: `Our stays:\n${lines.join("\n")}\n\nThese are starting prices. Final rates and availability are confirmed by the café.`,
    links: [{ label: "See all stays", href: "/stays" }],
    chips: ["Book a stay", "Menu", "Things to do"],
  };
}

function bookReply() {
  return {
    text: "Booking is easy: open a stay, tap Book this stay, choose your dates and guests, then send the request on WhatsApp. No payment is needed now. We confirm availability with you.",
    links: [
      { label: "Choose a stay", href: "/stays" },
      {
        label: "Book on WhatsApp",
        href: wa("Hi ATS, I would like to book a stay."),
      },
    ],
    chips: ["Stays & prices", "How to reach"],
  };
}

function itemsReply(items) {
  if (items.length === 1) {
    const i = items[0];
    return {
      text: `${i.name} (${i.category}) is ${rupee(i.price)}. ${i.desc} Menu prices are being updated, so please confirm with the café.`,
      links: [{ label: "View item", href: `/menu/${i.slug}` }],
      chips: ["Menu", "Stays & prices"],
    };
  }
  return {
    text: `Here is what I found:\n${items
      .map((i) => `• ${i.name}: ${rupee(i.price)}`)
      .join("\n")}`,
    links: [{ label: "Open the menu", href: "/cafe" }],
    chips: ["Menu", "Things to do"],
  };
}

function menuReply() {
  const best = allItems.filter((i) => i.tag === "Bestseller").slice(0, 4);
  return {
    text: `Our menu has ${categories.map((c) => c.label).join(", ")}.\n\nBestsellers: ${best
      .map((i) => `${i.name} (${rupee(i.price)})`)
      .join(", ")}.\n\nMenu items and prices are being updated, so please confirm with the café.`,
    links: [{ label: "Open the menu", href: "/cafe" }],
    chips: ["Veg options", "Stays & prices", "How to reach"],
  };
}

function vegReply() {
  const veg = allItems.filter((i) => i.veg === true).slice(0, 3);
  return {
    text: `Yes, we have plenty of vegetarian food, marked with a green dot on the menu. For example ${veg
      .map((i) => i.name)
      .join(", ")}.`,
    links: [{ label: "Open the menu", href: "/cafe" }],
    chips: ["Menu", "Stays & prices"],
  };
}

function barReply() {
  return {
    text: "Our bar menu has mocktails, fresh lime soda, iced tea and bottled beer. Alcohol is served to guests aged 21 and above only. Please ask our staff for today's selection.",
    links: [{ label: "Open the menu", href: "/cafe" }],
    chips: ["Menu", "How to reach"],
  };
}

function placeReply(place) {
  return {
    text: `${place.name} (${place.tag}): ${place.intro} Best for: ${place.bestFor}.`,
    links: [
      { label: "View place", href: `/explore/${place.slug}` },
      {
        label: "Ask on WhatsApp",
        href: wa(`Hi ATS, I would like to know how to visit ${place.name}.`),
      },
    ],
    chips: ["Things to do", "Stays & prices"],
  };
}

function exploreReply() {
  return {
    text: `Places worth adding to your day: ${places
      .map((p) => p.name)
      .join(", ")}. Katagla is a good base for the valley.`,
    links: [{ label: "Explore all places", href: "/explore" }],
    chips: ["How to reach", "Stays & prices"],
  };
}

function locationReply() {
  return {
    text: `We are at ${ADDRESS}. Hangover Bridge is the easiest landmark to find us.`,
    links: [
      { label: "Get directions", href: MAPS_URL },
      { label: "About Hangover Bridge", href: "/explore/hangover-bridge" },
    ],
    chips: ["Stays & prices", "Menu"],
  };
}

function contactReply() {
  return {
    text: "The fastest way to reach us is WhatsApp. You can also call us.",
    links: [
      {
        label: "Chat on WhatsApp",
        href: wa("Hi ATS, I'd like to know more."),
      },
      { label: "Call us", href: `tel:+${WHATSAPP_NUMBER}` },
      { label: "Contact page", href: "/contact" },
    ],
    chips: ["Stays & prices", "Menu"],
  };
}

function hoursReply() {
  return {
    text: "Our opening hours are being confirmed. Please check with us on WhatsApp before you visit.",
    links: [
      {
        label: "Ask on WhatsApp",
        href: wa("Hi ATS, what are your opening hours?"),
      },
    ],
    chips: ["How to reach", "Menu"],
  };
}

function fallbackReply() {
  return {
    text: "I'm not sure about that one yet. Our team can answer it quickly on WhatsApp. Or try one of these topics.",
    links: [
      {
        label: "Ask on WhatsApp",
        href: wa("Hi ATS, I have a question."),
      },
    ],
    chips: START_CHIPS,
  };
}

// ---------- Main logic ----------
function reply(message) {
  const p = prep(message);
  if (!p.q) return fallbackReply();

  if (
    any(p, [
      "thanks",
      "thank",
      "thankyou",
      "shukriya",
      "dhanyavad",
      "bye",
      "goodbye",
    ])
  ) {
    return {
      text: "You're welcome! See you by the river soon.",
      links: [],
      chips: ["Stays & prices", "Menu"],
    };
  }

  if (
    p.tokens.length <= 3 &&
    any(p, ["hi", "hii", "hello", "hey", "namaste", "namaskar"])
  ) {
    return { ...WELCOME, chips: START_CHIPS };
  }

  // Specific cheez pehle
  for (const stay of stays) {
    const keys = STAY_KEYS[stay.slug];
    if (keys && any(p, keys)) return stayReply(stay);
  }

  for (const place of places) {
    const keys = PLACE_KEYS[place.slug];
    if (keys && any(p, keys)) return placeReply(place);
  }

  const items = findItems(p);
  if (items.length) return itemsReply(items);

  // General intents
  if (any(p, ["vegetarian", "veggie", "vegan", "nonveg", "veg"]))
    return vegReply();
  if (any(p, ["beer", "alcohol", "cocktail", "mocktail", "bar", "drinks"]))
    return barReply();
  if (any(p, ["book", "reserve", "reservation", "availability", "available"]))
    return bookReply();

  const wantsMenu = any(p, [
    "menu",
    "food",
    "khana",
    "eat",
    "coffee",
    "chai",
    "tea",
    "snack",
    "breakfast",
    "lunch",
    "dinner",
    "cafe",
  ]);
  const wantsPrice = any(p, [
    "price",
    "cost",
    "rate",
    "kitna",
    "charges",
    "tariff",
    "budget",
  ]);

  if (wantsMenu) return menuReply();
  if (
    any(p, [
      "stay",
      "room",
      "kamra",
      "kamre",
      "hotel",
      "night",
      "rehna",
      "rukna",
      "accommodation",
    ]) ||
    wantsPrice
  )
    return staysReply();
  if (
    any(p, [
      "explore",
      "places",
      "sightseeing",
      "nearby",
      "around",
      "attractions",
      "ghoomne",
      "jagah",
      "things to do",
      "visit",
    ])
  )
    return exploreReply();
  if (
    any(p, [
      "where",
      "location",
      "address",
      "reach",
      "direction",
      "map",
      "kahan",
      "kaise",
      "route",
    ])
  )
    return locationReply();
  if (any(p, ["timing", "hours", "open", "close", "closing", "time"]))
    return hoursReply();
  if (
    any(p, [
      "contact",
      "phone",
      "call",
      "number",
      "whatsapp",
      "talk",
      "human",
      "owner",
      "team",
    ])
  )
    return contactReply();

  return fallbackReply();
}

// Backend aane par sirf ye function badlo, jaise:
// const res = await fetch("/api/chat", { method: "POST", body: JSON.stringify({ message }) });
// return res.json(); // { text, links, chips }
export async function getReply(message) {
  return reply(message);
}