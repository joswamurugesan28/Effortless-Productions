import { useRef } from 'react';
import { CurrentProjectSection } from '../components/sections/CurrentProjectSection';
import { usePageTransition } from '../animations/transitionAnimations';

export function Games() {
  const pageRef = useRef(null);
  usePageTransition(pageRef, 'games');

  return (
    <div ref={pageRef} style={{ paddingTop: 'var(--nav-height)' }}>
      <CurrentProjectSection asPage />
    </div>
  );
}
