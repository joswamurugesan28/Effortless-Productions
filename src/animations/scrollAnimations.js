import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations(scopeRef, triggerKey) {
  useLayoutEffect(() => {
    const scopeEl = scopeRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();

    // Desktop-only horizontal scroll-driven sequence for Creative Disciplines
    // Registered with refreshPriority: 1 so downstream ScrollTriggers receive pinSpacing offsets.
    mm.add(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      () => {
        const ctx = gsap.context(() => {
          const section = scopeEl.querySelector('.disciplines');
          if (!section) return;

          const pinWrap = section.querySelector('.disciplines__pin');
          const track = section.querySelector('.disciplines__track');
          const progressBar = section.querySelector(
            '.disciplines__progress-bar'
          );
          if (!pinWrap || !track) return;

          const getScrollDistance = () =>
            Math.max(0, track.scrollWidth - pinWrap.clientWidth);

          if (getScrollDistance() <= 0) return;

          const tween = gsap.to(track, {
            x: () => -getScrollDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: pinWrap,
              pin: true,
              pinSpacing: true,
              scrub: 0.55,
              start: 'top top+=76',
              end: () => `+=${getScrollDistance()}`,
              anticipatePin: 1,
              refreshPriority: 1,
              invalidateOnRefresh: true,
            },
          });

          if (progressBar) {
            gsap.fromTo(
              progressBar,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: pinWrap,
                  start: 'top top+=76',
                  end: () => `+=${getScrollDistance()}`,
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              }
            );
          }

          gsap.utils.toArray('.discipline-plate', track).forEach((plate, idx) => {
            if (idx === 0) return;
            gsap.fromTo(
              plate,
              { opacity: 0.45 },
              {
                opacity: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: plate,
                  containerAnimation: tween,
                  start: 'left 90%',
                  end: 'left 55%',
                  scrub: true,
                },
              }
            );
          });
        }, scopeRef);

        return () => ctx.revert();
      }
    );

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
        const philosophySection = scopeEl.querySelector('.philosophy');
        if (philosophySection) {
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
        }

        ScrollTrigger.sort();
      }, scopeRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [scopeRef, triggerKey]);
}
