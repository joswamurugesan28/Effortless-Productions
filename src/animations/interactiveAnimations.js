import { useEffect } from 'react';
import gsap from 'gsap';

export function useMagneticElements(scopeRef, dependencyKey) {
  useEffect(() => {
    const scopeEl = scopeRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      () => {
        const cleanups = [];
        const targets = scopeEl.querySelectorAll('[data-magnetic]');

        targets.forEach((el) => {
          const xTo = gsap.quickTo(el, 'x', {
            duration: 0.45,
            ease: 'power3.out',
          });
          const yTo = gsap.quickTo(el, 'y', {
            duration: 0.45,
            ease: 'power3.out',
          });

          const onMove = (event) => {
            const rect = el.getBoundingClientRect();
            const relX = (event.clientX - rect.left) / rect.width - 0.5;
            const relY = (event.clientY - rect.top) / rect.height - 0.5;
            xTo(relX * 10);
            yTo(relY * 8);
          };

          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          el.addEventListener('mousemove', onMove);
          el.addEventListener('mouseleave', onLeave);

          cleanups.push(() => {
            el.removeEventListener('mousemove', onMove);
            el.removeEventListener('mouseleave', onLeave);
            gsap.set(el, { clearProps: 'x,y' });
          });
        });

        return () => {
          cleanups.forEach((fn) => fn());
        };
      }
    );

    return () => mm.revert();
  }, [scopeRef, dependencyKey]);
}
