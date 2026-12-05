import { Link } from 'react-router';

function BreedCard({ breed, count }) {
  return (
    <div className="breed-card">
      <h2 className="breed-name">{breed}</h2>
      <p>Sub-breeds: {count}</p>
      <Link to={'/breeds/' + breed}>View photos</Link>
    </div>
  );
}

export default BreedCard;