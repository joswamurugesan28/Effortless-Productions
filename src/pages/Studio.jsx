import { useRef } from 'react';
import { StudioSection } from '../components/sections/StudioSection';
import { DisciplinesSection } from '../components/sections/DisciplinesSection';
import { usePageTransition } from '../animations/transitionAnimations';

export function Studio() {
  const pageRef = useRef(null);
  usePageTransition(pageRef, 'studio');

  return (
    <div ref={pageRef} style={{ paddingTop: 'var(--nav-height)' }}>
      <StudioSection asPage />
      <DisciplinesSection />
    </div>
  );
}
