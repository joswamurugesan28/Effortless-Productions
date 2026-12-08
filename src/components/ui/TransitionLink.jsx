import { Link } from 'react-router-dom';
import { useRouteTransition } from '../../animations/transitionAnimations';

export function TransitionLink({ to, onClick, children, ...props }) {
  const { navigateWithTransition } = useRouteTransition();

  const handleClick = (event) => {
    if (onClick) onClick(event);
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    if (navigateWithTransition && typeof to === 'string') {
      event.preventDefault();
      navigateWithTransition(to);
    }
  };

  return (
    <Link to={to} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
