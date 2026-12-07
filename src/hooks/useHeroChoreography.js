import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function computeWordmarkMetrics(titleEl, navContainerEl) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = titleEl.offsetWidth || 1;
  const height = titleEl.offsetHeight || 1;

  const computedTitleStyle = window.getComputedStyle(titleEl.firstElementChild || titleEl);
  const currentFontPx = parseFloat(computedTitleStyle.fontSize) || 48;

  const headerHeight = vw < 768 ? 64 : 76;
  const targetFontPx = vw < 768 ? 13.5 : 17.5;
  const navScale = Math.min(1, targetFontPx / currentFontPx);

  let navLeft = 20;
  if (navContainerEl) {
    const containerRect = navContainerEl.getBoundingClientRect();
    const containerPaddingLeft = parseFloat(
      window.getComputedStyle(navContainerEl).paddingLeft
    ) || 0;
    navLeft = containerRect.left + containerPaddingLeft;
  }

  const heroX = Math.max(16, (vw - width) / 2);
  const heroY = Math.round(vh * 0.47 - height * 0.5);
  const navX = navLeft;
  const navY = Math.round((headerHeight - height * navScale) / 2);

  return {
    heroX,
    heroY,
    navX,
    navY,
    navScale,
  };
}

export function useHeroChoreography({
  rootRef,
  heroRef,
  titleRef,
  navContainerRef,
  headerBackdropRef,
  navToggleRef,
}) {
  useLayoutEffect(() => {
    const rootEl = rootRef.current;
    const heroEl = heroRef.current;
    const titleEl = titleRef.current;
    const navContainerEl = navContainerRef.current;
    const backdropEl = headerBackdropRef.current;
    const toggleEl = navToggleRef.current;

    if (!rootEl || !heroEl || !titleEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: reduce)', () => {
      const veilEl = heroEl.querySelector('.hero__veil');
      const chars = titleEl.querySelectorAll('.brand-wordmark__char');
      const navItems = rootEl.querySelectorAll('.site-nav__item');

      if (veilEl) gsap.set(veilEl, { autoAlpha: 0 });
      gsap.set(chars, { opacity: 1, y: 0 });
      gsap.set(navItems, { opacity: 1, y: 0, pointerEvents: 'auto' });
      if (toggleEl) gsap.set(toggleEl, { opacity: 1, pointerEvents: 'auto' });

      const syncReducedPosition = () => {
        const m = computeWordmarkMetrics(titleEl, navContainerEl);
        const pastHero = window.scrollY > heroEl.offsetHeight * 0.4;
        gsap.set(titleEl, {
          x: pastHero ? m.navX : m.heroX,
          y: pastHero ? m.navY : m.heroY,
          scale: pastHero ? m.navScale : 1,
        });
        if (backdropEl) {
          gsap.set(backdropEl, { opacity: pastHero ? 1 : 0 });
        }
      };

      syncReducedPosition();
      ScrollTrigger.create({
        trigger: heroEl,
        start: 'top top',
        end: '65% top',
        onUpdate: (self) => {
          const m = computeWordmarkMetrics(titleEl, navContainerEl);
          const docked = self.progress > 0.5;
          gsap.set(titleEl, {
            x: docked ? m.navX : m.heroX,
            y: docked ? m.navY : m.heroY,
            scale: docked ? m.navScale : 1,
          });
          if (backdropEl) {
            gsap.set(backdropEl, { opacity: docked ? 1 : 0 });
          }
        },
        invalidateOnRefresh: true,
      });
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const veilEl = heroEl.querySelector('.hero__veil');
        const imgEl = heroEl.querySelector('.hero__img');
        const taglineEl = heroEl.querySelector('.hero__tagline');
        const scrollEl = heroEl.querySelector('.hero__scroll');
        const chars = titleEl.querySelectorAll('.brand-wordmark__char');
        const navItems = rootEl.querySelectorAll('.site-nav__item');

        const startedScrolled = window.scrollY > 40;

        if (startedScrolled) {
          if (veilEl) gsap.set(veilEl, { autoAlpha: 0 });
          gsap.set(chars, { opacity: 1, y: 0 });
          if (imgEl) gsap.set(imgEl, { scale: 1, opacity: 1 });
          if (taglineEl) gsap.set(taglineEl, { opacity: 1, y: 0 });
          if (scrollEl) gsap.set(scrollEl, { opacity: 1, y: 0 });
        } else {
          if (veilEl) gsap.set(veilEl, { autoAlpha: 1 });
          gsap.set(chars, { opacity: 0, y: 14 });
          if (imgEl) gsap.set(imgEl, { scale: 1.05, opacity: 0.72 });
          if (taglineEl) gsap.set(taglineEl, { opacity: 0, y: 12 });
          if (scrollEl) gsap.set(scrollEl, { opacity: 0, y: 10 });

          const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

          introTl
            .to(chars, {
              opacity: 1,
              y: 0,
              duration: 0.52,
              stagger: 0.026,
            })
            .to(
              veilEl,
              {
                autoAlpha: 0,
                duration: 0.95,
                ease: 'power2.inOut',
              },
              '-=0.12'
            )
            .to(
              imgEl,
              {
                scale: 1,
                opacity: 1,
                duration: 1.35,
                ease: 'power2.out',
              },
              '<'
            )
            .to(
              [taglineEl, scrollEl],
              {
                opacity: 1,
                y: 0,
                duration: 0.75,
                stagger: 0.12,
              },
              '-=0.65'
            );
        }

        // Keep initial wordmark aligned before ScrollTrigger runs and on refresh
        const setStartMetrics = () => {
          const m = computeWordmarkMetrics(titleEl, navContainerEl);
          gsap.set(titleEl, {
            x: m.heroX,
            y: m.heroY,
            scale: 1,
          });
        };

        setStartMetrics();
        ScrollTrigger.addEventListener('refreshInit', setStartMetrics);

        let disposed = false;
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => {
            if (!disposed) {
              ScrollTrigger.refresh();
            }
          });
        }

        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            end: '68% top',
            scrub: 0.35,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const interactive = self.progress > 0.35;
              const pointerValue = interactive ? 'auto' : 'none';
              navItems.forEach((item) => {
                item.style.pointerEvents = pointerValue;
              });
              if (toggleEl) {
                toggleEl.style.pointerEvents = pointerValue;
              }
            },
          },
        });

        scrollTl
          .fromTo(
            titleEl,
            {
              x: () => computeWordmarkMetrics(titleEl, navContainerEl).heroX,
              y: () => computeWordmarkMetrics(titleEl, navContainerEl).heroY,
              scale: 1,
            },
            {
              x: () => computeWordmarkMetrics(titleEl, navContainerEl).navX,
              y: () => computeWordmarkMetrics(titleEl, navContainerEl).navY,
              scale: () => computeWordmarkMetrics(titleEl, navContainerEl).navScale,
              ease: 'none',
              duration: 1,
            },
            0
          )
          .to(
            [taglineEl, scrollEl],
            {
              opacity: 0,
              y: -18,
              ease: 'none',
              duration: 0.38,
            },
            0
          )
          .to(
            imgEl,
            {
              yPercent: 10,
              ease: 'none',
              duration: 1,
            },
            0
          );

        if (backdropEl) {
          scrollTl.fromTo(
            backdropEl,
            { opacity: 0 },
            { opacity: 1, ease: 'none', duration: 0.4 },
            0.45
          );
        }

        if (navItems.length > 0) {
          scrollTl.fromTo(
            navItems,
            { opacity: 0, y: -6 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.08,
              ease: 'none',
              duration: 0.4,
            },
            0.45
          );
        }

        if (toggleEl) {
          scrollTl.fromTo(
            toggleEl,
            { opacity: 0 },
            { opacity: 1, ease: 'none', duration: 0.35 },
            0.5
          );
        }

        return () => {
          disposed = true;
          ScrollTrigger.removeEventListener('refreshInit', setStartMetrics);
        };
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [rootRef, heroRef, titleRef, navContainerRef, headerBackdropRef, navToggleRef]);
}
