/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit this file to change any text, link, or project on the site.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  • Anything wrapped in `todo('…')` is a placeholder. It shows as a dashed
 *    "TODO" marker in `npm run dev` and is hidden from production builds.
 *    `npm run build` prints every remaining TODO so you can track them.
 *  • Only state facts you can back up. Recruiters and clients do check.
 *  • After editing, the dev server restarts and reloads automatically.
 */
import { floorTo, monthYear, moreThan, veldrune } from './figures.ts';
import type { Profile } from './types.ts';

export const profile: Profile = {
  site: {
    // Where the site is served (no trailing slash). Any path in it becomes Vite's `base`.
    // GitHub Pages serves this repository at the custom domain set in Settings → Pages; if
    // that domain is removed, use 'https://the-dragons-hoard.github.io/TheDragonsHoard'.
    url: 'https://thedragonshoard.dev',
    title: 'Philip R. McDavid-Hodder — Software Engineer',
    description:
      'Philip R. McDavid-Hodder is a full-stack software engineer in Springfield, Tennessee, ' +
      'building tested, accessible web apps with TypeScript, React, and PostgreSQL.',
    locale: 'en_US',
    ogImage: '/og-image.png',
    ogImageAlt:
      'Philip R. McDavid-Hodder, Software Engineer, available for freelance work, beside a ' +
      'screenshot of the live Veldrune app.',
  },

  // Source artwork lives in /brand (not deployed). After replacing brand/logo.png,
  // run `npm run brand` to regenerate these sizes, the social image and the touch icon.
  brand: {
    logo: {
      src: '/brand/dragon-480.webp',
      srcset: {
        96: '/brand/dragon-96.webp',
        192: '/brand/dragon-192.webp',
        256: '/brand/dragon-256.webp',
        480: '/brand/dragon-480.webp',
        720: '/brand/dragon-720.webp',
        1040: '/brand/dragon-1040.webp',
      },
      alt: 'TheDragonsHoard logo: a green, circuit-patterned dragon typing on a laptop',
      width: 1278,
      height: 1230,
    },
  },

  person: {
    name: 'Philip R. McDavid-Hodder',
    title: 'Software Engineer',
    location: 'Springfield, Tennessee',
    email: 'philiprmcdavid@gmail.com',
    links: {
      github: 'https://github.com/The-Dragons-Hoard',
      linkedin: 'https://www.linkedin.com/in/theunprofessionalprofessional/',
      // The résumé page; its PDF is printed from it at build time (scripts/resume-pdf.ts).
      resume: '/resume/',
    },
  },

  // Flip `open` to false when you are booked. The header badge updates everywhere.
  availability: {
    open: true,
    openLabel: 'Available for freelance work',
    openShortLabel: 'Available',
    closedLabel: 'Not taking new work right now',
    closedShortLabel: 'Booked',
  },

  hero: {
    eyebrow: 'Full-stack · Freelance · Springfield, Tennessee',
    valueStatement:
      'I design, build, and ship full-stack web applications end to end: the data model, the ' +
      'API, the interface, and the tests and checks that keep all three working.',
    buildsLead: 'I build',
    builds: [
      'full-stack web applications',
      'secure APIs on PostgreSQL',
      'accessible interfaces for any screen',
      'tested features, shipped through CI',
    ],
    // Desktop hero panel: 'code' (an engineer.ts card built from your real details) or
    // 'logo' (the dragon, large). The dragon is always in the header medallion.
    visual: 'code',
  },

  credibility: {
    // Lower bounds, rounded down from the figures measured in the Veldrune repository
    // (content/veldrune-figures.json, refreshed before every build).
    stats: [
      {
        key: 'commits',
        label: 'Commits on Veldrune',
        value: floorTo(veldrune.commits, 50),
        atLeast: true,
      },
      { key: 'tests', label: 'Automated tests', value: floorTo(veldrune.tests, 50), atLeast: true },
    ],
    // shippedProjects is left out until something launches; add e.g. `shippedProjects: 1,`.
    coreTechnologies: [
      'TypeScript',
      'JavaScript',
      'React',
      'Next.js',
      'Node.js',
      'Supabase / PostgreSQL',
      'React Native',
      'Expo',
      'Vitest',
      'Playwright',
    ],
    education: 'Lambda School — Full Stack Web Development (1-year program)',
  },

  resume: {
    summary:
      'Full-stack software engineer building tested, accessible web applications with ' +
      'TypeScript, React, and PostgreSQL. I design, build, and ship end to end: the data ' +
      'model, the API, the interface, and the tests and checks that keep all three working.',
    pdfName: 'Philip-R-McDavid-Hodder-Resume.pdf',
  },

  focusAreas: [
    'Full-stack development',
    'Web application development',
    'API and database design',
    'Web accessibility',
    'Automated testing',
  ],

  work: {
    heading: 'Current project',
    intro:
      'What I am building now, solo and end to end. Status labels are literal: nothing is ' +
      'marked live until it is.',
    // Each is a layer of Veldrune that I built (see its case study).
    span: ['Schema', 'Security rules', 'Server functions', 'Interface', 'Tests & CI'],
    projects: [
      {
        id: 'veldrune',
        title: 'Veldrune',
        summary:
          'A household command center for families, roommates, and multigenerational homes: ' +
          `${veldrune.featureAreas} feature areas, designed, built, and tested solo.`,
        role: 'Solo build — product, design, frontend, backend, and infrastructure',
        // Figures below come from content/veldrune-figures.json, measured from the repository.
        stack: [
          'React 19',
          'TypeScript',
          'Vite',
          'TanStack Query',
          'Radix UI',
          'Supabase',
          'PostgreSQL',
          'Deno Edge Functions',
          'Vitest',
          'Playwright',
          'Vercel',
        ],
        // Launched at veldruneapp.com (confirmed by the owner, December 2026).
        status: 'shipped',
        link: { href: 'https://www.veldruneapp.com', label: 'Visit Veldrune' },
        // Captured from Veldrune's sample-data mode (no real household data).
        image: {
          src: '/work/veldrune-1280.webp',
          srcset: {
            640: '/work/veldrune-640.webp',
            960: '/work/veldrune-960.webp',
            1280: '/work/veldrune-1280.webp',
            1920: '/work/veldrune-1920.webp',
          },
          alt: 'Veldrune’s Overview page in dark mode: today’s date, a household setup checklist, and tabs for the calendar, shopping, kitchen, chores, pets, health, garden, and budget.',
          width: 1280,
          height: 560,
        },
        period: `${monthYear(veldrune.firstCommit)} – present`,
        // Résumé bullets. Each restates something the case study below already shows.
        highlights: [
          'Designed, built, and shipped a household command center solo, from product and ' +
            `design to infrastructure: ${veldrune.featureAreas} feature areas and more than ` +
            `${moreThan(veldrune.commits, 50)} commits, live at veldruneapp.com.`,
          'Delivered a shared calendar with two-way Google Calendar sync, shopping list, ' +
            'pantry, recipe book, meal plan, chores, pets, garden, budget, and messages, as a ' +
            'web app that installs to a phone, works offline for reading and shopping, and ' +
            'sends notifications.',
          'Made row-level security on every PostgreSQL table the real permission check, with ' +
            `its own SQL test suite, across more than ${moreThan(veldrune.migrations, 10)} ` +
            'database migrations.',
          `Wrote ${veldrune.edgeFunctions} Deno Edge Functions, including calendar sync, ` +
            'push notifications, recipe import, garden checks, health and nutrition lookups, ' +
            'deals, location lookup, and account deletion, against services such as Google ' +
            'Calendar, Kroger, USDA FoodData Central, and the National Weather Service.',
          `Backed it with more than ${moreThan(veldrune.tests, 50)} unit tests and CI that ` +
            'type-checks, lints, tests, audits, and builds every push, plus a browser check of ' +
            'every page at phone, tablet, and desktop widths with an axe-core accessibility scan.',
        ],
        // Its own page at /work/veldrune/. Figures come from content/veldrune-figures.json.
        caseStudy: {
          description:
            'How Philip R. McDavid-Hodder designed, built, tested, and shipped Veldrune, a ' +
            'household command center, solo: React, TypeScript, Supabase, and PostgreSQL.',
          galleryIntro:
            'Captured from Veldrune’s sample-data mode, so no real household’s data appears. ' +
            'Select a screen to see it full size.',
          figures: [
            {
              key: 'commits',
              label: 'Commits',
              value: floorTo(veldrune.commits, 50),
              atLeast: true,
            },
            {
              key: 'tests',
              label: 'Unit tests',
              value: floorTo(veldrune.tests, 50),
              atLeast: true,
            },
            {
              key: 'migrations',
              label: 'Database migrations',
              value: floorTo(veldrune.migrations, 10),
              atLeast: true,
            },
            { key: 'edgeFunctions', label: 'Edge Functions', value: veldrune.edgeFunctions },
            { key: 'featureAreas', label: 'Feature areas', value: veldrune.featureAreas },
          ],
        },
        // Also from sample-data mode, cropped below the app header.
        gallery: [
          {
            src: '/work/veldrune-meals-1280.webp',
            srcset: {
              640: '/work/veldrune-meals-640.webp',
              960: '/work/veldrune-meals-960.webp',
              1280: '/work/veldrune-meals-1280.webp',
              1920: '/work/veldrune-meals-1920.webp',
            },
            alt: 'Veldrune’s Kitchen page on the Suggested meals tab: a weekly meal plan with average calories, protein, and sodium, buttons to suggest the week or shop for it, and a card for each day.',
            caption: 'Meal plan: the week’s meals, nutrition per day, and a button to shop for it.',
            width: 1280,
            height: 720,
          },
          {
            src: '/work/veldrune-shopping-1280.webp',
            srcset: {
              640: '/work/veldrune-shopping-640.webp',
              960: '/work/veldrune-shopping-960.webp',
              1280: '/work/veldrune-shopping-1280.webp',
              1920: '/work/veldrune-shopping-1920.webp',
            },
            alt: 'Veldrune’s Shopping page: tabs for the list, offers, stores, deals, weekly ad, spending, and rewards, a running total, and a form to add an item by typing or by voice.',
            caption: 'Shopping list: running totals, a chosen store, and voice entry.',
            width: 1280,
            height: 720,
          },
          {
            src: '/work/veldrune-budget-1280.webp',
            srcset: {
              640: '/work/veldrune-budget-640.webp',
              960: '/work/veldrune-budget-960.webp',
              1280: '/work/veldrune-budget-1280.webp',
              1920: '/work/veldrune-budget-1920.webp',
            },
            alt: 'Veldrune’s Budget page for December 2026: totals due, paid, and each person’s share, a past-due notice, and a table splitting the rent between two people.',
            caption: 'Budget: monthly bills, who pays what, and who owes whom.',
            width: 1280,
            height: 720,
          },
          {
            src: '/work/veldrune-chores-phone-780.webp',
            srcset: {
              390: '/work/veldrune-chores-phone-390.webp',
              780: '/work/veldrune-chores-phone-780.webp',
            },
            alt: 'Veldrune’s Chores page on a phone: this week’s chores, quick buttons to push a chore to someone, and the bottom tab bar for Overview, Calendar, Shopping, Kitchen, and More.',
            caption: 'Chores on a phone, with the bottom tab bar.',
            width: 390,
            height: 844,
          },
        ],
        problem:
          'Household logistics — chores, schedules, bills, documents — tend to live across group ' +
          'chats, spreadsheets, and one person’s memory. That gets worse when a family spans more ' +
          'than one household structure, because most tools assume there is exactly one.',
        approach:
          'A web app that installs to a phone’s home screen, works offline for reading and ' +
          'shopping, and sends phone notifications. Everyone in the home gets a role, with their ' +
          'own login or managed by someone who has one. Row-level security on every database ' +
          'table is the real permission check, with its own SQL test suite, so shared data stays ' +
          'correct as a household’s setup changes. ' +
          `Its ${veldrune.edgeFunctions} Edge Functions do the server work, including two-way ` +
          'Google Calendar sync, push notifications, recipe import, garden checks, health and ' +
          'nutrition lookups, deals, location lookup, and account deletion, with outside data ' +
          'from services such as Kroger, USDA FoodData Central, Open Food Facts, and the ' +
          'National Weather Service.',
        outcome:
          'Live at veldruneapp.com and still in active development, with more than ' +
          `${moreThan(veldrune.commits, 50)} commits since ${monthYear(veldrune.firstCommit)}. ` +
          'Working today: a shared calendar with two-way Google Calendar sync, shopping list, pantry, ' +
          'recipe book, meal plan, chores, pets, garden, budget, and messages. Behind it: more ' +
          `than ${moreThan(veldrune.tests, 50)} unit tests, more than ` +
          `${moreThan(veldrune.migrations, 10)} database migrations, and CI that type-checks, ` +
          'lints, tests, audits, and builds on every push, plus a browser check of every page at ' +
          'phone, tablet, and desktop widths with an axe-core accessibility scan.',
      },
      {
        id: 'hashout',
        title: 'HashOut',
        summary:
          'A free, installable web app where any group can make decisions, play trivia, word ' +
          'and party games, and host event nights with a live scoreboard.',
        role: 'Solo build — design, development, and maintenance',
        stack: [
          'React 19',
          'TypeScript',
          'Vite',
          'Tailwind CSS v4',
          'Framer Motion',
          'React Router',
          'Zustand',
          'Zod',
          'Supabase',
          'PostgreSQL',
          'Hono',
          'MapLibre GL',
          'Vercel',
          'Vitest',
          'Playwright',
        ],
        // Live at www.hashout.dev, with work still in progress (HashOut README, December 2026).
        status: 'shipped',
        link: { href: 'https://www.hashout.dev', label: 'Visit HashOut' },
        // Cropped from the HashOut social-share image in the HashOut repo's images/ folder.
        image: {
          src: '/work/hashout-1200.webp',
          srcset: {
            600: '/work/hashout-600.webp',
            900: '/work/hashout-900.webp',
            1200: '/work/hashout-1200.webp',
          },
          alt: 'HashOut’s green wyvern mascot holds a white card marked with an X and a lime card marked with a check mark, beside the HashOut wordmark and the tagline “Good games. Good company.” on a dark green background.',
          width: 1200,
          height: 525,
        },
        // Résumé bullets. Each restates a feature the case study below describes.
        highlights: [
          'Built HashOut solo, a free, installable web app for group decisions, games, and ' +
            'event nights, live at www.hashout.dev.',
          'Built ten play styles across decisions and games: swipe, veto, bracket, ranked, ' +
            'approval, spin, buzz-in, pass the phone, timed tap, and secret ballot.',
          'Built group trivia with answers hidden until reveal, word and party games, and event ' +
            'nights with five presets, agendas, teams, a live scoreboard, and recaps.',
          'Built a free browser-game library with score rooms, an installable PWA with an ' +
            'offline shell, five palettes, and an admin dashboard for monitoring usage, errors, ' +
            'and feedback.',
        ],
        // Its own page at /work/hashout/.
        caseStudy: {
          description:
            'HashOut is a free, installable web app for group decisions, trivia, games, and ' +
            'event nights, built solo with React, TypeScript, and Supabase.',
          galleryIntro:
            'Captured from HashOut’s local fixture build with two-player sessions, so no real ' +
            'player or room data appears. Select a screen to see it full size.',
          figures: [
            { key: 'playStyles', label: 'Play styles', value: 10 },
            { key: 'eventPresets', label: 'Event presets', value: 5 },
            { key: 'playersPerEvent', label: 'Players per event', value: 2000 },
          ],
        },
        // Captured from a local fixture build with two players (HashOut images/screenshots).
        gallery: [
          {
            src: '/work/hashout-home-960.webp',
            srcset: {
              640: '/work/hashout-home-640.webp',
              960: '/work/hashout-home-960.webp',
              1440: '/work/hashout-home-1440.webp',
            },
            alt: 'HashOut’s home page on desktop: a dark green panel asking “Make a decision or host an event night?” beside buttons to start a HashOut, host an event night, join with a code, or join an event.',
            caption: 'Home: start a decision, host an event night, or join with a code.',
            width: 1440,
            height: 900,
          },
          {
            src: '/work/hashout-start-960.webp',
            srcset: {
              640: '/work/hashout-start-640.webp',
              960: '/work/hashout-start-960.webp',
              1440: '/work/hashout-start-1440.webp',
            },
            alt: 'HashOut’s Start a HashOut page: two choices, Make a decision and Play games, each with a short description and an arrow.',
            caption: 'Start a HashOut: choose a group decision or play games.',
            width: 1440,
            height: 900,
          },
          {
            src: '/work/hashout-play-960.webp',
            srcset: {
              640: '/work/hashout-play-640.webp',
              960: '/work/hashout-play-960.webp',
              1440: '/work/hashout-play-1440.webp',
            },
            alt: 'HashOut’s Play page: links for free games, party, word and trivia games, and the style library, above a searchable list of free browser games including Chop Drop, Brick Jam, and Fruit Slicer.',
            caption:
              'Play: free browser games, trivia, word and party games, and the style library.',
            width: 1440,
            height: 900,
          },
          {
            src: '/work/hashout-event-setup-960.webp',
            srcset: {
              640: '/work/hashout-event-setup-640.webp',
              960: '/work/hashout-event-setup-960.webp',
              1440: '/work/hashout-event-setup-1440.webp',
            },
            alt: 'HashOut’s Host an event night page: details for a Friday game night with six players and host Ana, beside an agenda that lists Where to eat and Trivia with their styles and settings.',
            caption:
              'Host an event night: set the group, pick a preset, and order games on an agenda.',
            width: 1440,
            height: 900,
          },
          {
            src: '/work/hashout-lobby-960.webp',
            srcset: {
              640: '/work/hashout-lobby-640.webp',
              960: '/work/hashout-lobby-960.webp',
              1440: '/work/hashout-lobby-1440.webp',
            },
            alt: 'HashOut’s Lobby: a five-letter code EQGCX to share, two players waiting, and a choice of how to decide: swipe then bracket, veto, ranked, approval, or spin.',
            caption: 'Lobby: share the code, pick a play style, and start swiping.',
            width: 1440,
            height: 900,
          },
          {
            src: '/work/hashout-swipe-960.webp',
            srcset: {
              640: '/work/hashout-swipe-640.webp',
              960: '/work/hashout-swipe-960.webp',
              1440: '/work/hashout-swipe-1440.webp',
            },
            alt: 'HashOut’s Swipe screen for “Where should we eat?”: a Starbucks card with a coffee shop logo, distance, and walk time, above Pass, Accept, Undo, and Ask again later buttons.',
            caption:
              'Swipe: accept or pass places one card at a time, with undo and a like streak.',
            width: 1440,
            height: 900,
          },
          {
            src: '/work/hashout-reveal-960.webp',
            srcset: {
              640: '/work/hashout-reveal-640.webp',
              960: '/work/hashout-reveal-960.webp',
              1440: '/work/hashout-reveal-1440.webp',
            },
            alt: 'HashOut’s Reveal screen: “10 of 20 places got a yes from everyone,” an agreement combo counter, and cards for Starbucks, Bonchon Chicken, Hakata TonTon, and Subway.',
            caption:
              'Reveal: the places everyone accepted, with the agreement combo and the bracket next.',
            width: 1440,
            height: 900,
          },
          {
            src: '/work/hashout-champion-960.webp',
            srcset: {
              640: '/work/hashout-champion-640.webp',
              960: '/work/hashout-champion-960.webp',
              1440: '/work/hashout-champion-1440.webp',
            },
            alt: 'HashOut’s champion pick screen: confetti around the Starbucks card, a Champion badge, and buttons to rematch, get directions, save to history, show the map, or ask again later.',
            caption: 'Champion: the winning pick, why it won, and ways to act on it.',
            width: 1440,
            height: 900,
          },
        ],
        problem:
          'Groups of any size, from two people to a full crowd, often have to agree where to eat ' +
          'or what to do, then find a game or something to do together. Those conversations split ' +
          'across chats, polls, and separate game apps, and the tools that exist often assume a ' +
          'small group or one device.',
        approach:
          'HashOut puts group decisions, games, and event nights in one free, installable web app ' +
          'with an offline shell. A decision runs on one of six styles: swipe, veto, bracket, ' +
          'ranked, approval, or spin. Trivia, word games, party prompts, and picture picks reuse ' +
          'the style engine with buzz-in, pass the phone, timed tap, and secret ballot. Group ' +
          'trivia keeps answers hidden until the host reveals them, and event nights add presets, ' +
          'an agenda, teams, a live scoreboard, and a recap. A free browser-game library with ' +
          'score rooms and a built-in admin dashboard for monitoring usage, errors, and feedback ' +
          'round it out. The palettes and contrast variants are tested for WCAG AA, motion ' +
          'respects reduced-motion, and the interface works by keyboard.',
        outcome:
          'Live at www.hashout.dev, with work still in progress. Built solo with React 19, ' +
          'TypeScript (strict), Vite, Tailwind CSS v4, Framer Motion, React Router, Zustand, Zod, ' +
          'Supabase (Postgres, Auth, Row Level Security), a Hono API proxy, and MapLibre GL maps, ' +
          'deployed on Vercel, with Vitest and Playwright tests.',
      },
    ],
  },

  capabilities: {
    heading: 'What I do',
    intro: 'Four areas I own on every project, and how each shows up in my own work.',
    items: [
      {
        title: 'Product engineering',
        emblem: 'compass',
        body:
          'I start from the job the software has to do, not the feature list. Before writing code I ' +
          'want to know who uses it, what they do today instead, and what “working” means in one ' +
          'sentence. That keeps scope honest and makes trade-offs easy to explain. On Veldrune, ' +
          'every feature ships with its decisions written down beside the code.',
      },
      {
        title: 'Frontend architecture',
        emblem: 'layers',
        body:
          'I keep UI code deliberately boring: typed data at the edges, small pieces with one job, ' +
          'and state that lives in one obvious place. Interfaces are built mobile-first and checked ' +
          'at real breakpoints, not only at the width of my monitor. In practice: React 19, ' +
          'TanStack Query for server state, Radix UI primitives, and plain CSS from design tokens.',
      },
      {
        title: 'API and data design',
        emblem: 'database',
        body:
          'A data model that does not match reality causes bugs no amount of UI work can fix. I ' +
          'design the schema and API contracts first, name things after the domain, and validate ' +
          'input at the boundary so the rest of the system can trust what it receives. Access ' +
          'rules live in PostgreSQL itself, as row-level security on every table, and are tested.',
      },
      {
        title: 'Performance and accessibility',
        emblem: 'gauge',
        body:
          'I treat both as requirements, not polish. Semantic HTML, keyboard support, and readable ' +
          'contrast go in with the first commit; page weight and load time get measured before ' +
          'release rather than after a complaint. Every Veldrune page gets an automated ' +
          'accessibility scan in light and dark mode, and this site is checked for zero layout ' +
          'shift at six widths in both themes.',
      },
    ],
  },

  approach: {
    heading: 'How I work',
    intro:
      'The same five steps on every engagement, scaled to its size: the process behind ' +
      'Veldrune and this site.',
    steps: [
      {
        title: 'Discover',
        emblem: 'magnifier',
        body:
          'I ask what problem we are solving and how we will know it is solved. You get a written ' +
          'summary of scope, risks, and open questions before build work starts.',
      },
      {
        title: 'Design',
        emblem: 'blueprint',
        body:
          'I sketch the data model, the main flows, and the parts most likely to change. Decisions ' +
          'are written down with their reasons, so nobody has to reverse-engineer them later.',
      },
      {
        title: 'Build',
        emblem: 'brackets',
        body:
          'I work in small, reviewable increments you can see. Something runs early and gets more ' +
          'complete over time, instead of arriving all at once at the end.',
      },
      {
        title: 'Verify',
        emblem: 'shield',
        body:
          'Type checks, linting, and automated tests run in CI on every push. I test at real ' +
          'screen sizes, with a keyboard, and with an automated accessibility scan, and fix what ' +
          'I find before calling it done.',
      },
      {
        title: 'Ship',
        emblem: 'plane',
        body:
          'I deploy through a repeatable pipeline, hand over documentation you can actually use, ' +
          'set up error logging and backups, and stay reachable for the issues that only show ' +
          'up in production.',
      },
    ],
  },

  contact: {
    heading: 'Start a conversation',
    intro:
      'I take on freelance full-stack work: new products and MVPs, features for an existing ' +
      'app, or a frontend that needs rebuilding. Tell me what you are working on and I will ' +
      'reply with questions or a concrete next step.',
    subjectPrefix: 'Project inquiry',
    projectTypes: [
      'New product or MVP',
      'Feature work on an existing app',
      'Frontend rebuild',
      'Something else',
    ],
  },
};
