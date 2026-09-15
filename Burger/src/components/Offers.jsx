// Offers.jsx - Ye component deals aur offers dikhata hai
// (This component shows the deals & offers section)

// Offers data import kiya
import { offers } from "../data/menuData";

export default function Offers() {
  return (
    <section className="offers" id="offers">
      <h2 className="section-title">Deals &amp; Offers</h2>

      <div className="offers-grid">
        {/* offers array me har offer ke liye ek card banao */}
        {offers.map(function (offer) {
          return (
            <div key={offer.id} className="offer-card">
              {/* Offer ka title */}
              <h3 className="offer-title">{offer.title}</h3>

              {/* Offer ki description */}
              <p className="offer-desc">{offer.description}</p>

              {/* Coupon code */}
              <div className="offer-code">
                Use code: <strong>{offer.code}</strong>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}
