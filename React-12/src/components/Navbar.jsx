import { Link } from 'react-router';

function Navbar() {
  return (
    <header>
      <nav>
        <Link className="logo" to="/">🐾 PawPedia</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/breeds">Explore breeds ↗</Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
