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
    location: 'Salem, Tamil Nadu, India',
    organization: 'Independent Game Development Studio',
    heroTagline: 'Creating worlds beyond the ordinary.',
    corePhilosophy:
      'Experimental gameplay. Cinematic storytelling. Unconventional experiences.',
  },
  navigation: [
    { label: 'HOME', to: '/', sectionId: 'top', route: '/' },
    { label: 'STUDIO', to: '/#studio', sectionId: 'studio', route: '/studio' },
    { label: 'GAMES', to: '/#games', sectionId: 'games', route: '/games' },
    { label: 'CONTACT', to: '/#contact', sectionId: 'contact', route: '/contact' },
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
    eyebrow: '01 / Studio Introduction',
    heading: 'Curiosity is our starting point. The extraordinary is where we go.',
    description:
      'Effortless Productions is an independent creative studio exploring games, storytelling, visual experiences and interactive media. We follow ideas beyond familiar boundaries, shaping them into worlds you can feel, play and get lost in.',
    originNote:
      'Rooted in Salem, Tamil Nadu, India — an independent studio building toward distinctive, story-driven gaming experiences.',
    image: {
      src: studioImg,
      width: 1122,
      height: 1402,
      alt: 'Close-up sculptural form with a sharply lit bronze-gold surface rising from near-black darkness.',
    },
  },
  philosophy: {
    id: 'philosophy',
    eyebrow: '02 / Creative Philosophy',
    // Configurable studio direction — update here as the studio language evolves.
    statement:
      'We explore the intersection of experimental gameplay, cinematic presentation and narrative-driven experiences.',
    subStatement:
      'We don’t simply create experiences. We create worlds worth entering.',
    pillars: [
      'Experimental Gameplay',
      'Cinematic Storytelling',
      'Unconventional Experiences',
    ],
  },
  disciplines: {
    id: 'disciplines',
    eyebrow: '03 / Creative Disciplines',
    heading: 'Four pillars of exploration.',
    items: [
      {
        index: '01',
        title: 'Game Development',
        axis: 'Playable Systems & Worlds',
        treatment: 'monument',
      },
      {
        index: '02',
        title: 'Interactive Experiences',
        axis: 'Responsive Environments',
        treatment: 'offset',
      },
      {
        index: '03',
        title: 'Visual Storytelling',
        axis: 'Atmosphere & Narrative Form',
        treatment: 'framed',
      },
      {
        index: '04',
        title: 'Experimental Media',
        axis: 'Uncharted Creative Territory',
        treatment: 'horizon',
      },
    ],
  },
  projectsSection: {
    id: 'games',
    eyebrow: '04 / Current Project',
    exploreLabel: 'Explore Project',
  },
  archiveCategories: [
    'All Announced',
    'Current Projects',
    'In Development',
    'Released',
  ],
  // Future projects can be added here; only announced projects appear publicly.
  projects: [
    {
      slug: 'tricked',
      title: 'TRICKED!',
      label: 'CURRENT PROJECT',
      statusCategory: 'Current Projects',
      statusTags: ['Current Projects', 'Announced Projects', 'In Development'],
      announced: true,
      isCurrent: true,
      shortDescription:
        'An original game currently in development at Effortless Productions.',
      overview:
        'TRICKED! is the current active project in development at Effortless Productions, shaped around atmospheric exploration and experimental game design.',
      genre: null,
      storyAndWorld: null,
      gameplay: null,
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
          caption: 'Key visual atmosphere — TRICKED!',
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
  // Announcements architecture ready for future studio dispatches without inventing posts.
  announcements: {
    eyebrow: 'Studio Dispatches',
    heading: 'Announcements',
    emptyNote:
      'Official development dispatches and project announcements will be archived here once published.',
    items: [],
  },
  team: {
    id: 'team',
    eyebrow: '05 / Founding Team',
    heading: 'The founders behind the worlds.',
    intro:
      'Effortless Productions is led by two founders building an independent studio from Salem, Tamil Nadu toward distinctive, story-driven games.',
    // Populate additional members using the same schema; portraits keep natural aspect ratios.
    members: [
      {
        id: 'joswa-m',
        index: '01',
        name: 'Joswa M',
        position: 'FOUNDER',
        role: 'GAME DEVELOPER & DESIGNER',
        skills: ['Programming', 'Design'],
        experience: 'Beginner',
        bio: 'Joswa is the Founder of Effortless Productions, contributing to the studio’s creative direction and game development. Driven by programming, design and interactive experiences, he focuses on exploring unconventional ideas and transforming them into playable worlds.',
        image: {
          src: joswaPortrait,
          width: 912,
          height: 1153,
          alt: 'Monochrome studio portrait of Joswa M, Founder of Effortless Productions.',
          objectPosition: '50% 18%',
        },
      },
      {
        id: 'abdul-bausick-ali',
        index: '02',
        name: 'Abdul Bausick Ali',
        position: 'CO-FOUNDER',
        role: 'CEO & TECHNICAL DIRECTOR',
        skills: ['Programming', 'Design'],
        experience: 'Beginner',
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
      heading: 'Building with room to grow.',
      description:
        'Effortless Productions is an independent studio open to meeting people who care deeply about experimental gameplay, visual craft, and interactive storytelling. While we have no listed vacancies yet, we welcome thoughtful introductions.',
      ctaLabel: 'Start a conversation',
    },
  },
  contact: {
    id: 'contact',
    eyebrow: '06 / Contact',
    heading: 'Correspondence & enquiries.',
    note: 'Reach out to Effortless Productions regarding general enquiries, creative collaborations, or future team introductions.',
    // Configurable official details — leave null until verified addresses/URLs are provided.
    generalEmail: null,
    collaborationEmail: null,
    socials: [
      { id: 'itch', label: 'itch.io', url: null },
      { id: 'instagram', label: 'Instagram', url: null },
      { id: 'youtube', label: 'YouTube', url: null },
    ],
    unconfiguredNotice:
      'Direct studio email addresses and official social URLs are configurable in siteContent.js and will activate as soon as confirmed details are added.',
  },
  footer: {
    studioDescriptor: 'Independent Game Development Studio · Salem, India',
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
