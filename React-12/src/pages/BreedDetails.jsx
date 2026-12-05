import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';

function BreedDetails() {
  const { breed } = useParams();
  const [photos, setPhotos] = useState([]);
  const [subBreeds, setSubBreeds] = useState([]);
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    async function getBreed() {
      setMessage('Loading...');
      try {
        const res = await fetch('https://dog.ceo/api/breed/' + breed + '/images/random/6');
        const data = await res.json();
        const listRes = await fetch('https://dog.ceo/api/breed/' + breed + '/list');
        const list = await listRes.json();
        if (data.status !== 'success' || list.status !== 'success') throw new Error();
        setPhotos(data.message);
        setSubBreeds(list.message);
        setMessage('');
      } catch (err) {
        setMessage('Could not load this breed. Try another breed.');
      }
    }
    getBreed();
  }, [breed]);

  if (message) {
    return (
      <div className="page">
        <Link to="/breeds">Back to breeds</Link>
        <p>{message}</p>
      </div>
    );
  }

  return (
    <div className="page">
      <Link to="/breeds">Back to breeds</Link>
      <h1 className="breed-name">{breed}</h1>
      <h2>Sub-breeds</h2>
      {subBreeds.length === 0 && <p>No sub-breeds.</p>}
      <ul>
        {subBreeds.map((name) => <li key={name}>{name}</li>)}
      </ul>
      <h2>Photos</h2>
      <div className="gallery">
        {photos.map((photo, index) => (
          <img key={index} src={photo} alt={breed + ' dog'} />
        ))}
      </div>
    </div>
  );
}

export default BreedDetails;
