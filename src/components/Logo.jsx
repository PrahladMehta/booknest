import { Link } from 'react-router-dom';
import Icon from './Icon';

export default function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" aria-label="BookNest home" onClick={onClick}>
      <span className="logo__mark">
        <Icon name="bookOpen" size={20} />
      </span>
      <span className="logo__text">
        Book<span>Nest</span>
      </span>
    </Link>
  );
}
