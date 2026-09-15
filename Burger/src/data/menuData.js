// menuData.js - Ye file me saara data (items, categories, offers) rakha hai
// Isko alag file me isliye rakha hai taaki components chhote aur saaf rahein
// (This file stores all the data separately so components stay clean)

// ---- MENU ITEMS ----
// Har item ek object hai jisme ye properties hain:
//   id          = unique number (har item ka alag)
//   name        = item ka naam
//   price       = kitne ka hai (₹ me)
//   category    = kis category me aata hai (burgers, sides, drinks, desserts)
//   description = chhoti description
//   image       = emoji jo image ki jagah dikhega
//   isVeg       = true agar vegetarian hai, false agar non-veg

export const menuItems = [
  {
    id: 1,
    name: "Whopper",
    price: 199,
    category: "burgers",
    description: "Flame-grilled beef patty with tomatoes, lettuce, mayo, ketchup, pickles, and onions on a sesame seed bun.",
    image: "🍔",
    isVeg: false,
  },
  {
    id: 2,
    name: "Chicken Whopper",
    price: 179,
    category: "burgers",
    description: "Crispy chicken patty with lettuce, mayo, tomatoes, and pickles on a sesame seed bun.",
    image: "🍔",
    isVeg: false,
  },
  {
    id: 3,
    name: "Veg Whopper",
    price: 149,
    category: "burgers",
    description: "Flame-grilled veggie patty with lettuce, mayo, tomatoes, and pickles on a sesame seed bun.",
    image: "🍔",
    isVeg: true,
  },
  {
    id: 4,
    name: "Crispy Chicken",
    price: 129,
    category: "burgers",
    description: "Tender crispy chicken patty with lettuce and mayo on a toasted bun.",
    image: "🍔",
    isVeg: false,
  },
  {
    id: 5,
    name: "BK Veggie",
    price: 99,
    category: "burgers",
    description: "Crunchy veggie patty with lettuce, mayo, and onions on a soft bun.",
    image: "🍔",
    isVeg: true,
  },
  {
    id: 6,
    name: "French Fries (M)",
    price: 89,
    category: "sides",
    description: "Golden, crispy, and perfectly salted fries.",
    image: "🍟",
    isVeg: true,
  },
  {
    id: 7,
    name: "French Fries (L)",
    price: 119,
    category: "sides",
    description: "Large serving of our golden crispy fries.",
    image: "🍟",
    isVeg: true,
  },
  {
    id: 8,
    name: "Chicken Nuggets (6pc)",
    price: 129,
    category: "sides",
    description: "Six pieces of tender, crispy chicken nuggets.",
    image: "🍗",
    isVeg: false,
  },
  {
    id: 9,
    name: "Onion Rings",
    price: 99,
    category: "sides",
    description: "Crispy battered onion rings, golden fried to perfection.",
    image: "🧅",
    isVeg: true,
  },
  {
    id: 10,
    name: "Coca-Cola (M)",
    price: 69,
    category: "drinks",
    description: "Medium chilled Coca-Cola.",
    image: "🥤",
    isVeg: true,
  },
  {
    id: 11,
    name: "Chocolate Shake",
    price: 129,
    category: "drinks",
    description: "Rich and creamy chocolate milkshake.",
    image: "🥛",
    isVeg: true,
  },
  {
    id: 12,
    name: "Sundae - Chocolate",
    price: 79,
    category: "desserts",
    description: "Creamy vanilla soft serve with rich chocolate sauce.",
    image: "🍨",
    isVeg: true,
  },
  {
    id: 13,
    name: "Brownie Sundae",
    price: 119,
    category: "desserts",
    description: "Warm brownie topped with vanilla soft serve and chocolate sauce.",
    image: "🍫",
    isVeg: true,
  },
];

// ---- CATEGORIES ----
// Ye categories Menu me filter buttons ke liye hain
export const categories = [
  { id: "all", label: "All" },
  { id: "burgers", label: "Burgers" },
  { id: "sides", label: "Sides" },
  { id: "drinks", label: "Drinks" },
  { id: "desserts", label: "Desserts" },
];

// ---- OFFERS ----
// Ye deals/offers section ke liye hain
export const offers = [
  {
    id: 1,
    title: "Whopper Wednesday",
    description: "Get a Whopper at just ₹99 every Wednesday!",
    code: "WHOPWED",
  },
  {
    id: 2,
    title: "King Deal",
    description: "Burger + Fries + Drink starting at ₹199",
    code: "KINGDEAL",
  },
  {
    id: 3,
    title: "Family Feast",
    description: "4 Burgers + 2 Fries + 4 Drinks at ₹699",
    code: "FAMILY4",
  },
];
