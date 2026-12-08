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
        // Generic editorial rise reveals
        gsap.utils.toArray('[data-reveal="up"]', scopeEl).forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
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

        // Masked clip-path reveals for display headings
        gsap.utils.toArray('[data-reveal="clip"]', scopeEl).forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 18, clipPath: 'inset(0 0 18% 0)' },
            {
              opacity: 1,
              y: 0,
              clipPath: 'inset(0 0 0% 0)',
              duration: 1.05,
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

        // Kinetic split-text word/char reveals
        gsap.utils.toArray('[data-reveal="kinetic"]', scopeEl).forEach((el) => {
          const words = el.querySelectorAll('.kinetic-word');
          if (words.length === 0) return;

          gsap.fromTo(
            words,
            { yPercent: 112, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.032,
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

        // Editorial image mask reveals
        gsap.utils.toArray('[data-reveal="image"]', scopeEl).forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, clipPath: 'inset(10% 0% 10% 0%)' },
            {
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.15,
              ease: 'power3.out',
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });

        // Subtle image parallax & scale settle inside frames
        gsap.utils.toArray('[data-parallax-media]', scopeEl).forEach((el) => {
          const img = el.querySelector('img');
          if (!img) return;

          gsap.fromTo(
            img,
            { scale: 1.07, yPercent: -3.5 },
            {
              scale: 1,
              yPercent: 3.5,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });

        // Controlled stage expansion (TRICKED! artwork)
        gsap.utils.toArray('[data-project-expand]', scopeEl).forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 0.945 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                end: 'center 58%',
                scrub: true,
              },
            }
          );
        });

        // Staggered choreography inside Founding Team member columns
        gsap.utils.toArray('[data-team-stagger]', scopeEl).forEach((group) => {
          const children = group.children;
          if (!children || children.length === 0) return;

          gsap.fromTo(
            children,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.78,
              stagger: 0.09,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: group,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });

        // Hairline dividers
        gsap.utils.toArray('[data-reveal="rule"]', scopeEl).forEach((el) => {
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

        // Philosophy section scroll-controlled watermark & monumental text motion
        scopeEl.querySelectorAll('.philosophy').forEach((philosophySection) => {
          const watermark = philosophySection.querySelector(
            '.philosophy__watermark'
          );
          const statement = philosophySection.querySelector(
            '.philosophy__statement'
          );

          if (watermark) {
            gsap.fromTo(
              watermark,
              { y: -42, rotation: -4 },
              {
                y: 42,
                rotation: 4,
                ease: 'none',
                scrollTrigger: {
                  trigger: philosophySection,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            );
          }

          if (statement) {
            gsap.fromTo(
              statement,
              { scale: 0.985, x: -8 },
              {
                scale: 1.015,
                x: 8,
                ease: 'none',
                scrollTrigger: {
                  trigger: philosophySection,
                  start: 'top 85%',
                  end: 'bottom 15%',
                  scrub: true,
                },
              }
            );
          }
        });

        ScrollTrigger.sort();
      }, scopeRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [scopeRef, triggerKey]);
}
