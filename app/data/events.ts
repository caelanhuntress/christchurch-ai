export type CommunityTalk = {
  speaker: string;
  title?: string;
  bio?: string;
};

export type CommunityEvent = {
  slug: string;
  month: string;
  year: number;
  date: string;
  time: string;
  startDate: string;
  endDate: string;
  title: string;
  description: string;
  venue: string;
  mapsUrl: string;
  meetupUrl?: string;
  replayUrl?: string;
  pageUrl?: string;
  image: string;
  talks: CommunityTalk[];
};

const EVENT_SORT_ASC = (a: CommunityEvent, b: CommunityEvent) =>
  Date.parse(a.startDate) - Date.parse(b.startDate);

const EVENT_SORT_DESC = (a: CommunityEvent, b: CommunityEvent) =>
  Date.parse(b.startDate) - Date.parse(a.startDate);

export const COMMUNITY_EVENTS: CommunityEvent[] = [
  {
    slug: "ai-reasoning-context-engineering-dec-2025",
    month: "December",
    year: 2025,
    date: "Monday, 1 December 2025",
    time: "5:30 - 8:00 PM NZDT",
    startDate: "2025-12-01T17:30:00+13:00",
    endDate: "2025-12-01T20:00:00+13:00",
    title: "AI Reasoning & Context Engineering",
    description:
      "Andy Masters on tiny recursive reasoning models and the festive Christmas tree packing Kaggle challenge, plus Caelan Huntress on context engineering and the PILLARS framework.",
    venue: "EPIC Innovation Centre, 78-100 Manchester St, Christchurch",
    mapsUrl: "https://maps.google.com/?q=EPIC+Innovation+Christchurch",
    image: "/images/past-event-dec-2025.jpg",
    talks: [
      { speaker: "Andy Masters" },
      { speaker: "Caelan Huntress" },
    ],
  },
  {
    slug: "ai-data-testing-coaching-feb-2026",
    month: "February",
    year: 2026,
    date: "Monday, 2 February 2026",
    time: "5:30 - 8:00 PM NZDT",
    startDate: "2026-02-02T17:30:00+13:00",
    endDate: "2026-02-02T20:00:00+13:00",
    title: "AI & Data Testing + Create a Coaching Relationship with AI",
    description:
      "Hamish Watson on why good AI requires good data, plus Caelan Huntress on building a genuine coaching relationship with AI.",
    venue: "EPIC Innovation Centre, 78-100 Manchester St, Christchurch",
    mapsUrl: "https://maps.google.com/?q=EPIC+Innovation+Christchurch",
    image: "/images/past-event-feb-2026.jpg",
    talks: [
      { speaker: "Hamish Watson" },
      { speaker: "Caelan Huntress" },
    ],
  },
  {
    slug: "ai-image-video-generation-march-2026",
    month: "March",
    year: 2026,
    date: "Monday, 2 March 2026",
    time: "5:30 - 8:00 PM NZDT",
    startDate: "2026-03-02T17:30:00+13:00",
    endDate: "2026-03-02T20:00:00+13:00",
    title: "AI Multimedia: Image Generation & Video Generation",
    description:
      "A hands-on exploration of AI image and video generation, from image transformations to live demos with Sora, Gemini, and ChatGPT.",
    venue: "EPIC Innovation Centre, 78-100 Manchester St, Christchurch",
    mapsUrl: "https://maps.google.com/?q=EPIC+Innovation+Christchurch",
    image: "/images/past-event-march-2026.jpg",
    talks: [
      { speaker: "Caelan Huntress" },
      { speaker: "Arthur Machado" },
    ],
  },
  {
    slug: "april-ai-meetup-vibe-coding-web-apps-2026",
    month: "April",
    year: 2026,
    date: "Monday, 6 April 2026",
    time: "5:30 - 8:00 PM NZST",
    startDate: "2026-04-06T17:30:00+12:00",
    endDate: "2026-04-06T20:00:00+12:00",
    title: "Vibe Coding & Web App Development with AI",
    description:
      "Greg Dickson on turning SOPs into working web apps with Manis, plus Caelan Huntress on vibe coding with Claude, agents, skills, and live app demos.",
    venue: "EPIC Innovation Centre, 78-100 Manchester St, Christchurch",
    mapsUrl: "https://maps.google.com/?q=EPIC+Innovation+Christchurch",
    image: "/images/past-event-april-2026.webp",
    talks: [
      { speaker: "Greg Dickson" },
      { speaker: "Caelan Huntress" },
    ],
  },
  {
    slug: "ai-governance-may-2026",
    month: "May",
    year: 2026,
    date: "Monday, 4 May 2026",
    time: "5:30 - 8:00 PM NZST",
    startDate: "2026-05-04T17:30:00+12:00",
    endDate: "2026-05-04T20:00:00+12:00",
    title: "The AI Tension - Implementation vs Existential Risk",
    description:
      "Replay, slides, and recap from Christchurch AI's May meetup on AI literacy, governance, coordination, and the debate around the Doom Thesis.",
    venue: "EPIC Innovation Centre, 78-100 Manchester St, Christchurch",
    mapsUrl: "https://maps.google.com/?q=EPIC+Innovation+Christchurch",
    pageUrl: "/ai-governance-may-2026",
    image: "/chchai-0526-2.webp",
    talks: [
      { speaker: "Dr Elsamari Botha" },
      { speaker: "Hazel Shanks" },
    ],
  },
  {
    slug: "agent-management-june-2026",
    month: "June",
    year: 2026,
    date: "Monday, 8 June 2026",
    time: "5:30 - 8:00 PM NZST",
    startDate: "2026-06-08T17:30:00+12:00",
    endDate: "2026-06-08T20:00:00+12:00",
    title: "Agent Management & Engineering Habits",
    description:
      "Replay from Christchurch AI's June meetup on managing AI agents, agentic project scoping, evaluation habits, and practical engineering workflows.",
    venue: "EPIC Innovation Centre, 78-100 Manchester St, Christchurch",
    mapsUrl: "https://maps.google.com/?q=EPIC+Innovation+Christchurch",
    meetupUrl: "https://www.meetup.com/christchurch-ai/events/314554727/",
    replayUrl: "https://www.youtube.com/watch?v=RfBq04FxUbI&t=1s",
    pageUrl: "/agent-management-june-2026",
    image: "/chchai-0626.webp",
    talks: [
      {
        speaker: "Caelan Huntress",
        title: "Agent Management: The Next High-Value Skillset",
        bio: "How to scope agentic projects, manage autonomous systems, and build the evaluation habits that make agents useful in real work.",
      },
      {
        speaker: "Blake Burgess",
        title: "Agent Habits with an Engineer's Mindset",
        bio: "A practical walkthrough of local vs cloud agents, harnesses, models, and the habits that help engineers work well with them.",
      },
    ],
  },
  {
    slug: "ai-healthcare-agrifood-july-2026",
    month: "July",
    year: 2026,
    date: "Monday, 13 July 2026",
    time: "5:30 - 8:00 PM NZST",
    startDate: "2026-07-13T17:30:00+12:00",
    endDate: "2026-07-13T20:00:00+12:00",
    title: "AI in Healthcare & Agri-Food Industries",
    description:
      "Rowena Woolgar on healthcare AI delivery and Dr Harold Mayaba on AI in agri-food, market intelligence, and smarter growth.",
    venue: "EPIC Innovation Centre, 78-100 Manchester St, Christchurch",
    mapsUrl: "https://maps.google.com/?q=EPIC+Innovation+Christchurch",
    meetupUrl: "https://www.meetup.com/christchurch-ai/events/314554735/",
    replayUrl: "https://youtu.be/xT9iYNeiqvE",
    pageUrl: "/ai-healthcare-agrifood-july-2026",
    image: "/chchai-0726.webp",
    talks: [
      {
        speaker: "Rowena Woolgar",
        title: "AI Is Not Neutral: Designing Healthcare AI for Real Work, Real Risk",
        bio: "A grounded look at safe healthcare AI delivery across clinical, administrative, and system-level contexts.",
      },
      {
        speaker: "Dr Harold Mayaba",
        title: "AI in Agri-Food: Real Opportunities and Smarter Growth",
        bio: "How AI, market intelligence, and consumer behaviour can create practical advantage in New Zealand's agri-food sector.",
      },
    ],
  },
  {
    slug: "ai-marketing-comms-august-2026",
    month: "August",
    year: 2026,
    date: "Monday, 10 August 2026",
    time: "5:30 - 8:00 PM NZST",
    startDate: "2026-08-10T17:30:00+12:00",
    endDate: "2026-08-10T20:00:00+12:00",
    title: "Marketing & Comms with AI",
    description:
      "Replay and slides from Christchurch AI's August meetup: Simon Rush and Nic Hendrie from Trimble on accelerating marketing strategy with AI, plus Caelan Huntress on building an AI Brand Voice Kit.",
    venue: "EPIC Innovation Centre, 78-100 Manchester St, Christchurch",
    mapsUrl: "https://maps.google.com/?q=EPIC+Innovation+Christchurch",
    meetupUrl: "https://www.meetup.com/christchurch-ai/events/314554734/",
    replayUrl: "https://youtu.be/bg-7g-ZdyWc",
    pageUrl: "/ai-marketing-comms-august-2026",
    image: "/chchai-0826.jpeg",
    talks: [
      {
        speaker: "Simon Rush & Nic Hendrie",
        title: "Accelerating Marketing Strategy with AI",
        bio: "How Trimble uses a Vertex AI-connected workflow to turn campaign briefs into research, strategy, tactical plans, QA, and review support.",
      },
      {
        speaker: "Caelan Huntress",
        title: "Build an AI Brand Voice Kit: Clone Your Voice with AI",
        bio: "How to capture tone, rhythm, vocabulary, structure, and personality so AI can write in a consistent, recognisable brand voice.",
      },
    ],
  },
  {
    slug: "making-ai-work-september-2026",
    month: "September",
    year: 2026,
    date: "Monday, 14 September 2026",
    time: "5:30 - 8:00 PM NZST",
    startDate: "2026-09-14T17:30:00+12:00",
    endDate: "2026-09-14T20:00:00+12:00",
    title: "Making AI Work: Judgment, Experiments, & ROI",
    description:
      "Slides and event highlights from Pamela Simpson on human judgement and trust in AI-enabled workplaces, plus Dan Randow on disciplined AI experiments and ROI.",
    venue: "EPIC Innovation Centre, 78-100 Manchester St, Christchurch",
    mapsUrl: "https://maps.google.com/?q=EPIC+Innovation+Christchurch",
    meetupUrl: "https://www.meetup.com/christchurch-ai/events/315884707/",
    pageUrl: "/past-events/making-ai-work-september-2026",
    image: "/chchai-0926.jpeg",
    talks: [
      {
        speaker: "Pamela Simpson",
        title: "Human Judgement in an AI World",
        bio: "How professionals can preserve expertise, accountability, and sound judgement as AI changes how organisations decide what to trust.",
      },
      {
        speaker: "Dan Randow",
        title: "AI Experiments at Work",
        bio: "An interactive simulation for choosing strategic AI experiments, measuring what matters, and deciding when to continue, adapt, or stop.",
      },
    ],
  },
  {
    slug: "building-with-ai-october-2026",
    month: "October",
    year: 2026,
    date: "Monday, 12 October 2026",
    time: "5:30 - 8:00 PM NZDT",
    startDate: "2026-10-12T17:30:00+13:00",
    endDate: "2026-10-12T20:00:00+13:00",
    title: "Building with AI: Speed, Structure & Scale",
    description:
      "Joshua Campbell on what AI speeds up and what it cannot replace, plus Caelan Huntress on practical AI implementation, Company Brains, and internal AI working groups.",
    venue: "EPIC Innovation Centre, 78-100 Manchester St, Christchurch",
    mapsUrl: "https://maps.google.com/?q=EPIC+Innovation+Christchurch",
    meetupUrl: "https://www.meetup.com/christchurch-ai/events/316398338/",
    pageUrl: "/building-with-ai-october-2026",
    image: "/chchai-1026.jpeg",
    talks: [
      {
        speaker: "Joshua Campbell",
        title: "What AI Speeds Up and What It Can't Replace",
        bio: "Practical lessons from building AI-enabled tools inside a growing Christchurch business, including architecture, privacy, and responsible design.",
      },
      {
        speaker: "Caelan Huntress",
        title: "AI Implementation in Business",
        bio: "How to document workflows, onboard AI agents, build a Company Brain, and create an internal AI Working Group.",
      },
    ],
  },
  {
    slug: "ai-public-sector-private-business-november-2026",
    month: "November",
    year: 2026,
    date: "Monday, 9 November 2026",
    time: "5:30 - 8:00 PM NZDT",
    startDate: "2026-11-09T17:30:00+13:00",
    endDate: "2026-11-09T20:00:00+13:00",
    title: "AI in Public Sector & Private Business",
    description:
      "Cr Joe Davies on learning with AI in public through Environment Canterbury's AI Working Group, plus Blake Harkness on running an AI-powered back office across two businesses.",
    venue: "EPIC Innovation Centre, 78-100 Manchester St, Christchurch",
    mapsUrl: "https://maps.google.com/?q=EPIC+Innovation+Christchurch",
    meetupUrl: "https://www.meetup.com/christchurch-ai/events/316823655/",
    image: "https://secure.meetupstatic.com/photos/event/4/6/c/6/600_536418118.jpeg",
    talks: [
      {
        speaker: "Cr Joe Davies",
        title: "AI in the Council Chamber: Learning in Public",
        bio: "How a council AI Working Group can turn personal experimentation into useful public discussion and recommendations.",
      },
      {
        speaker: "Blake Harkness",
        title: "How I Run My Businesses on AI",
        bio: "A practical tour of AI builds across marketing, accounting, web development, sales, and content.",
      },
    ],
  },
  {
    slug: "december-ai-meetup-holiday-party-2026",
    month: "December",
    year: 2026,
    date: "Monday, 14 December 2026",
    time: "5:00 - 8:00 PM NZDT",
    startDate: "2026-12-14T17:00:00+13:00",
    endDate: "2026-12-14T20:00:00+13:00",
    title: "December AI Meetup - Holiday Party",
    description:
      "Four local presenters share rapid-fire AI demos, followed by holiday-themed games, drinks, networking, and a festive end-of-year celebration for Christchurch's AI community.",
    venue: "EPIC Innovation Centre, 78-100 Manchester St, Christchurch",
    mapsUrl: "https://maps.google.com/?q=EPIC+Innovation+Christchurch",
    meetupUrl: "https://www.meetup.com/christchurch-ai/events/317333987/",
    image: "https://secure.meetupstatic.com/photos/event/6/a/9/8/highres_537027288.jpeg",
    talks: [
      {
        speaker: "Christchurch AI community presenters",
        title: "Four rapid-fire AI demos",
        bio: "Four local presenters each have 10 minutes to show what they have been building with AI, with practical takeaways for the community.",
      },
    ],
  },
  {
    slug: "grok-bot-hackathon-january-2027",
    month: "January",
    year: 2027,
    date: "Friday, 15 January 2027",
    time: "1:00 - 4:00 PM NZDT",
    startDate: "2027-01-15T13:00:00+13:00",
    endDate: "2027-01-15T16:00:00+13:00",
    title: "Grok Bot Hackathon",
    description:
      "Explore how Grok Bot can be used to solve real-world challenges in an interactive hackathon. Bring a laptop with Grok Bot installed and earn some free tokens.",
    venue: "EPIC Innovation Centre, 78-100 Manchester St, Christchurch",
    mapsUrl: "https://maps.google.com/?q=EPIC+Innovation+Christchurch",
    meetupUrl: "https://www.meetup.com/christchurch-ai/events/317444522/",
    image: "https://secure.meetupstatic.com/photos/event/6/6/b/4/highres_537566292.jpeg",
    talks: [
      {
        speaker: "Christchurch AI community",
        title: "An interactive Grok Bot hackathon",
        bio: "Work through real-world challenges, build with Grok Bot, and share practical takeaways with the community.",
      },
    ],
  },
];

