import heroOpeningImg from '../assets/images/hero-opening.png';
import studioImg from '../assets/images/studio-image.png';
import trickedArtImg from '../assets/images/tricked-art.png';

export const siteContent = {
  brand: {
    name: 'EFFORTLESS PRODUCTIONS',
    shortLabel: 'Effortless Productions',
    heroTagline: 'Creating worlds beyond the ordinary.',
  },
  navigation: [
    { label: 'Studio', href: '#studio' },
    { label: 'TRICKED!', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    image: {
      src: heroOpeningImg,
      width: 1672,
      height: 941,
      alt: 'Warm sepia landscape featuring a monumental circular stone structure framing a glowing distant horizon.',
    },
    scrollCue: 'Scroll to enter',
  },
  studio: {
    id: 'studio',
    eyebrow: '01 / The Studio',
    heading: 'Curiosity is our starting point. The extraordinary is where we go.',
    description:
      'Effortless Productions is an independent creative studio exploring games, storytelling, visual experiences and interactive media. We follow ideas beyond familiar boundaries, shaping them into worlds you can feel, play and get lost in.',
    philosophy:
      'We don’t simply create experiences. We create worlds worth entering.',
    image: {
      src: studioImg,
      width: 1122,
      height: 1402,
      alt: 'Close-up sculptural form with a sharply lit bronze-gold surface rising from near-black darkness.',
    },
  },
  work: {
    id: 'work',
    eyebrow: '02 / Selected Work',
    project: {
      title: 'TRICKED!',
      status: 'Active Project',
      discipline: 'Interactive Game',
      summary:
        'An original game project currently in active development at Effortless Productions.',
      image: {
        src: trickedArtImg,
        width: 1672,
        height: 941,
        alt: 'Surreal bronze-toned floating stone pathway and staircase ascending toward a glowing arched doorway with a lone figure.',
      },
    },
  },
  contact: {
    id: 'contact',
    eyebrow: '03 / Contact',
    heading: 'Correspondence & inquiries.',
    note: 'Connect with Effortless Productions regarding our creative work and upcoming interactive worlds.',
    // Configurable official details — leave null / [] until provided.
    email: null,
    socials: [],
    unconfiguredLabel: 'Official contact details are configurable and awaiting studio confirmation.',
  },
  footer: {
    note: 'Independent Creative Studio',
    backToTopLabel: 'Return to top',
  },
};
