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
        const clipEls = gsap.utils.toArray('[data-reveal="clip"]', scopeEl);
        const imageEls = gsap.utils.toArray('[data-reveal="image"]', scopeEl);
        const ruleEls = gsap.utils.toArray('[data-reveal="rule"]', scopeEl);

        upEls.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.92,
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

        clipEls.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 18, clipPath: 'inset(0 0 18% 0)' },
            {
              opacity: 1,
              y: 0,
              clipPath: 'inset(0 0 0% 0)',
              duration: 1.08,
              ease: 'power3.out',
              clearProps: 'transform,clipPath',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });

        imageEls.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, scale: 0.98 },
            {
              opacity: 1,
              scale: 1,
              duration: 1.15,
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
      }, scopeRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [scopeRef, triggerKey]);
}
