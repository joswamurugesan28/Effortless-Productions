import heroOpeningImg from '../assets/images/hero-opening.png';
import studioImg from '../assets/images/studio-image.png';
import trickedArtImg from '../assets/images/tricked-art.png';
import joswaPortrait from '../assets/images/team/joswa-founder.jpeg';
import abdulPortrait from '../assets/images/team/Abdul-cofounder.jpeg';

export const siteContent = {
  brand: {
    name: 'EFFORTLESS PRODUCTIONS',
    shortLabel: 'Effortless Productions',
    abbreviation: 'EP',
    philosophyTag: 'Creativity Without Boundaries',
    organization: 'Independent Creative Studio',
    discipline: 'Game Development',
    heroTagline: 'Creating worlds beyond the ordinary.',
  },
  navigation: [
    { label: 'HOME', to: '/' },
    { label: 'STUDIO', to: '/studio' },
    { label: 'GAMES', to: '/games' },
    { label: 'TEAM', to: '/team' },
    { label: 'CONTACT', to: '/contact' },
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
  home: {
    studioPreview: {
      eyebrow: '01 / The Studio',
      heading: 'Curiosity is our starting point. The extraordinary is where we go.',
      summary:
        'Effortless Productions is an independent creative studio focused on game development — shaped around imagination, unconventional ideas, and interactive experiences.',
      ctaLabel: 'Explore Studio',
      ctaTo: '/studio',
    },
    philosophyPreview: {
      eyebrow: '02 / Brand Philosophy',
      title: 'Creativity Without Boundaries',
      statement:
        'We don’t simply create experiences. We create worlds worth entering.',
      pillars: ['Creation', 'Imagination', 'Boundlessness'],
      ctaLabel: 'Read Philosophy',
      ctaTo: '/studio#philosophy',
    },
    gamePreview: {
      eyebrow: '03 / Current Project',
      ctaLabel: 'Explore Project',
      archiveLabel: 'All Games',
    },
    foundersPreview: {
      eyebrow: '04 / Founding Team',
      heading: 'The minds shaping Effortless Productions.',
      ctaLabel: 'Meet the Team',
      ctaTo: '/team',
    },
    contactCta: {
      eyebrow: '05 / Contact',
      heading: 'Step into dialogue with the studio.',
      summary:
        'Open for general enquiries, creative collaborations, and conversations around interactive worlds.',
      ctaLabel: 'Contact Studio',
      ctaTo: '/contact',
    },
  },
  studio: {
    id: 'studio',
    eyebrow: '01 / Studio Introduction',
    heading: 'Curiosity is our starting point. The extraordinary is where we go.',
    description:
      'Effortless Productions is an independent creative studio exploring games, storytelling, visual experiences and interactive media. We follow ideas beyond familiar boundaries, shaping them into worlds you can feel, play and get lost in.',
    image: {
      src: studioImg,
      width: 1122,
      height: 1402,
      alt: 'Close-up sculptural form with a sharply lit bronze-gold surface rising from near-black darkness.',
    },
    philosophy: {
      id: 'philosophy',
      eyebrow: '02 / Studio Philosophy',
      title: 'Creativity Without Boundaries',
      statement:
        'We explore the intersection of experimental gameplay, cinematic presentation and narrative-driven experiences.',
      subStatement:
        'We don’t simply create experiences. We create worlds worth entering.',
    },
    exploration: {
      eyebrow: '03 / Imagination & Exploration',
      heading: 'A creative universe driven by the unknown.',
      copy: 'Every project begins as an open threshold rather than a predetermined formula. We embrace curiosity, surreal atmosphere, and unconventional ideas — treating game development as an expanding realm of visual storytelling and interactive discovery.',
      pillars: [
        'Creation',
        'Imagination',
        'Boundlessness',
        'Exploration of the unknown',
        'Unconventional ideas',
        'Interactive experiences',
      ],
    },
    direction: {
      eyebrow: '04 / Creative Direction',
      discipline: 'Game Development',
      heading: 'Focused on playable worlds.',
      copy: 'Game Development is our confirmed creative discipline. Every line of code, atmospheric frame, and narrative thread is directed toward building cohesive, story-driven interactive worlds.',
      traits: [
        'Experimental',
        'Ambitious',
        'Cinematic',
        'Imaginative',
        'Unconventional',
        'Story-driven',
      ],
    },
    vision: {
      eyebrow: '05 / Long-Term Vision',
      heading: 'Building toward an enduring creative universe.',
      copy: 'Effortless Productions is an independent studio focused on craft over noise — steadily growing a body of distinctive interactive works with its own unmistakable atmosphere and voice.',
    },
  },
  // Future projects can be added here; only publicly announced projects appear.
  projects: [
    {
      slug: 'tricked',
      title: 'TRICKED!',
      label: 'CURRENT PROJECT',
      status: 'In Development',
      announced: true,
      isCurrent: true,
      shortDescription:
        'An original game currently in development at Effortless Productions.',
      overview:
        'TRICKED! is our current active game project in development at Effortless Productions, shaped around atmospheric exploration and unconventional interactive design.',
      genre: null,
      storyAndWorld: null,
      gameplay: null,
      externalLinks: [],
      theme: {
        bg: '#0c0907',
        surface: '#1b140e',
        accent: '#d5ab74',
        text: '#eee4d4',
        muted: '#b9a991',
        border: '#5c432b',
      },
      image: {
        src: trickedArtImg,
        width: 1672,
        height: 941,
        alt: 'Surreal bronze-toned floating stone pathway and staircase ascending toward a glowing arched doorway with a lone figure.',
      },
      media: [
        {
          src: trickedArtImg,
          width: 1672,
          height: 941,
          alt: 'Surreal bronze-toned floating stone pathway and staircase ascending toward a glowing arched doorway with a lone figure.',
          caption: 'Key artwork — TRICKED!',
        },
      ],
      credits: [
        { role: 'Studio', value: 'Effortless Productions' },
        { role: 'Founder · Game Developer & Designer', value: 'Joswa M' },
        {
          role: 'Co-Founder · CEO & Technical Director',
          value: 'Abdul Bausick Ali',
        },
      ],
    },
  ],
  team: {
    id: 'team',
    eyebrow: 'Founding Team',
    heading: 'The people behind Effortless Productions.',
    intro:
      'Effortless Productions is led by its two founders, combining creative direction, game development, programming, and design.',
    members: [
      {
        id: 'joswa-m',
        index: '01',
        name: 'Joswa M',
        position: 'Founder',
        role: 'Game Developer & Designer',
        bio: 'Joswa is the Founder of Effortless Productions, contributing to the studio’s creative direction and game development. Driven by programming, design and interactive experiences, he focuses on exploring unconventional ideas and transforming them into playable worlds.',
        image: {
          src: joswaPortrait,
          width: 912,
          height: 1153,
          alt: 'Black-and-white studio portrait of Joswa M, Founder of Effortless Productions.',
          objectPosition: '50% 18%',
        },
      },
      {
        id: 'abdul-bausick-ali',
        index: '02',
        name: 'Abdul Bausick Ali',
        position: 'Co-Founder',
        role: 'CEO & Technical Director',
        bio: 'Abdul Bausick Ali is the Co-Founder and CEO of Effortless Productions, serving as its Technical Director. He contributes to the studio’s technical direction and development, with interests in programming, design and interactive experiences.',
        image: {
          src: abdulPortrait,
          width: 430,
          height: 576,
          alt: 'Portrait of Abdul Bausick Ali, Co-Founder and CEO of Effortless Productions.',
          objectPosition: '50% 12%',
        },
      },
    ],
    recruitment: {
      eyebrow: 'Future Collaborators',
      heading: 'An open threshold for fellow builders.',
      description:
        'Effortless Productions is an independent studio growing deliberately. While we do not list specific job openings right now, we welcome thoughtful introductions from developers, artists, and storytellers drawn to experimental games.',
      ctaLabel: 'Get in touch',
    },
  },
  contact: {
    id: 'contact',
    eyebrow: 'Contact',
    heading: 'Correspondence & enquiries.',
    note: 'For general studio enquiries, creative collaborations, or introductions, reach out directly by email or connect through our official platforms.',
    generalNote:
      'Questions about Effortless Productions, announced games, or studio press enquiries.',
    collaborationNote:
      'Creative partnerships, independent game collaborations, and future team introductions.',
    email: 'effortlessprd@gmail.com',
    socials: [
      {
        id: 'itch',
        label: 'Itch.io',
        handle: 'effortlessproductions.itch.io',
        url: 'https://effortlessproductions.itch.io/',
      },
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/effortlessproductions-org',
        url: 'https://github.com/effortlessproductions-org',
      },
      {
        id: 'x',
        label: 'X',
        handle: '@Effortlessprodd',
        url: 'https://x.com/Effortlessprodd',
      },
    ],
  },
  footer: {
    studioDescriptor: 'Independent Creative Studio · Game Development',
    backToTopLabel: 'Return to top',
  },
};

export function getAnnouncedProjects() {
  return siteContent.projects.filter((project) => project.announced);
}

export function getCurrentProject() {
  return (
    getAnnouncedProjects().find((project) => project.isCurrent) ||
    getAnnouncedProjects()[0] ||
    null
  );
}

export function getPublishedSocials() {
  return (siteContent.contact.socials || []).filter((social) =>
    Boolean(social.url)
  );
}
