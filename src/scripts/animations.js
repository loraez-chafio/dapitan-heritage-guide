import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function initAnimations() {
  const mm = gsap.matchMedia();

  // Only animate when the visitor has NOT asked for reduced motion.
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 1. Home intro timeline (only runs if the hero exists)
    if (document.querySelector('.hero-title')) {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (document.querySelector('.hero-bg')) {
        intro.from('.hero-bg', { scale: 1.12, duration: 1.8, ease: 'power2.out' }, 0);
      }

      intro
        .from('.hero-title', { y: 40, opacity: 0, duration: 0.8 }, 0.1)
        .from('.hero-tagline', { y: 24, opacity: 0, duration: 0.6 }, 0.4)
        .from('.hero-cta', { y: 20, opacity: 0, duration: 0.5 }, 0.6);
    }

    // 2. Inner-page header reveal (only runs if a page header exists)
    if (document.querySelector('.page-header')) {
      gsap.from('.page-header h1, .page-header p', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out',
      });
    }

    // 3. Parallax for any banner image marked with data-parallax
    gsap.utils.toArray('[data-parallax]').forEach((img) => {
      gsap.to(img, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: img.parentElement,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    // 4. Scroll reveal for every .reveal element
    gsap.utils.toArray('.reveal').forEach((el) => {
      gsap.from(el, {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      });
    });

    // 5. Scroll progress bar (scrubbed to scroll position)
    const bar = document.querySelector('#scroll-progress');
    if (bar) {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );
    }
  });
}

initAnimations();