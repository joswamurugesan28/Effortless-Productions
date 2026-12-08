import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function computeWordmarkMetrics(titleEl, navContainerEl) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = titleEl.offsetWidth || 1;
  const height = titleEl.offsetHeight || 1;

  const computedTitleStyle = window.getComputedStyle(
    titleEl.firstElementChild || titleEl
  );
  const currentFontPx = parseFloat(computedTitleStyle.fontSize) || 48;

  const headerHeight = vw < 768 ? 64 : 76;
  const targetFontPx = vw < 768 ? 11.2 : vw < 1024 ? 13 : 17;
  const navScale = Math.min(1, targetFontPx / currentFontPx);

  let navLeft = 20;
  let logoOffset = 0;

  if (navContainerEl) {
    const containerRect = navContainerEl.getBoundingClientRect();
    const containerPaddingLeft =
      parseFloat(window.getComputedStyle(navContainerEl).paddingLeft) || 0;
    navLeft = containerRect.left + containerPaddingLeft;

    const headerLogo = navContainerEl.querySelector('.site-header__logo');
    if (headerLogo && headerLogo.offsetWidth > 0) {
      logoOffset = headerLogo.offsetWidth + (vw < 768 ? 8 : 12);
    }
  }

  const heroX = Math.max(12, Math.round((vw - width) / 2));
  const heroY = Math.round(vh * 0.47 - height * 0.5);
  const navX = Math.round(navLeft + logoOffset);
  const navY = Math.round((headerHeight - height * navScale) / 2);

  return {
    heroX,
    heroY,
    navX,
    navY,
    navScale,
  };
}

