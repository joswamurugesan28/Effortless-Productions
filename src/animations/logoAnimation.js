import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useLogoAnimation(imgRef, { enabled = false, triggerOnScroll = true } = {}) {
  useLayoutEffect(() => {
    const imgEl = imgRef.current;
    if (!imgEl || !enabled) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          imgEl,
          { opacity: 0, scale: 0.94 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: triggerOnScroll
              ? {
                  trigger: imgEl,
                  start: 'top 90%',
                  once: true,
                }
              : undefined,
          }
        );
      }, imgRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [imgRef, enabled, triggerOnScroll]);
}
