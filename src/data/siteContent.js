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
    { label: 'HOME', to: '/', sectionId: 'top' },
    { label: 'STUDIO', to: '/#studio', sectionId: 'studio' },
    { label: 'GAMES', to: '/#games', sectionId: 'games' },
    { label: 'CONTACT', to: '/#contact', sectionId: 'contact' },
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
    // Configurable studio philosophy — update here if the studio statement evolves.
    philosophy:
      'We don’t simply create experiences. We create worlds worth entering.',
    image: {
      src: studioImg,
      width: 1122,
      height: 1402,
      alt: 'Close-up sculptural form with a sharply lit bronze-gold surface rising from near-black darkness.',
    },
  },
  disciplines: {
    id: 'disciplines',
    eyebrow: '02 / Creative Disciplines',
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
    eyebrow: '03 / Projects',
    exploreLabel: 'Explore Project',
  },
  // Future projects can be appended here; only announced projects are displayed.
  projects: [
    {
      slug: 'tricked',
      title: 'TRICKED!',
      label: 'CURRENT PROJECT',
      announced: true,
      isCurrent: true,
      shortDescription:
        'An original game currently in development at Effortless Productions.',
      presentationNote:
        'TRICKED! is our current active project. Further world, gameplay, and release details will be shared here as official announcements are ready.',
      image: {
        src: trickedArtImg,
        width: 1672,
        height: 941,
        alt: 'Surreal bronze-toned floating stone pathway and staircase ascending toward a glowing arched doorway with a lone figure.',
      },
    },
  ],
  team: {
    id: 'team',
    eyebrow: '04 / The Team',
    heading: 'The people behind the studio.',
    // Visibility options: 'placeholder' | 'hidden'. Automatically shows members if array is non-empty.
    emptyVisibility: 'placeholder',
    placeholderTitle: 'Studio collective profiles forthcoming.',
    placeholderNote:
      'Team member introductions, roles, and portraits are configurable here and will appear once officially published.',
    // Populate with { id, name, role, bio, image: { src, alt, width, height } }
    members: [],
  },
  contact: {
    id: 'contact',
    eyebrow: '05 / Contact',
    heading: 'Correspondence & enquiries.',
    note: 'Reach out to Effortless Productions for general studio enquiries or creative collaborations.',
    // Configurable official channels — leave null / [] until verified details are provided.
    generalEmail: null,
    collaborationEmail: null,
    socials: [],
    unconfiguredNotice:
      'Official studio email addresses and social channels are configurable and will be published here once confirmed.',
  },
  footer: {
    studioDescriptor: 'Independent Game Development Studio',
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
