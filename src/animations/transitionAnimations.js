import { useLayoutEffect } from 'react';
import gsap from 'gsap';

export function usePageTransition(pageRef, dependencyKey) {
  useLayoutEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          pageEl,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }, pageRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [pageRef, dependencyKey]);
}
