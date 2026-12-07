import { useRef } from 'react';
import { ContactSection } from '../components/sections/ContactSection';
import { usePageTransition } from '../animations/transitionAnimations';

export function Contact() {
  const pageRef = useRef(null);
  usePageTransition(pageRef, 'contact');

  return (
    <div ref={pageRef} style={{ paddingTop: 'var(--nav-height)' }}>
      <ContactSection asPage />
    </div>
  );
}
