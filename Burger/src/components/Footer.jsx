// Footer.jsx - Ye component page ke sabse neeche dikhta hai
// (This is the footer at the bottom of the page)

export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-inner">

        {/* ---- Brand Logo (same as Navbar) ---- */}
        <div className="footer-brand">
          <div className="navbar-logo">
            <span className="logo-icon">👑</span>
            <div className="logo-text">
              <span className="logo-burger">BURGER</span>
              <span className="logo-king">KING</span>
            </div>
          </div>
          <p className="footer-tagline">Home of the Whopper®</p>
        </div>

        {/* ---- Footer Links (3 columns) ---- */}
        <div className="footer-links">

          {/* Column 1 - Company */}
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Franchise</a></li>
            </ul>
          </div>

          {/* Column 2 - Support */}
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Column 3 - Social Media */}
          <div className="footer-col">
            <h4>Follow Us</h4>
            <ul>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Twitter</a></li>
              <li><a href="#">Facebook</a></li>
            </ul>
          </div>

        </div>
      </div>

      {/* ---- Copyright line ---- */}
      <div className="footer-bottom">
        <p>© 2026 Burger King. All rights reserved. This is a dummy website.</p>
      </div>

    </footer>
  );
}
