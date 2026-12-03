export interface Screenshot {
  label: string;
  src: string;
  alt: string;
}
export interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  screenshots: Screenshot[];
  live: string;
  backend: string;
  frontend: string;
  docs: string;
  video?: string;
  architecture: { label: string; detail: string }[];
  demoNote?: string;
}
const shot = (label: string, file: string, alt: string): Screenshot => ({
  label,
  src: `/screenshots/refreshed/${file}.webp`,
  alt,
});
const github = 'https://github.com/elad9219/';
export const projects: Project[] = [
  {
    id: 'travelad',
    title: 'Travelad',
    category: 'Travel discovery · Flagship project',
    summary:
      'A full-stack travel discovery demo bringing destination maps, weather, attractions, flights and hotels into one responsive dashboard.',
    highlights: [
      'Live destination, weather and attraction data with independent panels and graceful fallbacks.',
      'Persistent PostgreSQL caching, Redis-backed search history and quota counters, and bounded external requests.',
      'Advanced flight and hotel searches, curated photos and automated regression tests.',
    ],
    technologies: [
      'Java 21',
      'Spring Boot 4',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'Geoapify',
      'Google Places',
    ],
    screenshots: [
      shot(
        'Dashboard',
        'travelad-dashboard',
        'Travelad destination dashboard for Paris',
      ),
      shot(
        'Flight search',
        'travelad-flights',
        'Advanced flight search with simulated results',
      ),
      shot(
        'Attractions',
        'travelad-attractions',
        'Paris attraction discovery with photographs',
      ),
      shot(
        'Hotels',
        'travelad-hotels',
        'Hotel search and catalog with illustrative prices',
      ),
    ],
    live: 'https://travelad.vercel.app/',
    backend: github + 'travelad-Backend',
    frontend: github + 'travelad-Frontend',
    docs: 'https://travelad.runmydocker-app.com/swagger-ui.html',
    video: 'https://www.youtube.com/watch?v=bHFkiX9EYZc',
    architecture: [
      {
        label: 'React dashboard',
        detail:
          'Resolves the destination and loads independent panels through REST APIs.',
      },
      {
        label: 'Spring Boot API',
        detail:
          'Validates requests, coordinates providers and separates simulated travel results from live data.',
      },
      {
        label: 'PostgreSQL & Redis',
        detail:
          'Persistent destination and attraction caches; browser-associated history and quota counters.',
      },
      {
        label: 'External data',
        detail:
          'Google Places, WeatherAPI, Geoapify/OpenStreetMap and Wikimedia supplement curated catalogs.',
      },
    ],
    demoNote:
      'Flights are simulated and hotel prices illustrative. The public demo does not process bookings or payments.',
  },
  {
    id: 'search-engine',
    title: 'Distributed Web Search Engine',
    category: 'Messaging · Search infrastructure',
    summary:
      'A web crawler with asynchronous processing, progress monitoring and highlighted search results from indexed pages.',
    highlights: [
      'Kafka distributes crawl tasks; Redis coordinates progress and stop conditions.',
      'Elasticsearch indexes and retrieves matching excerpts. Crawl limits control time, depth and URL count.',
    ],
    technologies: [
      'Java 21',
      'Spring Boot 4',
      'React',
      'TypeScript',
      'Kafka',
      'Redis',
      'Elasticsearch',
    ],
    screenshots: [
      shot(
        'Crawl status',
        'search-crawl',
        'Completed crawl with advanced settings and progress',
      ),
      shot(
        'Search results',
        'search-results',
        'Indexed results with matching search term highlighted',
      ),
    ],
    live: 'https://esearchengine.vercel.app/',
    backend: github + 'searchengine',
    frontend: github + 'searchengine-frontend',
    docs: 'https://esearch.runmydocker-app.com/swagger-ui/index.html',
    architecture: [
      {
        label: 'REST API',
        detail:
          'Accepts crawl settings and returns a crawl ID; exposes search and progress.',
      },
      {
        label: 'Kafka & crawler workers',
        detail:
          'Queue and process eligible page tasks within configured limits.',
      },
      {
        label: 'Redis',
        detail:
          'Coordinates crawl state and progress across processing stages.',
      },
      {
        label: 'Elasticsearch',
        detail:
          'Indexes extracted content and returns matching, highlighted excerpts.',
      },
    ],
    demoNote:
      'The demo shares an index and enforces bounded crawls and usage limits.',
  },
  {
    id: 'coupons',
    title: 'Coupon Management System',
    category: 'Business logic · Authentication',
    summary:
      'A role-based coupon marketplace with guest browsing and dedicated customer, company and administrator flows.',
    highlights: [
      'JWT-based authentication, role checks and purchase validation.',
      'Server-side pagination, filtering and sorting; scheduled expiration handling.',
    ],
    technologies: [
      'Java 21',
      'Spring Boot 4',
      'React',
      'TypeScript',
      'PostgreSQL',
      'JWT',
      'Redux Toolkit',
    ],
    screenshots: [
      shot(
        'Catalog',
        'coupons-catalog',
        'Coupon marketplace with filters and offers',
      ),
      shot('Company', 'coupons-company', 'Company coupon inventory management'),
      shot(
        'Administrator',
        'coupons-admin',
        'Administrator company management screen',
      ),
    ],
    live: 'https://coupons-gamma.vercel.app/',
    backend: github + 'coupons-system-backend',
    frontend: github + 'coupons-system-react',
    docs: 'https://coupons.runmydocker-app.com/swagger-ui.html',
    architecture: [
      {
        label: 'React & Redux Toolkit',
        detail: 'Role-specific screens and paginated catalog requests.',
      },
      {
        label: 'JWT & role checks',
        detail:
          'Authenticates requests and restricts operations to authorized roles.',
      },
      {
        label: 'Service layer',
        detail: 'Validates purchases, stock, expiry and business rules.',
      },
      {
        label: 'PostgreSQL & JPA',
        detail:
          'Persists users, companies, offers and purchases; scheduled cleanup handles expiry.',
      },
    ],
    demoNote:
      'Hebrew RTL interface with sample data and demo account options; data resets on backend restart.',
  },
  {
    id: 'tinyurl',
    title: 'TinyURL',
    category: 'Caching · Data architecture',
    summary:
      'A URL shortening and click analytics service with three complementary data stores and a user-facing management interface.',
    highlights: [
      'Redis resolves short codes; MongoDB stores users, metadata and aggregate counts.',
      'Cassandra records timestamped click history. Validation handles duplicate names and short-code collisions.',
    ],
    technologies: [
      'Java 21',
      'Spring Boot 4',
      'React',
      'TypeScript',
      'Redis',
      'MongoDB',
      'Cassandra',
    ],
    screenshots: [
      shot(
        'Link management & analytics',
        'tinyurl-overview',
        'TinyURL interface showing user creation, shortened links and click analytics',
      ),
    ],
    live: 'https://etinyurl.vercel.app/',
    backend: github + 'tinyurl',
    frontend: github + 'tinyurl-frontend',
    docs: 'https://url.runmydocker-app.com/swagger-ui/index.html',
    architecture: [
      {
        label: 'React & Spring Boot',
        detail:
          'Creates users and short links, exposes analytics and handles redirects.',
      },
      {
        label: 'Redis',
        detail: 'Stores and resolves short-code-to-destination mappings.',
      },
      {
        label: 'MongoDB',
        detail: 'Stores user and link metadata and aggregated click counts.',
      },
      {
        label: 'Cassandra',
        detail: 'Stores timestamped click records for detailed history.',
      },
    ],
  },
  {
    id: 'movie-night',
    title: 'Movie Night',
    category: 'Conversational NLP · API integration',
    summary:
      'An intent-based movie discovery chatbot with title search, contextual comedy recommendations and structured movie cards.',
    highlights: [
      'Dialogflow ES recognizes intent and extracts parameters through its Java client.',
      'TMDB requests retrieve film details; the conversation supports search refinement and fallback replies.',
    ],
    technologies: [
      'Java 21',
      'Spring Boot 4',
      'React',
      'TypeScript',
      'Dialogflow ES',
      'TMDB REST API',
    ],
    screenshots: [
      shot(
        'Movie results',
        'movie-results',
        'Movie Night conversation with movie result cards',
      ),
      shot(
        'Welcome',
        'movie-welcome',
        'Movie Night welcome screen with suggested prompts',
      ),
    ],
    live: 'https://eaichat.vercel.app/',
    backend: github + 'chatbot',
    frontend: github + 'chatbot-frontend',
    docs: 'https://aichat.runmydocker-app.com/swagger-ui.html',
    architecture: [
      {
        label: 'React chat',
        detail: 'Sends message and session ID to the backend.',
      },
      {
        label: 'Dialogflow ES',
        detail:
          'The Spring Boot service calls the Java client to identify intents and parameters.',
      },
      {
        label: 'TMDB API',
        detail:
          'Supported intents request matching film data and refine discovery.',
      },
      {
        label: 'Structured response',
        detail:
          'Returns conversation text, movie cards, suggested replies and fallbacks.',
      },
    ],
    demoNote:
      'Intent-based NLP, not a generative AI assistant. No inbound Dialogflow webhook is required.',
  },
];
export const skillGroups = [
  {
    title: 'Backend & APIs',
    items: [
      'Java 21',
      'Spring Boot 4',
      'Spring Data JPA',
      'REST / OpenAPI',
      'JWT authentication',
    ],
  },
  {
    title: 'Frontend',
    items: [
      'React',
      'TypeScript',
      'JavaScript',
      'Redux Toolkit',
      'Material UI',
      'HTML / CSS',
    ],
  },
  {
    title: 'Data & messaging',
    items: [
      'PostgreSQL',
      'MySQL',
      'Redis',
      'MongoDB',
      'Cassandra',
      'Kafka',
      'Elasticsearch',
    ],
  },
  {
    title: 'Testing & delivery',
    items: [
      'JUnit',
      'Mockito',
      'Jest',
      'React Testing Library',
      'GitHub Actions',
      'Docker',
      'Maven',
      'Vercel',
      'Git',
    ],
  },
];
