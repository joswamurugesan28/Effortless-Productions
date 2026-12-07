import { useRef } from 'react';
import { SelectedWorkSection } from '../components/sections/SelectedWorkSection';
import { usePageTransition } from '../animations/transitionAnimations';

export function Games() {
  const pageRef = useRef(null);
  usePageTransition(pageRef, 'games');

  return (
    <div ref={pageRef} style={{ paddingTop: 'var(--nav-height)' }}>
      <SelectedWorkSection asPage />
    </div>
  );
}
