/**
 * ============================================================================
 * LAST PRINCIPLE — CENTRAL EDITABLE SITE CONTENT
 * ============================================================================
 * Edit this single file to replace placeholders before your hackathon review.
 *
 * Guidelines:
 * - Set `isPlaceholder: false` once you replace a placeholder string.
 * - For links and email, replace `url: null` (or `address: null`) with a real
 *   string (e.g., "https://github.com/...") to automatically activate live links.
 * - Do NOT swap portrait paths unless replacing the member photos in /public/images.
 */

export interface EditableText {
  value: string;
  isPlaceholder: boolean;
  editHint?: string;
}

export interface EditableLink {
  label: string;
  url: string | null;
  placeholderNote: string;
}

export interface TeamMember {
  id: 'reya' | 'roshan';
  index: string;
  name: string;
  initials: string;
  photoSrc: string;
  photoWidth: number;
  photoHeight: number;
  photoAlt: string;
  objectPosition: string;
  role: EditableText;
  bio: EditableText;
}

export interface PrincipleItem {
  index: string;
  title: string;
  description: string;
}

export const siteContent = {
  teamName: 'LAST PRINCIPLE',

  // --------------------------------------------------------------------------
  // INTRO SEQUENCE COPY
  // --------------------------------------------------------------------------
  intro: {
    scene1Tagline: 'TWO MINDS. ONE SIGNAL.',
    scene3Tagline: 'TWO VOICES. ONE CLEAR DIRECTION.',
    hackathonLabel: 'SCALER × WISPR HACKATHON',
  },

  // --------------------------------------------------------------------------
  // NAVIGATION LINKS
  // --------------------------------------------------------------------------
  navigation: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'team', label: 'Team', href: '#team' },
    { id: 'project', label: 'Project', href: '#project' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],

  // --------------------------------------------------------------------------
  // SECTION 2: MAIN HERO
  // --------------------------------------------------------------------------
  hero: {
    eyebrow: 'SCALER × WISPR HACKATHON · VOICE-FIRST EDITION',
    headline: 'LAST PRINCIPLE',
    supportingLine: 'A two-member team building for a world that runs on voice.',
    // EDITABLE: Replace with your concise team introduction for the hackathon.
    introSummary: {
      value:
        'We are participating in the Scaler × Wispr hackathon to explore how spoken interaction can remove everyday digital friction and make software feel genuinely conversational.',
      isPlaceholder: true,
      editHint: 'Edit hero.introSummary in src/data/siteContent.ts',
    } satisfies EditableText,
    primaryCta: {
      label: 'Explore our project',
      href: '#project',
    },
    secondaryCta: {
      label: 'Meet the team',
      href: '#team',
    },
  },

  // --------------------------------------------------------------------------
  // SECTION 3: ABOUT THE TEAM
  // --------------------------------------------------------------------------
  about: {
    sectionIndex: '01 / ABOUT',
    heading: 'Designed around how people actually speak.',
    // EDITABLE: Update paragraphs to reflect your shared perspective as a team.
    paragraphs: [
      {
        value:
          'Last Principle is Reya Hariharan and Roshan S U—two builders joining the Scaler × Wispr hackathon with a shared interest in practical, human-centered voice technology.',
        isPlaceholder: false,
      },
      {
        value:
          '[ Editable team note — add what draws you both to voice-first interaction, the language or accessibility gaps you care about, or your focus track in src/data/siteContent.ts. ]',
        isPlaceholder: true,
        editHint: 'Edit about.paragraphs[1] in src/data/siteContent.ts',
      },
    ] satisfies EditableText[],
    voiceContextNote: {
      label: 'HACKATHON FOCUS',
      value: 'Voice-first interfaces · Scaler × Wispr',
    },
  },

  // --------------------------------------------------------------------------
  // SECTION 4: MEET THE TEAM (PORTRAITS MATCHED TO UPLOADED PHOTOS)
  // --------------------------------------------------------------------------
  teamSection: {
    sectionIndex: '02 / TEAM',
    heading: 'Two builders, equal footing.',
    subheading:
      'Every decision starts with direct conversation between two collaborators.',
  },

  members: [
    {
      id: 'reya',
      index: '01',
      name: 'Reya Hariharan',
      initials: 'RH',
      photoSrc: '/images/reya-hariharan.jpg',
      photoWidth: 704,
      photoHeight: 864,
      photoAlt: 'Portrait of Reya Hariharan, member of Last Principle',
      objectPosition: '50% 18%',
      // EDITABLE: Replace with Reya's actual role and short bio.
      role: {
        value: '[ Role placeholder — add focus area ]',
        isPlaceholder: true,
        editHint: 'members[0].role',
      },
      bio: {
        value:
          '[ Short bio placeholder — add a concise note about Reya Hariharan’s perspective or interests in src/data/siteContent.ts. ]',
        isPlaceholder: true,
        editHint: 'members[0].bio',
      },
    },
    {
      id: 'roshan',
      index: '02',
      name: 'Roshan S U',
      initials: 'RS',
      photoSrc: '/images/roshan-su.jpg',
      photoWidth: 768,
      photoHeight: 1024,
      photoAlt: 'Portrait of Roshan S U, member of Last Principle',
      objectPosition: '50% 16%',
      // EDITABLE: Replace with Roshan's actual role and short bio.
      role: {
        value: '[ Role placeholder — add focus area ]',
        isPlaceholder: true,
        editHint: 'members[1].role',
      },
      bio: {
        value:
          '[ Short bio placeholder — add a concise note about Roshan S U’s perspective or interests in src/data/siteContent.ts. ]',
        isPlaceholder: true,
        editHint: 'members[1].bio',
      },
    },
  ] satisfies TeamMember[],

  // --------------------------------------------------------------------------
  // SECTION 5: HACKATHON PROJECT (ALL FIELDS EDITABLE PLACEHOLDERS)
  // --------------------------------------------------------------------------
  project: {
    sectionIndex: '03 / HACKATHON PROJECT',
    statusLabel: 'SPECIFICATION TEMPLATE · EDITABLE FIELDS',
    heading: 'Voice-first concept dossier',
    // EDITABLE: Replace all project fields below with your actual project details.
    name: {
      value: '[ Project Name Placeholder ]',
      isPlaceholder: true,
      editHint: 'project.name',
    } satisfies EditableText,
    oneLineDescription: {
      value:
        '[ One-line description placeholder — state clearly what your voice-first solution helps people accomplish. ]',
      isPlaceholder: true,
      editHint: 'project.oneLineDescription',
    } satisfies EditableText,
    problem: {
      value:
        '[ Problem being addressed — describe the real-world workflow where typing, menus, or language barriers get in the way. ]',
      isPlaceholder: true,
      editHint: 'project.problem',
    } satisfies EditableText,
    proposedSolution: {
      value:
        '[ Proposed solution — outline how natural spoken input translates into clear, dependable action for the user. ]',
      isPlaceholder: true,
      editHint: 'project.proposedSolution',
    } satisfies EditableText,
    languagesSupported: {
      value: '[ Languages supported placeholder — e.g., English, regional languages (TBD) ]',
      isPlaceholder: true,
      editHint: 'project.languagesSupported',
    } satisfies EditableText,
    demoLink: {
      label: 'Demo link',
      url: null,
      placeholderNote: '[ Demo URL placeholder — add live link when ready ]',
    } satisfies EditableLink,
    sourceCodeLink: {
      label: 'Source-code link',
      url: null,
      placeholderNote: '[ Repository URL placeholder — add GitHub/GitLab URL when ready ]',
    } satisfies EditableLink,
  },

  // --------------------------------------------------------------------------
  // SECTION 6: PRINCIPLES
  // --------------------------------------------------------------------------
  principlesSection: {
    sectionIndex: '04 / PRINCIPLES',
    heading: 'Principles guiding what we build.',
    note: 'Design intentions for our hackathon work, editable in siteContent.ts.',
    items: [
      {
        index: '01',
        title: 'Start with a real need.',
        description:
          'Anchor every voice interaction in a tangible task people face rather than adding speech as an afterthought.',
      },
      {
        index: '02',
        title: 'Make voice the natural way in.',
        description:
          'Respect natural phrasing, pauses, and everyday vocabulary so speaking feels effortless from the first prompt.',
      },
      {
        index: '03',
        title: 'Keep the experience clear and accessible.',
        description:
          'Confirm intent transparently, handle ambiguity gracefully, and pair audio interaction with legible visual states.',
      },
    ] satisfies PrincipleItem[],
  },

  // --------------------------------------------------------------------------
  // SECTION 7: CONTACT
  // --------------------------------------------------------------------------
  contact: {
    sectionIndex: '05 / CONTACT',
    heading: 'Connect with Last Principle.',
    closingLine: 'Two minds, one signal — open to thoughtful conversations around voice-first tools.',
    // EDITABLE: Replace null with your real team email (e.g., "team@example.com").
    email: {
      label: 'Team Email',
      address: null as string | null,
      placeholderNote: '[ Email placeholder — add team contact email in src/data/siteContent.ts ]',
    },
    // EDITABLE: Add real GitHub / LinkedIn / portfolio URLs for Reya and Roshan.
    socialLinks: [
      {
        label: 'Reya Hariharan — Social / GitHub',
        url: null,
        placeholderNote: '[ Social link placeholder — add Reya’s profile URL ]',
      },
      {
        label: 'Roshan S U — Social / GitHub',
        url: null,
        placeholderNote: '[ Social link placeholder — add Roshan’s profile URL ]',
      },
      {
        label: 'Team Repository / Organization',
        url: null,
        placeholderNote: '[ Team link placeholder — add project org or portfolio URL ]',
      },
    ] satisfies EditableLink[],
  },

  // --------------------------------------------------------------------------
  // SECTION 8: FOOTER
  // --------------------------------------------------------------------------
  footer: {
    hackathonContext: 'Built for the Scaler × Wispr Hackathon',
    note: 'Original identity for Last Principle · Reya Hariharan & Roshan S U',
  },
};
