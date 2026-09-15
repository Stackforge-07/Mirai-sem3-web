// Hero.jsx - Ye bada welcome section hai jo sabse pehle dikhta hai
// (This is the big welcome/hero section at the top)

export default function Hero() {
  return (
    // <section> = page ka ek hissa (section)
    // id="home" isse Navbar ke "Home" link se yahan aa sakte ho
    <section className="hero" id="home">

      {/* ---- Left side: Text content ---- */}
      <div className="hero-content">
        {/* Main heading */}
        <h1 className="hero-title">
          Taste is the <span className="highlight">King</span>
        </h1>

        {/* Chhoti description */}
        <p className="hero-subtitle">
          Fresh flame-grilled burgers, crispy fries, and ice-cold drinks.
          Your favorite meals, made your way.
        </p>

        {/* 2 Buttons - Order Now aur View Offers */}
        <div className="hero-actions">
          <a href="#menu" className="btn btn-primary">Order Now</a>
          <a href="#offers" className="btn btn-secondary">View Offers</a>
        </div>
      </div>

      {/* ---- Right side: Big burger emoji ---- */}
      <div className="hero-image">
        <span className="hero-emoji">🍔</span>
      </div>

    </section>
  );
}