export function useHeroAnimation({
  rootRef,
  heroRef,
  titleRef,
  navContainerRef,
  headerBackdropRef,
  navToggleRef,
  isHome,
  hasPlayedIntroRef,
  skipIntroOnEntry,
}) {
  useLayoutEffect(() => {
    const rootEl = rootRef.current;
    const titleEl = titleRef.current;
    const navContainerEl = navContainerRef.current;
    const backdropEl = headerBackdropRef.current;
    const toggleEl = navToggleRef.current;

    if (!rootEl || !titleEl) return undefined;

    const navItems = rootEl.querySelectorAll('.site-nav__item');
    const headerLogoEl = navContainerEl?.querySelector('.site-header__logo');

    // Non-home routes: dock logo + wordmark immediately in top-left and reveal navigation
    if (!isHome) {
      const ctx = gsap.context(() => {
        const chars = titleEl.querySelectorAll('.brand-wordmark__char');
        gsap.set(chars, { opacity: 1, y: 0 });
        gsap.set(navItems, { opacity: 1, y: 0, pointerEvents: 'auto' });
        if (headerLogoEl) {
          gsap.set(headerLogoEl, { opacity: 1, x: 0, pointerEvents: 'auto' });
        }
        if (toggleEl) gsap.set(toggleEl, { opacity: 1, pointerEvents: 'auto' });
        if (backdropEl) gsap.set(backdropEl, { opacity: 1 });

        const syncDockedWordmark = () => {
          const m = computeWordmarkMetrics(titleEl, navContainerEl);
          gsap.set(titleEl, {
            x: m.navX,
            y: m.navY,
            scale: m.navScale,
          });
        };

        syncDockedWordmark();
        window.addEventListener('resize', syncDockedWordmark);

        let disposed = false;
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => {
            if (!disposed) syncDockedWordmark();
          });
        }

        return () => {
          disposed = true;
          window.removeEventListener('resize', syncDockedWordmark);
        };
      }, rootRef);

      return () => ctx.revert();
    }

    // Home route: preserve approved intro choreography & ScrollTrigger wordmark transformation
    const heroEl = heroRef.current;
    if (!heroEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: reduce)', () => {
      const veilEl = heroEl.querySelector('.hero__veil');
      const openingMarkEl = heroEl.querySelector('.hero__opening-mark');
      const chars = titleEl.querySelectorAll('.brand-wordmark__char');

      if (veilEl) gsap.set(veilEl, { autoAlpha: 0 });
      if (openingMarkEl) gsap.set(openingMarkEl, { autoAlpha: 0 });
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
        if (headerLogoEl) {
          gsap.set(headerLogoEl, {
            opacity: pastHero ? 1 : 0,
            pointerEvents: pastHero ? 'auto' : 'none',
          });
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
          if (headerLogoEl) {
            gsap.set(headerLogoEl, {
              opacity: docked ? 1 : 0,
              pointerEvents: docked ? 'auto' : 'none',
            });
          }
        },
        invalidateOnRefresh: true,
      });
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const veilEl = heroEl.querySelector('.hero__veil');
        const openingMarkEl = heroEl.querySelector('.hero__opening-mark');
        const imgEl = heroEl.querySelector('.hero__img');
        const contentEl = heroEl.querySelector('.hero__content');
        const taglineEl = heroEl.querySelector('.hero__tagline');
        const scrollEl = heroEl.querySelector('.hero__scroll');
        const chars = titleEl.querySelectorAll('.brand-wordmark__char');

        const startedScrolled =
          window.scrollY > 40 || skipIntroOnEntry || hasPlayedIntroRef.current;

        let introTl = null;

        if (startedScrolled) {
          if (veilEl) gsap.set(veilEl, { autoAlpha: 0 });
          if (openingMarkEl) gsap.set(openingMarkEl, { autoAlpha: 0 });
          gsap.set(chars, { opacity: 1, y: 0 });
          if (imgEl) gsap.set(imgEl, { scale: 1, opacity: 1 });
          if (taglineEl) gsap.set(taglineEl, { opacity: 1, y: 0 });
          if (scrollEl) gsap.set(scrollEl, { opacity: 1, y: 0 });
          hasPlayedIntroRef.current = true;
        } else {
          if (veilEl) gsap.set(veilEl, { autoAlpha: 1 });
          if (openingMarkEl) gsap.set(openingMarkEl, { autoAlpha: 0, scale: 0.94 });
          gsap.set(chars, { opacity: 0, y: 14 });
          if (imgEl) gsap.set(imgEl, { scale: 1.05, opacity: 0.72 });
          if (taglineEl) gsap.set(taglineEl, { opacity: 0, y: 12 });
          if (scrollEl) gsap.set(scrollEl, { opacity: 0, y: 10 });

          introTl = gsap.timeline({
            defaults: { ease: 'power3.out' },
            onComplete: () => {
              hasPlayedIntroRef.current = true;
            },
          });

          if (openingMarkEl) {
            introTl.to(
              openingMarkEl,
              {
                autoAlpha: 0.85,
                scale: 1,
                duration: 0.55,
                ease: 'power2.out',
              },
              0
            );
          }

          introTl
            .to(
              chars,
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.025,
                clearProps: 'transform',
              },
              0.08
            )
            .to(
              [veilEl, openingMarkEl].filter(Boolean),
              {
                autoAlpha: 0,
                duration: 0.9,
                ease: 'power2.inOut',
              },
              '-=0.12'
            )
            .to(
              imgEl,
              {
                scale: 1,
                opacity: 1,
                duration: 1.3,
                ease: 'power2.out',
              },
              '<'
            )
            .to(
              [taglineEl, scrollEl],
              {
                opacity: 1,
                y: 0,
                duration: 0.72,
                stagger: 0.12,
                clearProps: 'transform',
              },
              '-=0.6'
            );
        }

        const initialMetrics = computeWordmarkMetrics(titleEl, navContainerEl);
        gsap.set(titleEl, {
          x: initialMetrics.heroX,
          y: initialMetrics.heroY,
          scale: 1,
        });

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
              if (self.progress > 0.02 && introTl && introTl.progress() < 1) {
                introTl.progress(1);
                hasPlayedIntroRef.current = true;
              }

              const interactive = self.progress > 0.35;
              const pointerValue = interactive ? 'auto' : 'none';
              navItems.forEach((item) => {
                item.style.pointerEvents = pointerValue;
              });
              if (headerLogoEl) {
                headerLogoEl.style.pointerEvents = pointerValue;
              }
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
            imgEl,
            {
              yPercent: 10,
              ease: 'none',
              duration: 1,
            },
            0
          );

        if (contentEl) {
          scrollTl.fromTo(
            contentEl,
            { opacity: 1, y: 0 },
            {
              opacity: 0,
              y: -20,
              ease: 'none',
              duration: 0.38,
            },
            0
          );
        }

        if (backdropEl) {
          scrollTl.fromTo(
            backdropEl,
            { opacity: 0 },
            { opacity: 1, ease: 'none', duration: 0.4 },
            0.45
          );
        }

        if (headerLogoEl) {
          scrollTl.fromTo(
            headerLogoEl,
            { opacity: 0, x: -6 },
            { opacity: 1, x: 0, ease: 'none', duration: 0.4 },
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
        };
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [
    rootRef,
    heroRef,
    titleRef,
    navContainerRef,
    headerBackdropRef,
    navToggleRef,
    isHome,
    hasPlayedIntroRef,
    skipIntroOnEntry,
  ]);
}
