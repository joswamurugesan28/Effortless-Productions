import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useSectionReveals(rootRef) {
  useLayoutEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const upEls = gsap.utils.toArray('[data-reveal="up"]', rootEl);
        const ruleEls = gsap.utils.toArray('[data-reveal="rule"]', rootEl);

        upEls.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });

        ruleEls.forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.95,
              ease: 'power2.inOut',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [rootRef]);
}
