import PropTypes from 'prop-types';
import { cn } from '../../lib/utils';

export default function Section({ 
  children, 
  className = '', 
  id,
  bg = 'white'
}) {
  const bgColors = {
    white: 'bg-white',
    light: 'bg-neutral-50',
    dark: 'bg-neutral-900 text-white',
    primary: 'bg-primary-600 text-white'
  };

  return (
    <section 
      id={id} 
      className={cn(
        'py-16 lg:py-24',
        bgColors[bg],
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

Section.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  id: PropTypes.string,
  bg: PropTypes.oneOf(['white', 'light', 'dark', 'primary']),
};