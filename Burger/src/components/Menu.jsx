// Menu.jsx - Ye component menu items dikhata hai with category filter
// (This component shows menu items and lets you filter by category)

// useState = React ka ek special function jo VALUE YAAD RAKHTA hai
// Jab value change hoti hai, React page ko dobara render karta hai
import { useState } from "react";

// Menu data import kiya (items list, categories list)
import { menuItems, categories } from "../data/menuData";

export default function Menu() {
  // ---- STATE (yaad rakhne wali values) ----

  // activeCategory = abhi konsi category selected hai ("all" = sab dikhao)
  // setActiveCategory = is value ko change karne ka function
  const [activeCategory, setActiveCategory] = useState("all");

  // vegOnly = kya sirf veg items dikhane hain? (true/false)
  // setVegOnly = is value ko change karne ka function
  const [vegOnly, setVegOnly] = useState(false);

  // ---- FILTERING (items ko chhaanna/filter karna) ----

  // menuItems array me se sirf wahi items rakho jo conditions match karein
  const filtered = menuItems.filter(function (item) {
    // Condition 1: Category match karo
    // Agar "all" selected hai toh sab match, warna sirf usi category ke items
    const categoryOk = activeCategory === "all" || item.category === activeCategory;

    // Condition 2: Veg filter check karo
    // Agar vegOnly OFF hai toh sab ok, agar ON hai toh sirf veg items
    const vegOk = vegOnly === false || item.isVeg === true;

    // Dono conditions sahi honi chahiye (&&  = AND)
    return categoryOk && vegOk;
  });

  return (
    <section className="menu" id="menu">
      <h2 className="section-title">Our Menu</h2>

      {/* ---- Category Buttons + Veg Toggle ---- */}
      <div className="menu-controls">

        {/* Category tabs - har category ke liye ek button banao */}
        <div className="category-tabs">
          {categories.map(function (cat) {
            return (
              <button
                key={cat.id}
                className={activeCategory === cat.id ? "tab active" : "tab"}
                onClick={function () { setActiveCategory(cat.id); }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Veg Only checkbox */}
        <label className="veg-toggle">
          <input
            type="checkbox"
            checked={vegOnly}
            onChange={function (e) { setVegOnly(e.target.checked); }}
          />
          <span>Veg Only</span>
        </label>

      </div>

      {/* ---- Menu Items Grid ---- */}
      <div className="menu-grid">
        {filtered.length > 0 ? (
          // Har filtered item ke liye ek card banao
          filtered.map(function (item) {
            return (
              // Ek menu item card
              <div key={item.id} className="menu-item">
                {/* Item ki image (emoji) */}
                <div className="menu-item-image">
                  <span className="item-emoji">{item.image}</span>
                </div>
                {/* Item ki info - naam, description, price */}
                <div className="menu-item-info">
                  <h3 className="menu-item-name">{item.name}</h3>
                  <p className="menu-item-desc">{item.description}</p>
                  <span className="menu-item-price">₹{item.price}</span>
                </div>
              </div>
            );
          })
        ) : (
          // Agar koi item nahi mila toh ye message dikhao
          <p className="no-items">No items found in this category.</p>
        )}
      </div>

    </section>
  );
}
