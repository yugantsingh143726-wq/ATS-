// =====================================================
// DUMMY DATA — real menu aane par sirf ye file badlo.
// image: "/images/menu/<naam>.jpg". Photo na ho to ye line hata do.
// veg: true/false sirf Food ke liye (drinks me hata do).
// tag: "Bestseller" jaisa chhota label (optional).
// =====================================================

// Real data aane par isse false kar do, notice chhup jayega.
export const SHOW_SAMPLE_NOTICE = true;

export const categories = [
  {
    id: "coffee",
    label: "Coffee & Tea",
    items: [
      { name: "Espresso", desc: "A short, strong shot of freshly ground coffee.", price: 120, image: "/images/menu/espresso.jpg" },
      { name: "Cappuccino", desc: "Espresso with steamed milk and a thick layer of foam.", price: 160, tag: "Bestseller", image: "/images/menu/cappuccino.jpg" },
      { name: "Café Latte", desc: "Smooth and milky, finished with latte art.", price: 170, image: "/images/menu/cafe-latte.jpg" },
      { name: "Cold Coffee", desc: "Chilled and creamy, served over ice.", price: 190, image: "/images/menu/cold-coffee.jpg" },
      { name: "Masala Chai", desc: "Slow-brewed with ginger, cardamom and fresh milk.", price: 80, tag: "Bestseller", image: "/images/menu/masala-chai.jpg" },
      { name: "Ginger Honey Tea", desc: "A warming cup for chilly valley evenings.", price: 100, image: "/images/menu/ginger-honey-tea.jpg" },
      { name: "Hot Chocolate", desc: "Rich dark chocolate melted into hot milk.", price: 200, image: "/images/menu/hot-chocolate.jpg" },
    ],
  },
  {
    id: "food",
    label: "Food",
    items: [
      { name: "Veggie Maggi", desc: "The mountain classic, loaded with vegetables.", price: 120, veg: true, tag: "Bestseller", image: "/images/menu/veggie-maggi.jpg" },
      { name: "Cheese Garlic Toast", desc: "Crisp toasted bread with garlic butter and melted cheese.", price: 160, veg: true, image: "/images/menu/cheese-garlic-toast.jpg" },
      { name: "Paneer Tikka Wrap", desc: "Smoky paneer, onions and mint chutney in a soft wrap.", price: 240, veg: true, image: "/images/menu/paneer-tikka-wrap.jpg" },
      { name: "Margherita Pizza", desc: "Tomato, mozzarella and fresh basil on a thin crust.", price: 320, veg: true, image: "/images/menu/margherita-pizza.jpg" },
      { name: "Pasta Alfredo", desc: "Creamy white sauce with herbs and garlic.", price: 280, veg: true, image: "/images/menu/pasta-alfredo.jpg" },
      { name: "Chicken Momos", desc: "Steamed dumplings served with spicy red chutney.", price: 220, veg: false, image: "/images/menu/chicken-momos.jpg" },
      { name: "Shakshuka", desc: "Eggs poached in a spiced tomato and pepper sauce.", price: 300, veg: false, image: "/images/menu/shakshuka.jpg" },
    ],
  },
  {
    id: "bar",
    label: "Bar",
    items: [
      { name: "Virgin Mojito", desc: "Mint, lime and soda over crushed ice.", price: 180, tag: "Bestseller", image: "/images/menu/virgin-mojito.jpg" },
      { name: "Blue Lagoon", desc: "Blue curaçao syrup, lemon and soda.", price: 200, image: "/images/menu/blue-lagoon.jpg" },
      { name: "Fresh Lime Soda", desc: "Sweet, salted or mixed.", price: 120, image: "/images/menu/fresh-lime-soda.jpg" },
      { name: "Iced Peach Tea", desc: "Black tea with peach, served cold.", price: 170, image: "/images/menu/iced-peach-tea.jpg" },
      { name: "Bottled Beer", desc: "Ask our staff for today's selection.", price: 280, image: "/images/menu/bottled-beer.jpg" },
    ],
  },
];


// ---------- Detail pages ke liye helpers ----------
export function slugify(name) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const allItems = categories.flatMap((c) =>
  c.items.map((item) => ({
    ...item,
    slug: slugify(item.name),
    category: c.label,
    categoryId: c.id,
  }))
);

export function getItem(slug) {
  return allItems.find((i) => i.slug === slug);
}