export function getUpcomingEvents(now = new Date()) {
  const nowMs = now.getTime();
  return COMMUNITY_EVENTS
    .filter((event) => Date.parse(event.endDate) >= nowMs)
    .sort(EVENT_SORT_ASC);
}

export function getPastEvents(now = new Date()) {
  const nowMs = now.getTime();
  return COMMUNITY_EVENTS
    .filter((event) => Date.parse(event.endDate) < nowMs)
    .sort(EVENT_SORT_DESC);
}

export function getEventHref(event: CommunityEvent) {
  return event.pageUrl ?? `/past-events/${event.slug}`;
}

export function getEventSchema(event: CommunityEvent, now = new Date()) {
  const completed = Date.parse(event.endDate) < now.getTime();

  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `Christchurch AI Meetup - ${event.month} ${event.year}: ${event.title}`,
    description: event.description,
    startDate: event.startDate,
    endDate: event.endDate,
    eventStatus: completed
      ? "https://schema.org/EventCompleted"
      : "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "EPIC Innovation Centre",
      address: {
        "@type": "PostalAddress",
        streetAddress: "78-100 Manchester St",
        addressLocality: "Christchurch",
        addressCountry: "NZ",
      },
    },
    organizer: {
      "@type": "Organization",
      name: "Christchurch Artificial Intelligence",
      url: "https://christchurch-ai.com",
    },
    performer: event.talks.map((talk) => ({
      "@type": "Person",
      name: talk.speaker,
    })),
    isAccessibleForFree: true,
    url: event.pageUrl
      ? `https://christchurch-ai.com${event.pageUrl}`
      : event.meetupUrl ?? `https://christchurch-ai.com${getEventHref(event)}`,
    ...(event.replayUrl
      ? {
          recordedIn: {
            "@type": "VideoObject",
            url: event.replayUrl,
          },
        }
      : {}),
  };
}
