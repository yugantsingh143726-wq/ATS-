// =====================================================
// DUMMY DATA — real details aane par sirf ye file badlo.
// image / gallery me { src, alt } likhna.
// =====================================================

// Real data aane par isse false kar do, notice chhup jayega.
export const SHOW_SAMPLE_NOTICE = true;

export const stays = [
  {
    slug: "riverside-room",
    icon: "bed",
    label: "Sample stay",
    name: "Riverside Room",
    tagline: "Wake up to the sound of the river.",
    description:
      "A calm room close to the river and the café, for travellers who want a quiet place to rest after a day in the valley.",
    details: [
      { label: "Sleeps", value: "2 guests" },
      { label: "Best for", value: "Couples and friends" },
      { label: "Price", value: "From ₹3,500" },
    ],
    amenities: [
      "River-facing window",
      "King bed with fresh linen",
      "Hot water all day",
      "Wi-Fi",
      "Attached bathroom",
      "Café just steps away",
    ],
    priceFrom: 3500,
    priceUnit: "per night",
    maxGuests: 2,
    image: {
      src: "/images/stay-riverside-room.jpg",
      alt: "Bedroom with a large window overlooking the valley",
    },
    gallery: [],
  },
  {
    slug: "garden-cottage",
    icon: "tree",
    label: "Sample stay",
    name: "Garden Cottage",
    tagline: "A private cottage among the pines.",
    description:
      "A private cottage set among the pines, with its own quiet corner and a short walk to the riverside café.",
    details: [
      { label: "Sleeps", value: "2 to 4 guests" },
      { label: "Best for", value: "Small groups and families" },
      { label: "Price", value: "From ₹5,200" },
    ],
    amenities: [
      "Private porch",
      "Two double beds",
      "Hot water all day",
      "Wi-Fi",
      "Attached bathroom",
      "Bonfire on request",
    ],
    priceFrom: 5200,
    priceUnit: "per night",
    maxGuests: 4,
    image: {
      src: "/images/stay-garden-cottage.jpg",
      alt: "Wooden cottage among pine trees at dusk",
    },
    gallery: [],
  },
  {
    slug: "dorm-bed",
    icon: "users",
    label: "Sample stay",
    name: "Shared Dorm",
    tagline: "Simple beds, easy company.",
    description:
      "A simple shared stay for solo travellers who like meeting people, with the café just steps away.",
    details: [
      { label: "Sleeps", value: "Per bed" },
      { label: "Best for", value: "Solo travellers" },
      { label: "Price", value: "From ₹900" },
    ],
    amenities: [
      "Reading light at every bed",
      "Personal locker",
      "Shared bathrooms with hot water",
      "Wi-Fi",
      "Common lounge",
      "Café just steps away",
    ],
    priceFrom: 900,
    priceUnit: "per bed, per night",
    maxGuests: 8,
    image: {
      src: "/images/stay-dorm.jpg",
      alt: "Shared dorm with wooden bunk beds",
    },
    gallery: [],
  },
];

export function getStay(slug) {
  return stays.find((s) => s.slug === slug);
}