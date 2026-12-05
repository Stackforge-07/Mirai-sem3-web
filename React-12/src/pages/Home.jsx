import { useEffect, useState } from 'react';
import { Link } from 'react-router';

function Home() {
  const [photo, setPhoto] = useState('');
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    async function getDog() {
      try {
        const res = await fetch('https://dog.ceo/api/breeds/image/random');
        const data = await res.json();
        if (data.status !== 'success') throw new Error();
        setPhoto(data.message);
        setMessage('');
      } catch (err) {
        setMessage('Could not load photo. Please refresh.');
      }
    }
    getDog();
  }, []);

  return (
    <div className="hero">
      <div>
        <h1>PawPedia</h1>
        <p>Explore dog breeds and their photos.</p>
        <Link className="button" to="/breeds">View breeds</Link>
      </div>
      <div className="hero-photo">
        {message && <p>{message}</p>}
        {photo && <img src={photo} alt="Random dog" />}
      </div>
    </div>
  );
}

export default Home;
