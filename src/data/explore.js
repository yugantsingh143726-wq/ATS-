// =====================================================
// DUMMY DATA — real details aane par sirf ye file badlo.
// image: { src, alt }. Photo na ho to us place ki image line
// ko "image: null," kar do.
// =====================================================

// Real data aane par isse false kar do, notice chhup jayega.
export const SHOW_SAMPLE_NOTICE = true;

export const places = [
  {
    slug: "hangover-bridge",
    icon: "landmark",
    name: "Hangover Bridge",
    tag: "Landmark",
    text: "A bridge near ATS that helps visitors find their way to Katagla village.",
    intro:
      "Hangover Bridge is the easiest landmark for finding ATS. Once you reach it, Katagla village and the riverside café are close by.",
    bestFor: "First-time visitors",
    goodToKnow: [
      "ATS is in Katagla village, near this bridge",
      "Share it as a landmark with your driver",
      "Lovely spot for a short evening walk",
    ],
    image: {
      src: "/images/explore/hangover-bridge.jpg",
      alt: "Footbridge over the Parvati River with prayer flags and pine forest",
    },
  },
  {
    slug: "kasol-market",
    icon: "shopping",
    name: "Kasol Market",
    tag: "Market",
    text: "The main market of Kasol, lined with cafés, shops and travellers.",
    intro:
      "The main market of Kasol is where most travellers spend their evenings, with cafés, small shops and a lively crowd.",
    bestFor: "Shopping and evening strolls",
    goodToKnow: [
      "Cafés, shops and street food in one stretch",
      "Busiest in the evening",
      "Ask us for the best way to reach it from ATS",
    ],
    image: {
      src: "/images/explore/kasol-market.jpg",
      alt: "Kasol market lane at dusk with glowing lanterns",
    },
  },
  {
    slug: "chalal",
    icon: "walk",
    name: "Chalal",
    tag: "Walk",
    text: "A quiet village reached by a walking trail from Kasol, popular for an easy day out.",
    intro:
      "Chalal is a quiet village reached by a walking trail from Kasol. It is a popular easy day out, with riverside paths and small cafés.",
    bestFor: "A relaxed half-day walk",
    goodToKnow: [
      "Reached on foot by a trail from Kasol",
      "Carry water and wear comfortable shoes",
      "Start in daylight so you are back before dark",
    ],
    image: {
      src: "/images/explore/chalal.jpg",
      alt: "Forest trail beside a river leading to Chalal village",
    },
  },
  {
    slug: "rasol",
    icon: "mountain",
    name: "Rasol Trek",
    tag: "Trek",
    text: "A steep trek to the secluded village of Rasol, best done with an early start.",
    intro:
      "A steep trek up to the secluded village of Rasol. It rewards the effort with mountain views and a very different pace from the valley below.",
    bestFor: "Active travellers",
    goodToKnow: [
      "Steep climb, so start early",
      "Carry water, snacks and a light jacket",
      "Ask us on arrival for current trail guidance",
    ],
    image: {
      src: "/images/explore/rasol.jpg",
      alt: "Mountain trail through pine forest towards Rasol village",
    },
  },
  {
    slug: "manikaran",
    icon: "map",
    name: "Manikaran",
    tag: "Day trip",
    text: "A well-known pilgrimage town further up the Parvati Valley.",
    intro:
      "Manikaran is a well-known pilgrimage town further up the Parvati Valley, known for its gurudwara and hot springs.",
    bestFor: "A full-day trip",
    goodToKnow: [
      "Further up the valley, so plan a half to full day",
      "Cover your head when entering the gurudwara",
      "Ask us about the easiest way to get there",
    ],
    image: {
      src: "/images/explore/manikaran.jpg",
      alt: "Riverside town of Manikaran with steam from hot springs",
    },
  },
];

export function getPlace(slug) {
  return places.find((p) => p.slug === slug);
}