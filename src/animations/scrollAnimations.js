import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations(scopeRef, triggerKey) {
  useLayoutEffect(() => {
    const scopeEl = scopeRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const upEls = gsap.utils.toArray('[data-reveal="up"]', scopeEl);
        const imageEls = gsap.utils.toArray('[data-reveal="image"]', scopeEl);
        const ruleEls = gsap.utils.toArray('[data-reveal="rule"]', scopeEl);

        upEls.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 87%',
                once: true,
              },
            }
          );
        });

        imageEls.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, scale: 0.985 },
            {
              opacity: 1,
              scale: 1,
              duration: 1.05,
              ease: 'power2.out',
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
              duration: 0.9,
              ease: 'power2.inOut',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });
      }, scopeRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [scopeRef, triggerKey]);
}
