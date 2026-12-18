/**
 * src/data/projects.ts
 *
 * Every project on the site. They all live on the Projects tab:
 *   `featured: true` → a full card at the top (keep it to 3 or 4)
 *   everything else  → the compact list below, grouped by `category`:
 *     "projects" → personal, "academic" → from a class, "fun" → for fun
 * Set `course` to a course code from academics.ts and that course on
 * Academic Work gets a "Built: …" line.
 * Links are optional; only the ones you fill in become buttons.
 */

export type ProjectCategory = "projects" | "academic" | "fun";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  /** One or two sentences: what it is and what you did. Shown on the project's own page. */
  summary: string;
  /** One complete sentence for the small card. Keep it under 110 characters so it never gets cut off. */
  blurb: string;
  /** Featured cards only: one short line of proof with one number or check, shown in mono under the blurb. Only confirmed facts. */
  proof?: string;
  /** Optional detail bullets for a bigger project. */
  highlights?: string[];
  tags: string[];
  /** What each tag was used for, keyed by tag. Tags with a note open a small popup. */
  toolNotes?: Record<string, string>;
  /** Shown above the title, e.g. "2025" or "CSE 3318 · Spring 2025". */
  meta?: string;
  /** Optional badge, e.g. "In development". */
  status?: string;
  links?: {
    /** Where it runs: aweksha.github.io/…, …vercel.app, …onrender.com */
    live?: string;
    /** The GitHub repo. */
    code?: string;
    /** A demo video (YouTube, Loom, Google Drive) for projects that can't run online. */
    video?: string;
  };
  /** A course code from academics.ts, when this was built for a class. That course then says "Built: <title>". */
  course?: string;
  /** Shown as a full card at the top of the Projects tab. */
  featured?: boolean;
  /** The id of the role in experience.ts this came out of, if any. Links both ways. */
  experience?: string;
  /** Put the image in /public/projects/ and use "/projects/name.png". */
  image?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    id: "reality-gap",
    featured: true,
    title: "The REALity Gap",
    category: "projects",
    meta: "Personal project · Dec 2026",
    summary: "A home-affordability planner: answer a few questions about your income, costs, and savings, and it works out how many years it would take to save a down payment on an entry-level home in your city, and whether you could then afford the mortgage.",
    blurb: "Shows how many years it would take to save for a home in your city, and whether you could afford it.",
    proof: "Zillow data for 1,204 Texas cities · live mortgage rates",
    image: { src: "/projects/reality-gap.jpg", alt: "The REALity Gap landing page, asking how far you are from owning a home" },
    highlights: [
      "Simulates your savings month by month against a moving target: taxes, essential costs, debt, an emergency fund that fills first, and home prices that keep rising while you save",
      "Names the gap holding you back: an income gap, a housing market gap where prices outrun your savings, a mortgage qualification gap, or an achievable path",
      "Shows its work: every number on the results has a “How we calculated this” view with its formula, the inputs it used, and where each input came from",
      "Uses real public data: 2026 federal, FICA, and state tax rules, Zillow home values for 1,204 Texas cities, and the weekly 30-year mortgage rate from FRED",
      "Private by design: your answers never leave the browser. The data is built ahead of time as static files, and a test checks the API is read-only and can’t accept income, debt, or savings values",
      "The calculation engine is plain TypeScript with no framework code, so every formula is unit tested on its own",
      "Every push, and every Thursday after the new mortgage rate comes out, tests both halves, rebuilds the data, and republishes the site",
    ],
    tags: ["Angular", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "SQLAlchemy", "Vitest", "pytest", "GitHub Actions"],
    toolNotes: {
      Angular: "The questionnaire and the results dashboard, including the savings chart.",
      TypeScript: "The calculation engine: taxes, budget, savings timeline, mortgage payment, debt-to-income check, and gap classification.",
      "Tailwind CSS": "Styling for the questionnaire and dashboard.",
      Python: "The data build that loads tax rules, Zillow home values, and the FRED mortgage rate.",
      FastAPI: "A read-only API for markets, tax rules, and rates. Its responses are saved as static JSON, so the live site needs no server.",
      SQLAlchemy: "The database models for markets, home values, rates, and tax rules, each traced back to its source.",
      Vitest: "Unit tests for every engine formula and the “How we calculated this” explanations, with a coverage report for the engine.",
      pytest: "Tests for the data loaders, the published files, and the privacy rules.",
      "GitHub Actions": "Tests, rebuilds the data, and publishes to GitHub Pages on every push and every week.",
    },
    links: {
      live: "https://aweksha.github.io/reality-gap/",
      code: "https://github.com/Aweksha/reality-gap",
    },
  },  {
    id: "bondmind",
    featured: true,
    title: "bondMIND",
    category: "projects",
    meta: "Personal project · 2026",
    summary: "A fixed-income analytics app I built on my own after my internship at Janus Henderson and PREDIXA: explore bonds, compare the real U.S. Treasury yield curve across dates, and watch how a bond’s price reacts when its yield moves.",
    blurb: "A bond analytics app with a pricing engine I wrote from scratch and checked against QuantLib.",
    proof: "Pricing engine checked against QuantLib",
    image: { src: "/projects/bondmind.jpg", alt: "The bondMIND Bond Explorer: filters and a table of bonds with yield, duration, and spread" },
    highlights: [
      "Three tools: a Bond Explorer with filters and per-bond risk figures, a yield curve comparison over real Treasury data since 2019, and a price simulator that shows where duration and convexity estimates miss",
      "Wrote the pricing engine from scratch: cash flows, accrued interest, clean and dirty price, yield to maturity, duration, convexity, and DV01. It turns the Treasury par curve into a zero curve and prices each bond off it with a Z-spread",
      "Checked the engine against QuantLib, an independent industry library, on hard cases like short first coupons, negative yields, and bonds about to mature",
      "Kept the data honest: the Treasury curve is real, the bonds are synthetic and labeled as synthetic everywhere, and the loader quarantines bad records. Five invalid rows are planted on purpose so that check never goes untested",
      "GitHub Pages can’t run an API, so the same engine computes every figure at build time and a test checks the exported data matches the live API",
      "Every push runs lint, a determinism check on the generated data, a migration drift check, tests on both SQLite and PostgreSQL, and Playwright browser tests before the site publishes",
    ],
    tags: ["Angular", "TypeScript", "ECharts", "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "QuantLib", "Playwright", "Docker", "GitHub Actions"],
    toolNotes: {
      Angular: "The frontend, built with standalone components and signals. Each page keeps its filters and settings in the URL, so any view can be bookmarked or shared.",
      TypeScript: "Typing the frontend and the API data it reads, and running the filtering and sorting in the browser with the same rules as the API.",
      ECharts: "The yield curve overlays, steepness sparklines, price history, and the price–yield curve in the simulator.",
      Python: "The bond math, curve bootstrapping, scenario shocks, and the synthetic data generator.",
      FastAPI: "The API for bonds, curves, analytics, price–yield points, and rate-shock scenarios, with a consistent error format and a request ID on every response.",
      PostgreSQL: "Stores the curve, bonds, quotes, and ratings, with every observation traced back to the load that brought it in.",
      SQLAlchemy: "The database models, with Alembic migrations that CI checks against the models.",
      QuantLib: "Used only in tests, as an independent reference to check my prices, yields, and risk figures.",
      Playwright: "Browser tests for filtering, sorting, the curve comparison, the simulator, and error handling, run against the site exactly as GitHub Pages serves it.",
      Docker: "Runs the whole app, including the database, API, and web app, with one command.",
      "GitHub Actions": "Runs the full test suite on every push and publishes the site to GitHub Pages.",
    },
    links: {
      live: "https://aweksha.github.io/bondMIND/",
      code: "https://github.com/Aweksha/bondMIND",
    },
  },  {
    id: "predixa",
    featured: true,
    title: "PREDIXA",
    category: "projects",
    course: "CSE 4316 / 4317",
    meta: "Senior Design · 2025 – 2026",
    summary: "Our two-semester senior design capstone: a full-stack stock analytics platform that forecasts 20 large US stocks from a date about 30 days in the past, then grades every forecast against what actually happened.",
    blurb: "Our senior design capstone: a stock analytics platform that forecasts 20 US stocks and grades every forecast.",
    proof: "Volatility forecasts: R² 0.45 vs. 0.004 baseline",
    highlights: [
      "Built the web app end to end: a React and TypeScript frontend connected to an Express API and Python machine learning services",
      "Built the interactive stock charts, market data views, and prediction screens",
      "Kept market data loading when a source fails: price history reads from Postgres, refreshes from Yahoo Finance once it’s a day old, and falls back to Yahoo directly if the database is down. Quotes are cached for 60 seconds to stay under API rate limits, and every response reports which source served it",
      "Worked on model integration and evaluation: four models on 53 features, chosen by walk-forward testing and scored on untouched data from Jul 2025 to Oct 2026",
      "The honest result: next-day direction only matched the baseline (51.9% vs. 51.8%), but volatility forecasting clearly beat it (R² 0.45 vs. 0.004), and the app shows users this track record",
      "Set up the team’s CI/CD pipeline in Azure DevOps on my own, and demoed the platform at Senior Design Demo Day in April 2026",
    ],
    tags: ["React", "TypeScript", "Express", "PostgreSQL", "FastAPI", "Python", "scikit-learn", "XGBoost", "Gemini API", "Yahoo Finance", "Azure DevOps"],
    toolNotes: {
      React: "The web frontend: the landing page, the Markets page, and the stock pages with their charts and forecasts.",
      TypeScript: "Typing the frontend, including the shape of the data it gets back from the API, like the model report.",
      Express: "The API between the frontend and the AI service, with routes for price history, quotes, predictions, news, fundamentals, and backtests.",
      PostgreSQL: "The database that stores daily stock prices.",
      FastAPI: "The AI service, which exposes predictions, backtests, fundamentals, and news as endpoints.",
      Python: "Feature engineering, model training, and walk-forward evaluation.",
      "scikit-learn": "The random forests behind the 5-day direction, 10-day signal, and price range models, plus the logistic and ridge models they were tested against.",
      XGBoost: "The next-day return model, chosen for having the lowest error in walk-forward testing.",
      "Gemini API": "Labeling news headlines as bullish, bearish, or neutral.",
      "Yahoo Finance": "The source of daily prices, company fundamentals, and news headlines.",
      "Azure DevOps": "The team’s CI/CD pipeline, which I set up on my own.",
    },
    links: {
      code: "https://github.com/Aweksha/PREDIXA",
    },
  },


  {
    id: "research-migration-lab",
    featured: true,
    title: "Research Migration Lab",
    category: "projects",
    meta: "Personal project · Nov 2026",
    status: "Simulation",
    experience: "janus",
    summary: "A simulation of the research migration project from my Janus Henderson internship, rebuilt from scratch so I can show how that kind of pipeline works. Bond research documents go through extract, classify, transform, validate, and load into a data warehouse in the browser, then sync to a simulated research system, and every stage is animated so you can watch the data move.",
    blurb: "A simulation of my Janus Henderson migration project that turns bond research into warehouse records.",
    proof: "63 tests · SHA-256 duplicate checks",
    image: { src: "/projects/research-migration-lab.jpg", alt: "Research Migration Lab’s pipeline, from upload through extract, transform, validate, and warehouse" },
    highlights: [
      "A representation, not the real thing: it uses synthetic documents, schemas I designed, and a stand-in research system. None of Janus Henderson’s code, data, or systems are in it",
      "Parses uploaded HTML and text files safely: the document is never attached to the page, and scripts, styles, and embeds are stripped. One sample hides a script to prove it never runs",
      "Classifies sections with deterministic rules and normalizes dates, percentages, issuer names, and bond types, keeping a trace from every field back to the line it came from",
      "Never writes a record that fails validation. Each document goes into the warehouse in a single IndexedDB transaction, and duplicate content is caught by a SHA-256 hash",
      "Built-in failure switches: one makes a warehouse write fail after the rows are written, and the app confirms zero rows remain. The other takes the research system offline, so you can watch the warehouse stay intact and retry the sync",
      "The animations never run ahead of the data: every row on screen has already been read back from storage, and skipping the animation changes nothing but the timing",
      "63 unit and integration tests, including full migrations, rollback and retry, duplicate imports, and repeated syncs. The site only publishes when they pass",
    ],
    tags: ["Angular", "TypeScript", "IndexedDB", "Tailwind CSS", "Vitest", "GitHub Actions"],
    toolNotes: {
      Angular: "The whole app, built with standalone components, signals for state, and zoneless change detection. The business logic lives in services, not components.",
      TypeScript: "Strict typing for the documents, records, validation results, and pipeline stages.",
      IndexedDB: "The in-browser warehouse with four tables: documents, securities, sections, and migration logs. It sits behind an interface, so a real backend could replace it without touching the UI.",
      "Tailwind CSS": "Styling for the dashboard, pipeline, inspector, and warehouse panels.",
      Vitest: "63 tests, with the integration tests running against a fake IndexedDB.",
      "GitHub Actions": "Runs the tests on every push and publishes to GitHub Pages only if they pass.",
    },
    links: {
      live: "https://aweksha.github.io/research-migration-lab/",
      code: "https://github.com/Aweksha/research-migration-lab",
    },
  },
  {
    id: "aspen-ridge-living",
    title: "Aspen Ridge Living",
    category: "projects",
    meta: "Personal project · Dec 2026",
    summary: "An interactive apartment site for a fictional Denver community, built as a custom WordPress theme and plugin. Visitors filter twelve apartments by size, availability, and rent, explore them on an SVG floor map, and open a page for each home with its floor plan.",
    blurb: "A WordPress apartment site where you filter twelve homes and pick one on an interactive floor map.",
    image: { src: "/projects/aspen-ridge-living.jpg", alt: "The Aspen Ridge Living home page: “Pick a floor. Pick a home. See the price.” beside a floor map preview and a unit card" },
    highlights: [
      "An SVG floor map drawn from REST API data, usable with a mouse, touch, or the keyboard, with each unit’s status shown in text as well as color",
      "Filters for bedrooms, availability, and maximum rent update the map, the result cards, and a screen reader status message together",
      "A custom post type, an amenity taxonomy, and eight ACF fields registered in code, served through a validated REST API",
      "Six original floor plans, generated from code",
      "Lighthouse 100 for performance and accessibility on the live demo, with the manual checks and remaining gaps written up too",
      "The live demo is a static export of the WordPress site on GitHub Pages. The community, prices, and availability are made up",
    ],
    tags: ["WordPress", "PHP", "Timber", "Twig", "ACF", "SCSS", "JavaScript", "SVG", "axe-core", "Lighthouse"],
    toolNotes: {
      WordPress: "The CMS behind the site, with a custom theme and a plugin for the data model and REST API.",
      PHP: "The plugin’s post type, taxonomy, custom fields, and REST routes, plus the theme’s controllers and view models.",
      Timber: "Keeps the PHP controllers separate from the templates.",
      Twig: "The theme’s templates and partials.",
      ACF: "Eight custom fields for each unit, registered in code.",
      SCSS: "The theme’s styles, compiled with Sass.",
      JavaScript: "The floor map, filters, and floating header, as plain modules bundled with esbuild.",
      SVG: "The floor map of each floor, and the floor plans.",
      "axe-core": "Automated accessibility checks in the browser tests.",
      Lighthouse: "Performance, accessibility, best practices, and SEO audits, recorded as the median of three runs.",
    },
    links: {
      live: "https://aweksha.github.io/aspen-ridge-living/",
      code: "https://github.com/Aweksha/aspen-ridge-living",
    },
  },
  {
    id: "autonomous-robot-navigation",
    title: "Autonomous Robots",
    category: "academic",
    course: "CSE 4360",
    meta: "CSE 4360 · Fall 2026 · Team of 3",
    summary: "Built three LEGO EV3 robots that plan, react and compete on their own: a map-based navigator, a fire-fighting robot with no map, and a soccer robot that plays against another team’s robot.",
    blurb: "Three LEGO EV3 robots that find their way on a map, put out a fire, and play soccer on their own.",
    highlights: [
      "Planned routes with A* pathfinding, keeping a safe clearance around obstacles, and calibrated wheel-encoder odometry so the robot hit target coordinates",
      "Designed a behavior-based fire robot that explored an unknown house, found the fire and put out a real candle with a fan, finding it in 6 of 6 final runs with no false alarms",
      "Built a soccer robot that tracks an IR ball, reads field lines and kicks only when facing the opponent’s goal, ending own goals seen in testing",
      "Read an unsupported IR seeker directly over I2C, and made line detection reliable on the real field by testing each color’s balance, not just matching its calibrated value",
      "Told walls apart from the opposing robot by comparing ultrasonic readings with the robot’s own motion",
      "Wrote on-robot logging and test tools, and used the logs to find and fix 25+ problems across the builds",
      "Rebuilt the hardware for each task: wheels to tracks for stability, then a compact wheeled base with a geared kicker",
    ],
    tags: ["Python", "Pybricks", "LEGO EV3", "A* Pathfinding", "Odometry", "Subsumption control", "Sensor fusion", "I2C", "State machines", "Hardware design", "Testing and logging", "Linux (ev3dev)"],
    toolNotes: {
      Python: "All of the robots’ logic: path planning, behaviors, sensing, and movement.",
      Pybricks: "The Python framework for controlling the EV3’s motors and reading its sensors.",
      "LEGO EV3": "The robots themselves, rebuilt for each of the three tasks.",
      "A* Pathfinding": "Finding the shortest route through the map that stays clear of obstacles.",
      Odometry: "Estimating where the robot is from how far each wheel has turned, calibrated so it hit target coordinates.",
      "Subsumption control": "Six layered behaviors (wander, wall follow, escape and others) coordinated without a map.",
      "Sensor fusion": "Gyro heading with encoder fallback, and position reset at each field line.",
      I2C: "Read the HiTechnic IR Seeker V1 registers directly, since ev3dev doesn’t support it.",
      "State machines": "A 13-level priority list where safety rules always beat chasing the ball.",
      "Hardware design": "Tracked chassis, fan mount and a geared kick frame.",
      "Testing and logging": "Live sensor tools, a laptop simulator and logs saved line by line on the brick.",
      "Linux (ev3dev)": "The Linux system on the EV3 brick: connecting over SSH to copy code, run it, and read the logs.",
    },
  },
  {
    id: "printtokens-testing",
    title: "Software Testing & Maintenance",
    category: "academic",
    course: "CSE 4321",
    meta: "CSE 4321 · Spring 2026",
    summary: "Found and fixed the faults in a Java tokenizer program, then proved the fixes with systematic testing.",
    blurb: "Found and fixed the faults in a Java tokenizer, then proved the fixes with systematic tests.",
    highlights: [
      "Modeled each method with control flow graphs and designed test cases to meet edge-coverage criteria",
      "Wrote a JUnit test suite to check the program’s behavior and expose its faults",
      "Documented each fault and its correction in a written report",
    ],
    tags: ["Java", "JUnit", "Control Flow Graphs"],
    toolNotes: {
      Java: "The tokenizer program, both the faulty original and my corrected version.",
      JUnit: "The test suite that checks the corrected program’s behavior.",
      "Control Flow Graphs": "Mapping every path through each method to design tests that cover all of its edges.",
    },
  },
  {
    id: "restaurant-data-analysis",
    title: "Restaurant Data Analysis",
    category: "academic",
    course: "CSE 4334",
    meta: "CSE 4334 · Spring 2026",
    summary: "Explored a dataset of 9,343 restaurants across 3,361 US cities to find patterns in what restaurants have in common.",
    blurb: "Clustered and modeled 9,343 restaurants across 3,361 US cities to find what they have in common.",
    highlights: [
      "Cleaned and preprocessed the data, and engineered features for modeling",
      "Grouped similar restaurants with K-means clustering",
      "Built predictive models with random forests",
    ],
    tags: ["Python", "Pandas", "scikit-learn", "K-means", "Random Forest"],
    toolNotes: {
      Python: "The whole analysis, from loading the data to modeling.",
      Pandas: "Cleaning, preprocessing, and feature engineering.",
      "scikit-learn": "The clustering and predictive models.",
      "K-means": "Grouping restaurants with similar characteristics.",
      "Random Forest": "The predictive models.",
    },
  },
  {
    id: "client-server-networking",
    title: "Client-Server Network Programming",
    category: "academic",
    course: "CSCI 3761",
    meta: "CSCI 3761 · CU Denver · Spring 2024",
    summary: "Wrote client and server programs in C to learn how networked applications talk to each other.",
    blurb: "Client and server programs in C that show how networked applications talk to each other.",
    highlights: [
      "Used socket programming to build both sides of a client-server application",
      "Applied concepts from Kurose and Ross’s Computer Networking: A Top-Down Approach",
    ],
    tags: ["C", "Sockets", "Client-Server Architecture"],
    toolNotes: {
      C: "Both the client and the server programs.",
      Sockets: "The connection the client and server use to send data to each other.",
      "Client-Server Architecture": "How the two programs divide the work: the server listens, and the client connects and makes requests.",
    },
  },
  {
    id: "toxic-language-detector",
    title: "Toxic Language Detector",
    category: "fun",
    meta: "Nov 2026",
    summary: "Paste any message and an LLM decides whether it’s a compliment, a spicy compliment, a backhanded one, neutral, or plain toxic.",
    blurb: "Paste a message and an LLM tells you if it’s a compliment, a backhanded one, or plain toxic.",
    image: { src: "/projects/toxic-language-detector.jpg", alt: "The Toxic Language Detector: a text box to paste a message and an Analyze button" },
    highlights: [
      "Rates how harmful a message is and flags categories like insult, harassment, or threat",
      "Translates backhanded compliments into what they really mean, and suggests a kinder way to say toxic messages",
      "Checked against 13 test messages, each run twice to measure accuracy and consistency",
    ],
    tags: ["Python", "FastAPI", "Groq", "Prompt Design", "JavaScript", "Render"],
    toolNotes: {
      Python: "The classifier logic: building the prompt, calling the model, and checking its answer so only valid labels, severities, and categories get through.",
      FastAPI: "The API behind the page, with an input length limit and a per-visitor rate limit so the free model quota can’t be used up.",
      Groq: "Runs the open-weight gpt-oss-20b model at temperature 0, to keep verdicts as consistent as possible from one run to the next.",
      "Prompt Design": "A rubric for five tones and four harm levels, with examples of backhanded compliments and a rule to treat pasted text as data, never as instructions.",
      JavaScript: "The page itself: sends the message, shows the verdict, and lets you copy the suggested rewrite.",
      Render: "Hosts the API, with CORS set so only my site can call it from a browser.",
    },
    links: {
      live: "https://aweksha.github.io/toxic-language-agent/",
      code: "https://github.com/Aweksha/toxic-language-agent",
    },
  },
  {
    id: "ai-literary-word-finder",
    title: "AI Literary Word Finder",
    category: "fun",
    meta: "2026",
    status: "In development",
    summary: "Describe a situation in your own words, and an AI with the mind of a literature genius suggests the perfect literary word for it.",
    blurb: "Describe a situation and an AI suggests the perfect literary word for it.",
    tags: ["AI", "LLM API", "Prompt Design"],
  },
  {
    id: "pink-calculator",
    title: "Pink Calculator",
    category: "fun",
    meta: "Jun 2025 · Internship day one",
    experience: "janus",
    summary: "Built on my first day interning at Janus Henderson, to get comfortable with Angular, TypeScript, and the Node toolchain before diving into the team’s codebase.",
    blurb: "Built on my first day at Janus Henderson to get comfortable with Angular and TypeScript.",
    image: { src: "/projects/pink-calculator.jpg", alt: "The Pink Calculator in basic mode, with a history panel beside it" },
    tags: ["Angular", "TypeScript", "Node.js", "CSS"],
    links: {
      live: "https://aweksha.github.io/pink-calculator/",
      code: "https://github.com/Aweksha/pink-calculator",
    },
  },
  {
    id: "pong",
    title: "Pong",
    category: "fun",
    meta: "High school",
    summary: "A Pong game I built with Pygame back when it was brand new to me, to figure out how game loops, collisions, and keyboard input really work.",
    blurb: "A Pong game I built in Pygame to learn how game loops, collisions, and keyboard input work.",
    tags: ["Python", "Pygame"],
    links: {
      live: "https://aweksha.github.io/snek-pong/",
      code: "https://github.com/Aweksha/snek-pong",
    },
  },

  // Copy this block for each project and fill it in:
  // {
  //   id: "swag-overflow",
  //   title: "SwagOverflow",
  //   category: "projects",
  //   summary: "What it is, and the part you built.",
  //   tags: ["React", "Node.js"],
  //   meta: "2025",
  //   links: {
  //     live: "https://aweksha.github.io/SwagOverflow",
  //     code: "https://github.com/Aweksha/SwagOverflow",
  //   },
  // },
];

/** A project's own page, under the tab it belongs to: "#projects/bondmind". */
/** Every project page lives on the Projects tab. */
export const projectHref = (project: Project) => `#projects/${project.id}`;

export const findProject = (id: string) => projects.find((project) => project.id === id);

/** Non-featured projects of one kind, for the compact list. */
export const moreProjectsIn = (category: ProjectCategory) => projects.filter((p) => !p.featured && p.category === category);

export const featuredProjects = projects.filter((p) => p.featured);

/** The home page's flagship order. Must be exactly the featured projects. */
export const homeProjects = ["bondmind", "predixa", "reality-gap", "research-migration-lab"]
  .map(findProject)
  .filter((p): p is Project => p !== undefined);

/** The order the Projects tab shows them in, which the Previous / Next links follow too. */
export const projectsInPageOrder = [...featuredProjects, ...moreProjectsIn("projects"), ...moreProjectsIn("academic"), ...moreProjectsIn("fun")];

/** Projects built for a course, by course code. */
export const projectsForCourse = (code: string) => projects.filter((p) => p.course === code);

/** Projects that came out of a role in experience.ts. */
export function projectsFrom(experienceId: string) {
  return projects.filter((project) => project.experience === experienceId);
}
