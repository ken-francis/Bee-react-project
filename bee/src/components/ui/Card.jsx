import PropTypes from 'prop-types';
import LazyImage from './LazyImage';
import { cn } from '../../lib/utils';

export default function Card({ 
  image, 
  title, 
  description, 
  price, 
  badge,
  className 
}) {
  return (
    <div className={cn("group relative overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:shadow-xl", className)}>
      {badge && (
        <span className="absolute top-4 left-4 z-10 rounded-full bg-bee-500 px-3 py-1 text-xs font-semibold text-white">
          {badge}
        </span>
      )}
      
      <div className="aspect-w-4 aspect-h-3 overflow-hidden">
        <LazyImage
          src={image}
          alt={title}
          className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-neutral-900 mb-2">{title}</h3>
        {description && <p className="text-neutral-600 mb-4 line-clamp-2">{description}</p>}
        {price && <p className="text-2xl font-bold text-primary-600">{price}</p>}
      </div>
    </div>
  );
}

Card.propTypes = {
  image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  price: PropTypes.string,
  badge: PropTypes.string,
  className: PropTypes.string,
};