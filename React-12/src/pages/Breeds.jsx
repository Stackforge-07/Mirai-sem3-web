import { useEffect, useState } from 'react';
import BreedCard from '../components/BreedCard';
import SearchBar from '../components/SearchBar';

function Breeds() {
  const [breeds, setBreeds] = useState({});
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    async function getBreeds() {
      try {
        const res = await fetch('https://dog.ceo/api/breeds/list/all');
        const data = await res.json();
        if (data.status !== 'success') throw new Error();
        setBreeds(data.message);
        setMessage('');
      } catch (err) {
        setMessage('Could not load breeds. Please refresh.');
      }
    }
    getBreeds();
  }, []);

  const result = Object.keys(breeds).filter((breed) =>
    breed.includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <h1>Dog breeds</h1>
      <SearchBar search={search} setSearch={setSearch} />
      <p>{message}</p>
      {!message && result.length === 0 && <p>No breeds found.</p>}
      <div className="breed-grid">
        {result.map((breed) => (
          <BreedCard key={breed} breed={breed} count={breeds[breed].length} />
        ))}
      </div>
    </div>
  );
}

export default Breeds;
