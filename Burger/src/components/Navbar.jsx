// Navbar.jsx - Ye component sabse upar wala navigation bar hai
// (This is the top navigation bar component)

export default function Navbar() {
  return (
    // <nav> tag = navigation section (jaise website ke top pe hota hai)
    <nav className="navbar">
      <div className="navbar-inner">

        {/* ---- Logo Section ---- */}
        <div className="navbar-logo">
          <span className="logo-icon">👑</span>  {/* Crown emoji as logo */}
          <div className="logo-text">
            <span className="logo-burger">BURGER</span>
            <span className="logo-king">KING</span>
          </div>
        </div>

        {/* ---- Navigation Links ---- */}
        {/* href="#menu" ka matlab = page pe #menu id wale section pe jaao */}
        <ul className="navbar-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#offers">Offers</a></li>
          <li><a href="#about">About</a></li>
        </ul>

      </div>
    </nav>
  );
}
