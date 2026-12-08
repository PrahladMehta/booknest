import { Link } from 'react-router-dom';
import Icon from './Icon';

export default function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label}>
              {item.to && !isLast ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
              {!isLast && <Icon name="chevronRight" size={14} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
