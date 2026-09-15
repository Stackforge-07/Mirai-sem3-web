// App.jsx - Ye MAIN component hai, saare parts yahan jud-te hain
// (This is the MAIN component, all parts come together here)

import "./App.css";                          // CSS styles load kiye
import Navbar from "./components/Navbar";    // Navbar (top menu bar) import kiya
import Hero from "./components/Hero";        // Hero (bada welcome section) import kiya
import Menu from "./components/Menu";        // Menu (khane ki list) import kiya
import Offers from "./components/Offers";    // Offers (deals section) import kiya
import Footer from "./components/Footer";    // Footer (bottom section) import kiya

// App function - ye ek component hai jo sab kuch dikhata hai
export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Menu />
      <Offers />
      <Footer />
    </div>
  );
}

