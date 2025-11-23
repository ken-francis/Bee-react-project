import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import PropTypes from 'prop-types';

export default function LazyImage({ src, alt, className = '', ...props }) {
  return (
    <LazyLoadImage
      src={src}
      alt={alt}
      effect="blur"
      wrapperClassName={className}
      className={className}
      placeholderSrc={`${src}?w=10&q=10`}
      {...props}
    />
  );
}

LazyImage.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  className: PropTypes.string,
};