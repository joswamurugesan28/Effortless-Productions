import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useLogoAnimation(svgRef, { enabled = false, triggerOnScroll = true } = {}) {
  useLayoutEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl || !enabled) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const paths = svgEl.querySelectorAll('[data-emblem-path]');
        const dot = svgEl.querySelector('[data-emblem-seed]');

        paths.forEach((path) => {
          if (typeof path.getTotalLength === 'function') {
            const length = path.getTotalLength();
            gsap.set(path, {
              strokeDasharray: length,
              strokeDashoffset: length,
            });
          }
        });

        if (dot) {
          gsap.set(dot, { opacity: 0, scale: 0.4, transformOrigin: 'center center' });
        }

        const tl = gsap.timeline({
          scrollTrigger: triggerOnScroll
            ? {
                trigger: svgEl,
                start: 'top 90%',
                once: true,
              }
            : undefined,
        });

        tl.to(paths, {
          strokeDashoffset: 0,
          duration: 1.15,
          stagger: 0.16,
          ease: 'power2.inOut',
        });

        if (dot) {
          tl.to(
            dot,
            {
              opacity: 1,
              scale: 1,
              duration: 0.55,
              ease: 'power2.out',
            },
            '-=0.45'
          );
        }
      }, svgRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [svgRef, enabled, triggerOnScroll]);
}
