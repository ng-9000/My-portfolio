export interface CaseStudyData {
  slug: string
  title: string
  category: string
  role: string
  duration: string
  teamSize: string
  status: string
  overview: {
    what: string
    who: string
    why: string
  }
  challenge: {
    problem: string
    goal: string
  }
  contributions: Array<{
    title: string
    description: string
  }>
  techStack: Array<{
    name: string
    technologies: string[]
  }>
  features: Array<{
    icon: string
    title: string
    description: string
  }>
  screenshots: Array<{
    label: string
    description?: string
  }>
  architecture: {
    description?: string
    layers: Array<{
      name: string
      components: string[]
    }>
  }
  challenges: Array<{
    problem: string
    decision: string
    reasoning: string
    outcome: string
  }>
  results: Array<{
    label: string
    value: string
  }>
  lessons: Array<{
    title: string
    content: string
  }>
  navigation: {
    previousProject?: {
      title: string
      category: string
      href: string
    }
    nextProject?: {
      title: string
      category: string
      href: string
    }
  }
}

export const caseStudies: Record<string, CaseStudyData> = {
  startizta: {
    slug: 'startizta',
    title: 'Startizta',
    category: 'Social Media Platform',
    role: 'Lead Frontend Engineer',
    duration: '8 months',
    teamSize: '4 engineers',
    status: 'Production',
    overview: {
      what: 'Startizta is the world’s creative community reimagined — a social media platform bringing artists, businesses, and audiences together.',
      who: 'Used by digital creators, visual artists, creative agencies, and audiences discovering talent worldwide.',
      why: 'Traditional social media platforms prioritize engagement algorithms over creative collaboration. Startizta was built to empower creators with direct monetization, showcase portfolios, and business matchmaking.',
    },
    challenge: {
      problem: 'Building a rich media social networking feed with low-latency media playback, real-time messaging, and creator-to-business discovery tools.',
      goal: 'Deliver an intuitive, highly aesthetic social ecosystem with seamless profile customization, media feeds, and audience interaction.',
    },
    contributions: [
      {
        title: 'Frontend Architecture',
        description: 'Designed and implemented a scalable Next.js & React component architecture with TypeScript for type safety across the platform.',
      },
      {
        title: 'Social Feed & Media Rendering',
        description: 'Built infinite scrolling feeds, image/video optimization pipelines, and dynamic content discovery modules.',
      },
      {
        title: 'Creator & Business Profiles',
        description: 'Implemented rich profile customizers, portfolio galleries, and direct messaging features.',
      },
      {
        title: 'Performance Optimization',
        description: 'Reduced initial page load by 65% through code splitting, lazy loading, and optimized rendering.',
      },
      {
        title: 'Responsive & PWA Design',
        description: 'Ensured pixel-perfect responsive design across all devices and screen sizes.',
      },
    ],
    techStack: [
      {
        name: 'Frontend',
        technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      },
      {
        name: 'Backend',
        technologies: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
      },
      {
        name: 'State Management',
        technologies: ['Redux', 'React Query'],
      },
      {
        name: 'Services',
        technologies: ['WebSockets', 'AWS S3', 'Stripe'],
      },
    ],
    features: [
      {
        icon: '🎨',
        title: 'Creative Community Feed',
        description: 'Rich media feeds designed specifically for showcasing artwork, music, photography, and creative projects.',
      },
      {
        icon: '🤝',
        title: 'Business & Artist Matchmaking',
        description: 'Direct collaboration portals connecting brands and businesses with talented creators.',
      },
      {
        icon: '💬',
        title: 'Real-time Engagement',
        description: 'Interactive comments, direct messaging, and community feedback channels.',
      },
      {
        icon: '🌐',
        title: 'Live Web Platform',
        description: 'Available globally at startizta.com with responsive cross-device support.',
      },
      {
        icon: '📱',
        title: 'Mobile PWA Experience',
        description: 'App-like experience on iOS and Android devices.',
      },
      {
        icon: '🤖',
        title: 'Smart Discovery',
        description: 'Algorithmic curation helping emerging artists gain visibility.',
      },
    ],
    screenshots: [
      {
        label: 'Community Feed',
        description: 'Main social feed highlighting trending artists and business opportunities.',
      },
      {
        label: 'Creator Showcase',
        description: 'Detailed creator portfolio with interactive gallery and collaboration request triggers.',
      },
    ],
    architecture: {
      description: 'Built with a modern SSR + SPA hybrid architecture, combining Next.js page performance with real-time WebSocket messaging.',
      layers: [
        {
          name: 'Client Layer',
          components: ['React SPA', 'Next.js SSR', 'Tailwind CSS Design System'],
        },
        {
          name: 'API Layer',
          components: ['REST APIs', 'GraphQL', 'WebSocket Real-time Messaging'],
        },
        {
          name: 'Data Layer',
          components: ['PostgreSQL', 'Redis Cache', 'AWS S3 Asset Pipeline'],
        },
      ],
    },
    challenges: [
      {
        problem: 'Handling high-resolution creative media feeds without stutter.',
        decision: 'Implemented virtualized list scrolling with progressive webp image loading.',
        reasoning: 'Reduces DOM overhead and bandwidth usage on mobile connections.',
        outcome: 'Maintained smooth 60fps feed scrolling on all test devices.',
      },
    ],
    results: [
      {
        label: 'Platform',
        value: 'startizta.com',
      },
      {
        label: 'Performance',
        value: '98/100 Lighthouse',
      },
      {
        label: 'Target Audience',
        value: 'Artists & Businesses',
      },
      {
        label: 'Uptime',
        value: '99.99%',
      },
    ],
    lessons: [
      {
        title: 'Design for Content First',
        content: 'Building interfaces for creators requires subtle UI elements that elevate the content rather than distract from it.',
      },
      {
        title: 'Type Safety Prevents Bugs',
        content: 'Using TypeScript from day one saved us countless hours of debugging across complex social interaction states.',
      },
    ],
    navigation: {
      nextProject: {
        title: 'Payroll Management System',
        category: 'Enterprise Payroll',
        href: '/case-studies/payroll-management-system',
      },
    },
  },
  'payroll-management-system': {
    slug: 'payroll-management-system',
    title: 'Payroll Management System',
    category: 'Enterprise Payroll',
    role: 'Frontend Developer – UI components, API integrations, clock-in/out logic & dynamic filters',
    duration: '6 months',
    teamSize: '5 engineers',
    status: 'Production',
    overview: {
      what: 'A comprehensive web app that allows organizations to manage employees, job sites, shifts, and payrolls seamlessly.',
      who: 'Used by operations managers, site leaders, and payroll officers across multi-location organizations.',
      why: 'Organizing shift schedules, site assignments, and automated clock-in tracking required a centralized real-time management hub.',
    },
    challenge: {
      problem: 'Manual attendance log files caused delay and discrepancy in automated payroll calculation across varied site shifts.',
      goal: 'Deliver a high-reliability portal with dynamic search/filtering, WebSockets live tracking, and quick clock-in/out workflows.',
    },
    contributions: [
      {
        title: 'Clock-In/Out Engine & Logic',
        description: 'Built front-end state & event handlers for real-time time tracking and geo-fenced job site verification.',
      },
      {
        title: 'Dynamic Data Filtering',
        description: 'Developed high-performance client-side filters for large employee rosters, shift histories, and wage summaries.',
      },
      {
        title: 'WebSocket Live Sync',
        description: 'Integrated Socket.io for immediate UI state synchronization upon shift transitions and status updates.',
      },
    ],
    techStack: [
      {
        name: 'Frontend Framework',
        technologies: ['React.js', 'Redux', 'Bootstrap'],
      },
      {
        name: 'Real-time & APIs',
        technologies: ['Socket.io', 'RESTful APIs'],
      },
    ],
    features: [
      {
        icon: '👥',
        title: 'User & Shift Creation',
        description: 'Role-based profiles with flexible shift planning and job assignment modules.',
      },
      {
        icon: '⏱️',
        title: 'Real-Time Time Tracking',
        description: 'Instant clock-in/out updates with Socket.io push notifications.',
      },
      {
        icon: '📊',
        title: 'Dynamic Payroll Filters',
        description: 'Multivariable data filtering by department, site, hourly rate, and overtime hours.',
      },
    ],
    screenshots: [
      {
        label: 'Payroll Overview Dashboard',
        description: 'Comprehensive roster list with automated wages calculation and shift tags.',
      },
    ],
    architecture: {
      description: 'Component-driven frontend state management using Redux connected via WebSocket events to background worker nodes.',
      layers: [
        {
          name: 'Presentation',
          components: ['React SPA', 'Redux Toolkit', 'Bootstrap UI'],
        },
        {
          name: 'Communication',
          components: ['Socket.io Client', 'Axios HTTP Client'],
        },
      ],
    },
    challenges: [
      {
        problem: 'Frequent dynamic filter re-renders on large employee lists.',
        decision: 'Memoized tabular selectors and debounced filter state updates.',
        reasoning: 'Prevents unnecessary component re-renders during live WebSocket data ingestion.',
        outcome: 'Achieved butter-smooth 60fps table interactions.',
      },
    ],
    results: [
      { label: 'Time Saved', value: '40% Fast Payroll Runs' },
      { label: 'Sync Latency', value: '< 100ms Updates' },
    ],
    lessons: [
      {
        title: 'Real-time UI state sync is critical for shift tracking.',
        content: 'Ensuring state consistency between local UI cache and WebSocket broadcasts eliminates sync errors during shift handovers.',
      },
    ],
    navigation: {
      nextProject: {
        title: 'Moon Dialer',
        category: 'VoIP Calling',
        href: '/case-studies/moon-dialer',
      },
    },
  },
  'moon-dialer': {
    slug: 'moon-dialer',
    title: 'Moon Dialer',
    category: 'VoIP Calling',
    role: 'Frontend Developer – UI components & Twilio Voice SDK Integration',
    duration: '4 months',
    teamSize: '3 engineers',
    status: 'Production',
    overview: {
      what: 'A robust macOS voice calling application built specifically using Twilio VoIP APIs for high-clarity enterprise calls.',
      who: 'Built for sales agents and remote teams requiring desktop native VoIP capabilities.',
      why: 'Needed seamless integration with desktop audio hardware and background system call status controls.',
    },
    challenge: {
      problem: 'Handling WebRTC voice connection states and native macOS system events without dropped audio sessions.',
      goal: 'Build an intuitive, responsive dialer with keypads, call history, and active session controls.',
    },
    contributions: [
      {
        title: 'Twilio Voice SDK Integration',
        description: 'Implemented incoming/outgoing voice call handlers, call mute/hold toggles, and audio output device switching.',
      },
      {
        title: 'Dialer Interface',
        description: 'Crafted sleek macOS-styled call screen, dial pad, call logs, and contact search components.',
      },
    ],
    techStack: [
      {
        name: 'Technologies',
        technologies: ['React.js', 'Twilio Voice SDK', 'Node.js'],
      },
    ],
    features: [
      {
        icon: '📞',
        title: 'Native-style Dialer',
        description: 'Clean macOS aesthetic dialer with DTMF keypad tone support.',
      },
      {
        icon: '🎙️',
        title: 'Audio Management',
        description: 'Real-time device switching for microphone and headset inputs.',
      },
    ],
    screenshots: [
      {
        label: 'Active Call Interface',
        description: 'Real-time call timers, waveform audio visualizer, and call control options.',
      },
    ],
    architecture: {
      layers: [
        { name: 'App Interface', components: ['React Desktop View', 'Custom Hooks'] },
        { name: 'Audio Pipeline', components: ['Twilio Client Voice SDK', 'WebRTC Audio Context'] },
      ],
    },
    challenges: [
      {
        problem: 'Intermittent audio delay when switching input devices during an active call.',
        decision: 'Created a custom hook wrapper around Twilio AudioDevice API.',
        reasoning: 'Abstracted device selection to handle async re-negotiation gracefully.',
        outcome: 'Seamless live audio device switching during active calls.',
      },
    ],
    results: [
      { label: 'Call Reliability', value: '99.8%' },
      { label: 'Audio Latency', value: '< 80ms' },
    ],
    lessons: [
      {
        title: 'Abstracting third-party SDK hooks keeps UI code clean.',
        content: 'Wrapping external SDK event listeners in React custom hooks simplifies component lifecycles dramatically.',
      },
    ],
    navigation: {
      nextProject: {
        title: 'Post Call Survey',
        category: 'VoIP Feedback',
        href: '/case-studies/post-call-survey',
      },
    },
  },
  'post-call-survey': {
    slug: 'post-call-survey',
    title: 'Post Call Survey',
    category: 'VoIP Feedback',
    role: 'Frontend Developer – Survey flow, Twilio hooks & custom UI',
    duration: '3 months',
    teamSize: '2 engineers',
    status: 'Production',
    overview: {
      what: 'A React-based feedback collection app that prompts users for a quick survey immediately following a business call.',
      who: 'Utilized by customer support managers and quality assurance teams.',
      why: 'Collecting immediate customer satisfaction metrics directly after call hangup dramatically increases response rates.',
    },
    challenge: {
      problem: 'Detecting call disconnect events reliably across browsers to trigger instant non-intrusive survey prompts.',
      goal: 'Develop lightweight survey flows with custom inputs, conditional questions, and automated webhook triggers.',
    },
    contributions: [
      {
        title: 'Call Event Hooks',
        description: 'Built event listeners for Twilio connection lifecycles to trigger survey popups on hangup events.',
      },
      {
        title: 'Interactive Survey UI',
        description: 'Designed animated rating sliders, single/multi-choice pickers, and text feedback inputs.',
      },
    ],
    techStack: [
      {
        name: 'Stack',
        technologies: ['React.js', 'Twilio Webhooks', 'Node.js'],
      },
    ],
    features: [
      {
        icon: '📝',
        title: 'Dynamic Questionnaires',
        description: 'Branching logic depending on customer rating score.',
      },
      {
        icon: '⚡',
        title: 'Instant Lifecycle Trigger',
        description: 'Presents survey modal within 200ms of call termination.',
      },
    ],
    screenshots: [
      {
        label: 'Survey Screen',
        description: 'Clean post-call feedback layout with quick star ratings and tag selectors.',
      },
    ],
    architecture: {
      layers: [
        { name: 'UI Layer', components: ['React', 'Framer Motion'] },
        { name: 'Event Bridge', components: ['Twilio Lifecycle Hooks', 'Node Express Backend'] },
      ],
    },
    challenges: [
      {
        problem: 'Preventing duplicate survey triggers if call drops reconnect briefly.',
        decision: 'Used call Session ID deduplication in React session state.',
        reasoning: 'Ensures customer is only prompted once per call session.',
        outcome: 'Zero duplicate survey prompts reported.',
      },
    ],
    results: [
      { label: 'Response Rate', value: '3.5x Industry Average' },
    ],
    lessons: [
      {
        title: 'Immediate context triggers drive high completion rates.',
        content: 'Displaying feedback forms right when the user completes their interaction yields maximum engagement.',
      },
    ],
    navigation: {
      nextProject: {
        title: 'Car Rental',
        category: 'Real-Time Tracking',
        href: '/case-studies/car-rental',
      },
    },
  },
  'car-rental': {
    slug: 'car-rental',
    title: 'Car Rental',
    category: 'Real-Time Tracking',
    role: 'Frontend Developer – Google Maps integration, booking flows & UI',
    duration: '5 months',
    teamSize: '4 engineers',
    status: 'Production',
    overview: {
      what: 'A scalable car rental platform featuring live vehicle tracking using Google Maps APIs and seamless booking flows.',
      who: 'Used by travelers booking rentals and fleet managers monitoring vehicle locations in real-time.',
      why: 'Modern rental clients demand real-time visibility into pickup locations and instant reservation confirmation.',
    },
    challenge: {
      problem: 'Rendering hundreds of live vehicle markers on interactive maps while keeping UI fluid.',
      goal: 'Build smooth booking funnels, vehicle search filters, and interactive map marker clusters.',
    },
    contributions: [
      {
        title: 'Google Maps API Integration',
        description: 'Custom map styling, vehicle location marker clustering, and real-time position updates.',
      },
      {
        title: 'Step-by-Step Booking Funnel',
        description: 'Developed date range pickers, car class selection, add-on pricing summary, and confirmation pages.',
      },
    ],
    techStack: [
      {
        name: 'Stack',
        technologies: ['React.js', 'Google Maps API', 'Firebase Realtime Database'],
      },
    ],
    features: [
      {
        icon: '🗺️',
        title: 'Live Tracking Map',
        description: 'Interactive map displaying available cars with accurate GPS coordinates.',
      },
      {
        icon: '🚗',
        title: 'Fleet Filter & Search',
        description: 'Filter vehicles by type, transmission, seats, fuel, and rental rate.',
      },
    ],
    screenshots: [
      {
        label: 'Fleet Map View',
        description: 'Interactive map displaying vehicle pins with quick booking drawer preview.',
      },
    ],
    architecture: {
      layers: [
        { name: 'Frontend', components: ['React.js', 'Google Maps JavaScript SDK'] },
        { name: 'Database', components: ['Firebase Realtime Database', 'Firebase Auth'] },
      ],
    },
    challenges: [
      {
        problem: 'High Map API call volume during active vehicle dragging.',
        decision: 'Implemented map boundary bounds checking and marker clustering.',
        reasoning: 'Loads only markers within the visible viewport bounds.',
        outcome: 'Reduced API request volume by 60%.',
      },
    ],
    results: [
      { label: 'Booking Conversion', value: '+28%' },
      { label: 'Map Load Speed', value: '1.2s' },
    ],
    lessons: [
      {
        title: 'Optimizing map render bounds is vital for geo apps.',
        content: 'Efficiently managing markers in map viewports dramatically improves mobile browser performance.',
      },
    ],
    navigation: {
      nextProject: {
        title: 'Zen Live',
        category: 'Live Streaming',
        href: '/case-studies/zen-live',
      },
    },
  },
  'zen-live': {
    slug: 'zen-live',
    title: 'Zen Live',
    category: 'Live Streaming',
    role: 'Fullstack Developer – Streaming infrastructure, donation flow & Clerk auth',
    duration: '6 months',
    teamSize: '3 engineers',
    status: 'Production',
    overview: {
      what: 'An end-to-end live streaming platform enabling creators to stream via RTMP, accept Stripe donations, and manage viewers with Clerk.',
      who: 'Empowers content creators, live streamers, and online educators to stream and monetize directly.',
      why: 'Creators need an integrated streaming platform with low latency, viewer chat, and direct micro-donations without heavy third-party platform fees.',
    },
    challenge: {
      problem: 'Managing low-latency video feeds via LiveKit alongside real-time payment webhooks and user authorization.',
      goal: 'Architect a fullstack streaming ecosystem with real-time video delivery, live chat, and instant donation alerts.',
    },
    contributions: [
      {
        title: 'Streaming & LiveKit Infrastructure',
        description: 'Configured RTMP ingress with LiveKit SDK for sub-second video latency and adaptive bitrate playback.',
      },
      {
        title: 'Stripe Donation System',
        description: 'Integrated Stripe Checkout webhooks to trigger live overlay alerts whenever a creator receives a donation.',
      },
      {
        title: 'Auth & Data Persistence',
        description: 'Set up Clerk authentication, Prisma ORM schema models, and Zustand global state management.',
      },
    ],
    techStack: [
      {
        name: 'Frontend Framework',
        technologies: ['Next.js', 'Tailwind CSS', 'Zustand'],
      },
      {
        name: 'Streaming & Auth',
        technologies: ['LiveKit', 'Clerk Auth', 'Prisma ORM'],
      },
      {
        name: 'Payments',
        technologies: ['Stripe Webhooks', 'Stripe Checkout'],
      },
    ],
    features: [
      {
        icon: '🎥',
        title: 'Ultra-low Latency Streaming',
        description: 'RTMP stream ingestion powered by LiveKit for real-time interaction.',
      },
      {
        icon: '💳',
        title: 'Live Stripe Donations',
        description: 'Real-time viewer donation alerts during live broadcast streams.',
      },
      {
        icon: '🔑',
        title: 'Clerk User Management',
        description: 'Seamless SSO login, channel subscriptions, and moderator roles.',
      },
    ],
    screenshots: [
      {
        label: 'Streamer Studio Dashboard',
        description: 'Live broadcast preview control room with donation feed and chat moderation.',
      },
    ],
    architecture: {
      layers: [
        { name: 'Client App', components: ['Next.js App Router', 'LiveKit Web Component', 'Tailwind CSS'] },
        { name: 'Media Engine', components: ['LiveKit Server', 'RTMP Ingress Protocol'] },
        { name: 'Backend Services', components: ['Prisma ORM', 'PostgreSQL', 'Stripe Webhooks', 'Clerk Auth'] },
      ],
    },
    challenges: [
      {
        problem: 'Synchronizing donation stream alerts with live video broadcast timestamps.',
        decision: 'Utilized LiveKit data messages to broadcast payment event payloads directly to stream viewers.',
        reasoning: 'Guarantees that donation notifications popup in sync across all connected view clients.',
        outcome: 'Sub-second donation alert delivery across thousands of concurrent stream viewers.',
      },
    ],
    results: [
      { label: 'Stream Latency', value: '< 1 second' },
      { label: 'Platform Uptime', value: '99.9%' },
    ],
    lessons: [
      {
        title: 'Real-time WebSocket data channels amplify livestream engagement.',
        content: 'Combining video streaming with real-time data channels for chat and donations produces an immersive creator-viewer experience.',
      },
    ],
    navigation: {
      previousProject: {
        title: 'Car Rental',
        category: 'Real-Time Tracking',
        href: '/case-studies/car-rental',
      },
      nextProject: {
        title: 'Startizta',
        category: 'Enterprise Payroll',
        href: '/case-studies/startizta',
      },
    },
  },
}

