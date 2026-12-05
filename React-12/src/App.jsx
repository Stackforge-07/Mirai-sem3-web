import { BrowserRouter, Routes, Route } from 'react-router';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Breeds from './pages/Breeds';
import BreedDetails from './pages/BreedDetails';
import NotFound from './pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/breeds" element={<Breeds />} />
          <Route path="/breeds/:breed" element={<BreedDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer>PawPedia · A little place for dog lovers. <a href="https://dog.ceo/dog-api/">Photos by Dog CEO</a></footer>
    </BrowserRouter>
  );
}

export default App;
