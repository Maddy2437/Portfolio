/** Long-form content is separate from homepage card data; the cards retain their existing copy and layout. */
export type CaseSection = { title: string; text: string };
export type CaseFigure = { src: string; alt: string; caption: string; width: number; height: number };
export type CaseLink = { label: string; href: string };
export type CaseTable = { title: string; columns: string[]; rows: string[][]; note?: string };
export type CaseStudy = {
  subtitle: string;
  overview: string;
  problem: string;
  solution: string;
  features: CaseSection[];
  technologies: CaseSection[];
  architecture: CaseSection[];
  architectureNote?: string;
  challenges: CaseSection[];
  gallery: CaseFigure[];
  tables?: CaseTable[];
  conclusion: string;
  links: CaseLink[];
};

const figureDimensions: Record<string, [number, number]> = {
  'blood-bank-evaluation.webp': [1485, 702],
  'blood-bank-forecast-interface.webp': [1366, 950],
  'blood-bank-forecast.webp': [1485, 702],
  'blood-bank-forward-gap.webp': [1485, 945],
  'blood-bank-groups.webp': [1485, 945],
  'blood-bank-history.webp': [1485, 702],
  'dsa-notes-home.webp': [1366, 900],
  'dsa-notes-topic.webp': [1366, 900],
  'dsa-tracker-dashboard.webp': [1366, 900],
  'dsa-tracker-important.webp': [1366, 900],
  'dsa-tracker-revision.webp': [1366, 900],
  'dsa-tracker-roadmap.webp': [1366, 900],
  'kernelx-dashboard.png': [1440, 960],
  'last-signal-journal.webp': [1440, 900],
  'last-signal-map.webp': [1440, 900],
  'last-signal-menu.webp': [1440, 900],
  'last-signal-night.png': [1440, 900],
  'nutri5d-billing.webp': [1280, 760],
  'nutri5d-daily-closing.png': [1280, 760],
  'nutri5d-invoices.webp': [1280, 760],
  'nutri5d-products.webp': [1280, 760],
  'nutri5d-purchase.webp': [1280, 760],
  'resonance-contact.webp': [1366, 900],
  'resonance-home.webp': [1366, 900],
  'resonance-mobile-menu.webp': [440, 900],
};
const figure = (src: string, alt: string, caption: string): CaseFigure => {
  const [width, height] = figureDimensions[src];
  return { src, alt, caption, width, height };
};
const source = (repo: string, path = '') => 'https://github.com/Maddy2437/' + repo + (path ? '/blob/main/' + path : '');

export const caseStudies: Record<string, CaseStudy> = {
  'blood-bank-ai': {
    subtitle: 'A data science and healthcare decision-support prototype: machine-learning supply forecasts, statistical demand projections and inventory analysis.',
    overview: 'Blood Bank AI explores how historical collection, demand and inventory records can inform blood-bank planning. It combines a reproducible Python forecasting pipeline with decision-support modules and a React/FastAPI application. Its purpose is to make patterns and potential future shortages easier to investigate, not to make clinical decisions.',
    problem: 'Blood supply and demand fluctuate over time and across ABO groups. Monitoring stock alone is backward-looking; planning needs a view of likely collections, expected demand and the gap between them. Historical records also contain a mixture of system-wide and branch-level data that cannot safely be treated as one interchangeable inventory.',
    solution: 'Learn blood-group-specific collection patterns from the historical supply series, produce 7- and 14-day supply forecasts, separately estimate demand from recent matching weekdays, and compare both with the closing-inventory ledger. The learned models predict units collected, not units demanded. Demand uses a non-ML seasonal-naive projection in the implemented decision-support pipeline.',
    features: [
      { title: 'Data foundation and exploratory analysis', text: 'The primary supply, demand and inventory CSVs each contain 30,208 daily records from 1 January 2006 to 4 September 2026: 7,552 dates × A, B, AB and O. Direct inspection found unique date/group keys and no empty fields in these three files. The supply series has 46 genuine zero-collection observations. Monthly means and per-group plots expose variation and differences in scale. The original collecting institution is not independently established; demand and inventory provenance is inferred from internal consistency, not certified.' },
      { title: 'Separate donor and transaction datasets', text: 'The supplied donor registry contains 8,000 records and donation_history.csv contains 39,414 donation records. Their provenance is unconfirmed; the repository conservatively treats them as synthetic/provided-source data. Generated unit, request and issue logs support branch-level experiments. They are not reconciled with the much larger historical system-wide series. Only aggregate historical and forecast outputs are shown here.' },
      { title: 'Leakage-aware time-series preparation', text: 'Date parsing, sorting and per-group extraction preserve chronological order. Duplicate dates and calendar gaps are explicitly rejected rather than silently replaced by zero. Genuine zero counts remain. The first 30 observations per group are removed from the training feature table because rolling features require a warm-up.' },
      { title: 'Feature engineering', text: 'The feature builder uses day of week, weekend, day of month, month, year, day of year, ISO week, sine/cosine weekday and month encodings; lags of 1, 7 and 14 days; and trailing 7-, 14- and 30-day mean, standard deviation, minimum and maximum. It adds lag differences and a prior-day percentage-change feature, handling undefined changes at zero and clipping extremes. A one-day shift before rolling computations excludes the current target.' },
      { title: 'Model selection by blood group', text: 'Random Forest, Gradient Boosting and XGBoost regressors are compared with previous-day and seven-day moving-average baselines. Tree ensembles can represent nonlinear associations between calendar patterns and historical levels. One model is selected per group by validation MAE: XGBoost for A and B, Gradient Boosting for AB, Random Forest for O. The code persists fitted models with joblib.' },
      { title: 'Chronological evaluation', text: 'The saved run trains on 31 Jan 2006–7 May 2026, validates on 8 May–6 July 2026 and tests on 7 July–4 September 2026. The selected model is refitted on training plus validation data before final test scoring. Metrics are MAE and RMSE in collected units and MAPE as a percentage, excluding zero actuals only from MAPE. The holdout uses observed previous days for lag features and is therefore a one-day-ahead evaluation, not a validation of recursive 14-day accuracy.' },
      { title: 'Forecast generation and demand estimation', text: 'predict.py starts with the latest historical observation, computes tomorrow’s features, clips negative collection predictions to zero and feeds each prediction into the next iteration. Saved outputs cover 7 and 14 days, with group, date, units and selected model. Separately, the demand projection averages the last eight observed occurrences of the matching weekday. The longer recursive horizon can accumulate error.' },
      { title: 'Inventory and decision support', text: 'The DSS reads the latest closing inventory, computes trailing demand coverage, historical supply–demand gaps and per-group forward gaps. It projects the ledger over 7 and 14 days, produces configurable shortage-risk summaries and analyses historical wastage exposure. A separate donor pipeline produces non-medical prioritisation and availability summaries. These are research outputs, not live stock guarantees or eligibility decisions.' },
      { title: 'Application output', text: 'The private full-project repository implements FastAPI routes, services and repositories, PostgreSQL models and a React/Recharts dashboard. It also implements a grounded assistant using a fixed read-only tool set; it cannot issue raw SQL or make donor eligibility decisions. The public web interface was reachable, but its backend was not independently exercised here. The forecast screen currently labels the supply-model output as demand; the underlying target and CSV artifacts are supply, so this case study uses that accurate terminology.' },
    ],
    technologies: [
      { title: 'Analysis and preprocessing', text: 'Python, pandas and NumPy — CSV ingestion, time-series transformations and numerical features.' },
      { title: 'Machine learning', text: 'scikit-learn, XGBoost and joblib — regression, metrics and model serialization.' },
      { title: 'Decision support', text: 'Python modules with CSV/JSON outputs — demand projection, inventory risk and donor summaries.' },
      { title: 'Application layer', text: 'FastAPI, SQLAlchemy, PostgreSQL, React, Vite, Recharts — API-backed dashboard and operational data model.' },
      { title: 'Verification', text: 'Pytest backend and assistant suites; versioned CSV/model outputs and documented data-validation checks.' },
    ],
    architecture: [
      { title: 'Ingest & validate', text: 'Historical supply, demand and inventory CSVs; distinct donor/branch datasets.' },
      { title: 'Explore & prepare', text: 'Check daily coverage, compare groups and trends, sort by date and build shifted calendar/lag/rolling features.' },
      { title: 'Train & select', text: 'Chronological train/validation/test split; compare tree regressors and baselines by ABO group.' },
      { title: 'Forecast & evaluate', text: 'Persist selected models; recursive supply predictions and held-out error metrics. Separately project demand by weekday.' },
      { title: 'Decision-support outputs', text: 'Combine forecast supply, projected demand and closing inventory into group-level gaps and risk summaries.' },
      { title: 'Application', text: 'FastAPI services and PostgreSQL expose data to a React dashboard; assistant uses restricted read-only tools.' },
    ],
    architectureNote: 'The ML and DSS jobs are offline pipelines. The demand projection is statistical, not a separately trained ML model. Gallery plots are recreated from actual saved outputs and aggregate source records; the notebooks directory currently contains no committed notebook.',
    tables: [
      { title: 'Actual held-out supply-model results', columns: ['Group', 'Selected model', 'MAE (units)', 'RMSE (units)', 'MAPE (%)', '7-day baseline MAE'], rows: [
        ['A','XGBoost','54.590','69.836','14.841','126.433'],
        ['AB','Gradient Boosting','17.965','22.653','23.410','27.731'],
        ['B','XGBoost','68.613','87.835','16.501','132.731'],
        ['O','Random Forest','100.430','131.625','15.499','221.993'],
      ], note: 'Source: ml/predictions/model_comparison_summary.json, selected-model final test scores after train+validation refit. Observed historical lags are available for each one-day-ahead test prediction; these figures do not measure recursive-horizon or clinical performance.' },
    ],
    challenges: [
      { title: 'Avoiding temporal leakage', text: 'Random train/test shuffling and rolling statistics that include today’s target could overstate performance. The implementation orders splits chronologically and shifts the history before aggregation.' },
      { title: 'Handling genuine zeros', text: 'A zero collection is a valid observation, not an absent record. Missing calendar days are rejected, percentage-change infinities are handled, and zero actuals are excluded only from the undefined MAPE denominator.' },
      { title: 'Matching scale and provenance', text: 'The project documents different data granularities rather than forcing donor logs to explain system-wide collection totals. Rh-level risk inherits ABO-level forecasts rather than implying independently trained Rh models.' },
      { title: 'Generalisation and uncertainty', text: 'One-day holdout error does not establish multi-day forecast reliability, and the demand estimate is a simple baseline. Future work would include horizon-specific backtesting, uncertainty intervals, a trained demand model, external validation and review by qualified healthcare professionals before any operational use.' },
    ],
    gallery: [
      figure('blood-bank-forecast.webp','Actual saved 14-day supply predictions for A, AB, B and O','Recorded model outputs, 5–18 September 2026; recreated from forecast_14day.csv (recursive supply forecasts).'),
      figure('blood-bank-history.webp','Historical monthly average daily supply and demand','Monthly aggregates computed from the repository’s actual supply_data.csv and demand_data.csv.'),
      figure('blood-bank-groups.webp','Four plots comparing historical supply and demand for each ABO group','Monthly per-group averages from the actual historical CSVs; no individual donor or patient information.'),
      figure('blood-bank-evaluation.webp','Selected regressor and moving-average baseline test MAE','Actual test metrics from model_comparison_summary.json; lower error is better.'),
      figure('blood-bank-forward-gap.webp','Forecasted supply and statistical demand projection for four groups','Actual saved supply and weekday-based demand projection outputs. This is an experimental forward comparison, not live shortage advice.'),
      figure('blood-bank-forecast-interface.webp','Genuine forecast interface rendered from the published frontend bundle','Offline render of the published frontend with saved aggregate forecasts served as test fixtures. The screen’s existing “demand” label is incorrect: these are supply-model predictions. No live database connection was claimed.'),
    ],
    conclusion: 'The project demonstrates the full data-to-model-to-decision-support workflow and the importance of honest evaluation. Forecasting can help explore inventory, collection planning and potential shortages, but the present results are experimental. No verified clinical validation, regulatory approval or hospital deployment is claimed.',
    links: [{ label: 'Public forecasting source', href: source('Blood-Bank-AI') }, { label: 'Published web interface', href: 'https://blood-bank-ai-livid.vercel.app/' }],
  },
  'kernelx': {
    subtitle: 'A deterministic operating-system simulator: inspect CPU scheduling, processes, paging, memory and execution history in a browser.',
    overview: 'KERNELX is an interactive educational system for students learning OS internals. Instead of showing only a final answer, it runs a simulated workload and exposes state transitions, scheduling decisions and memory events as the simulation progresses.',
    problem: 'CPU scheduling and paging are often taught as static diagrams and hand calculations. It is difficult to see how arrivals, interrupts, blocking, queues and policy choices interact over a complete workload.',
    solution: 'Implement core OS concepts in a deterministic discrete-event engine and expose snapshots, events and controls through WebAssembly. The interface can step through execution, compare policies and inspect state without needing a real kernel.',
    features: [
      { title: 'Process lifecycle', text: 'Process control blocks represent identity, state and execution information. Admission, ready, running, I/O-blocked and terminated transitions are triggered by engine events. Inspect the process table and queues as a scenario runs.' },
      { title: 'CPU scheduling', text: 'Compare FCFS, non-preemptive SJF, SRTF, Round Robin and non-preemptive/preemptive Priority. The scheduler maintains ready work, dispatches the selected process and records execution intervals for the Gantt visualisation and turnaround, waiting and response-time comparisons.' },
      { title: 'Virtual memory', text: 'Explore per-process address spaces, page tables and frame allocation. Address translation checks presence and permissions; faults are recorded, and a process-tagged TLB accelerates simulated lookups. FIFO, LRU and Optimal replacement can be compared.' },
      { title: 'Simulation controls and replay', text: 'Run, pause and step in virtual time. The debugger uses checkpoints and replay to seek into execution history and branch from earlier state, with deterministic event ordering by timestamp and insertion sequence.' },
      { title: 'Visual analysis', text: 'The React interface reads engine snapshots and event streams to present process states, queues, timelines, memory details and metrics while computation runs in a dedicated worker.' },
    ],
    technologies: [
      { title: 'Engine', text: 'C++20 — simulation events, process model, algorithms, memory manager and snapshots.' },
      { title: 'Browser integration', text: 'Emscripten and WebAssembly with a dedicated Web Worker; typed message interface to React.' },
      { title: 'Frontend', text: 'React, TypeScript and Vite — visualisation and interactive controls.' },
      { title: 'Quality', text: 'GoogleTest and frontend tests; documented independent scheduling and paging oracle cases.' },
    ],
    architecture: [
      { title: 'React dashboard', text: 'Scenario controls, inspectors, timelines and charts.' },
      { title: 'Worker / WASM bridge', text: 'Typed commands and snapshots isolate computation from rendering.' },
      { title: 'Event kernel', text: 'Timestamp-ordered event queue, virtual clock and deterministic replay.' },
      { title: 'OS subsystems', text: 'PCB/state manager, scheduler, virtual memory, TLB and replacement policies.' },
      { title: 'Snapshots and metrics', text: 'Events, Gantt intervals, statistics and checkpoint history return to the UI.' },
    ],
    challenges: [
      { title: 'Determinism', text: 'Consistent ordering for events at identical timestamps makes workloads reproducible and replay meaningful.' },
      { title: 'State isolation', text: 'WASM worker boundaries separate simulator computation from React rendering; process-tagged memory structures preserve address-space separation.' },
      { title: 'Verification and limits', text: 'The repository records 205 native tests, 29 frontend tests, 1,200 scheduling oracle cases and 300 paging runs. These are repository-reported results, not rerun during this portfolio edit. The model is single-CPU and virtual-time, not a production kernel.' },
    ],
    gallery: [figure('kernelx-dashboard.png','Actual KERNELX simulator dashboard','Simulator dashboard from the existing verified project screenshot.')],
    conclusion: 'KERNELX demonstrates discrete-event design, policy comparison and systems observability, as well as the trade-off between an educational model and actual OS implementation.',
    links: [{ label: 'GitHub', href: source('OS_Simulator') }, { label: 'Live simulator', href: 'https://os-simulator-lvkw.vercel.app/#overview' }, { label: 'Architecture', href: source('OS_Simulator','ARCHITECTURE.md') }],
  },
  'last-signal': {
    subtitle: 'A browser-based top-down 2D survival exploration game with interactive environments and persistent checkpoints.',
    overview: 'LAST SIGNAL is an original exploration game set in an abandoned street. The current playable slice combines movement, survival resources, interactive objects and discovery of a radio transmission; it also establishes typed campaign infrastructure.',
    problem: 'A browser game needs responsive controls, a coherent world and reliable lifecycle management while preserving progression across sessions. Combining React’s lifecycle with a separate game engine creates additional state and cleanup challenges.',
    solution: 'Use Phaser for simulation and scene lifecycle while React manages the browser shell and TypeScript modules separate gameplay systems. Save only validated checkpoints at supported locations rather than serialising an arbitrary running world.',
    features: [
      { title: 'Exploration and movement', text: 'Walk and sprint in eight directions using keyboard input. Collision handling keeps the player within the playable environment; interactive objects, supplies and the surveyed map reward exploration.' },
      { title: 'Survival and interactions', text: 'Manage survival statistics and inventory, use the flashlight, interact with a safehouse and rest, and tune the radio. Day/night and environmental effects change the atmosphere; a journal records discoveries.' },
      { title: 'Scenes and progression', text: 'Boot, preload, cinematic intro, menu and world scenes control transitions. Typed campaign progression, journal and map infrastructure support the current slice. The planned five-chapter campaign is not complete.' },
      { title: 'Checkpoint lifecycle', text: 'An explicit safehouse save writes a versioned LocalStorage checkpoint. Continue validates and restores it, New Game or Restart starts fresh without overwriting it, and Game Over offers recovery from a valid save. V1 checkpoints are supported and preserved during V2 migration.' },
    ],
    technologies: [{ title: 'Runtime', text: 'Phaser 3 — scene lifecycle, rendering, input, collision and game-loop updates.' }, { title: 'Web UI', text: 'React, TypeScript, Vite and Tailwind CSS — host shell, controls and modular code.' }, { title: 'Persistence and tests', text: 'LocalStorage, ESLint and Playwright — versioned recovery, lifecycle regressions and browser interactions.' }],
    architecture: [
      { title: 'React host', text: 'Mounts the game runtime and surrounding UI.' }, { title: 'Phaser scene manager', text: 'Boot, preload, intro, menu and world transitions.' }, { title: 'World systems', text: 'Input, movement, collisions, interaction, inventory, survival and narrative state.' }, { title: 'Checkpoint service', text: 'Schema validation, migration and save/restore in browser storage.' },
    ],
    challenges: [
      { title: 'Clean scene teardown', text: 'Scene-scoped keyboard input is removed on shutdown and reset on blur. Deferred mount and asynchronous Phaser destruction resolve React StrictMode remount races and listener leaks.' },
      { title: 'Time-independent updates', text: 'The project tests behaviour at 30/60 FPS and larger deltas rather than assuming every frame takes the same duration.' },
      { title: 'Honest scope', text: 'The browser implementation is keyboard-first and stores a single manual checkpoint per origin. It is a playable slice, not a completed campaign or cross-device game.' },
    ],
    gallery: [
      figure('last-signal-night.png','Night gameplay in LAST SIGNAL','Actual gameplay screenshot of the playable street.'),
      figure('last-signal-menu.webp','LAST SIGNAL main menu','Actual menu from the project documentation.'),
      figure('last-signal-map.webp','In-game map view','Project screenshot of the surveyed map interface.'),
      figure('last-signal-journal.webp','In-game journal view','Project screenshot of the journal and progression interface.'),
    ],
    conclusion: 'The project combines original game mechanics, state modelling, scene management, persistent storage and end-to-end regression testing.',
    links: [{ label: 'GitHub', href: source('Last_signal') }, { label: 'Play the game', href: 'https://lastsignal-sigma.vercel.app/' }, { label: 'Architecture', href: source('Last_signal','docs/ARCHITECTURE.md') }],
  },
  'dsa-revision-platform': {
    subtitle: 'A structured DSA problem tracker with spaced revision, complemented by a separate DSA learning-notes application.',
    overview: 'The DSA Sheet project is a personal preparation tracker based on the old Striver A2Z sheet. DSA Notes (DSAforge) is a separate companion application that presents algorithm notes by topic, code examples and progress tracking. The systems have separate source repositories and are not a single synchronised service.',
    problem: 'Completing a DSA question once does not mean it can be recalled later. Students need to distinguish solving status, important questions, notes and revision history while keeping track of progress across topics.',
    solution: 'Separate an immutable problem catalogue from mutable personal progress keyed by problem ID. Layer scheduled revision attempts and dashboard statistics on the same progress model. Keep the companion learning notes accessible independently.',
    features: [
      { title: 'Problem catalogue and notes', text: 'DSA_SHEET bundles 455 problems across 18 topics and 61 subtopics in original order. Search and filter the catalogue, mark not started/in progress/solved, star important problems and add notes. Valid resource links are displayed without guessing missing links.' },
      { title: 'Spaced revision workflow', text: 'First-time solving starts a schedule at days 1, 3, 7, 14 and 30 (not day 5). Forgot repeats the stage after one day, Needed hint after three days; successful attempts advance stages. A confirmation revision can be required before mastery. The hub records dates, attempt outcomes, last revised and revision counts, separates overdue/due items and supports scheduled pauses.' },
      { title: 'Dashboard and roadmap', text: 'Progress is computed from stored state per stable problem ID. Users can review topic-wise counts, daily targets, streaks, revision sessions and important problems. Manual revision flags remain separate from solving status.' },
      { title: 'Persistence and auth', text: 'LocalStorage retains progress and settings, and versioned JSON export/import uses a dataset checksum. The current source adds Supabase Auth for login and password reset; progress remains browser-local rather than account-synchronised. Two users on one browser do not yet get isolated progress data.' },
      { title: 'Companion learning notes', text: 'The independent DSA Notes/DSAforge React app contains topic and subtopic explanations, C++/Python code examples, search, visual explanations and a local progress tracker. It also contains AI solver/reviewer interfaces; live external API functionality has not been established and is not claimed.' },
    ],
    technologies: [{ title: 'DSA Sheet', text: 'React, TypeScript, Vite, Tailwind CSS, React Router and Lucide icons.' }, { title: 'State and data', text: 'Static JSON catalogue, hooks/context, LocalStorage, date-based revision utilities and import/export.' }, { title: 'Auth and tests', text: 'Supabase Auth, Vitest, jsdom and Testing Library.' }, { title: 'Companion notes', text: 'React, JavaScript and Vite; local topic-progress persistence.' }],
    architecture: [{ title: 'Read-only catalogue', text: 'Source JSON maps topics, subtopics and problems to stable IDs.' }, { title: 'Progress & revision logic', text: 'Status, notes, flags, attempts, due dates and pauses kept separately.' }, { title: 'React providers and pages', text: 'Dashboard, Roadmap, Revision, Important and Settings share derived state.' }, { title: 'Persistence', text: 'LocalStorage and versioned export/import; Supabase gates access but does not sync progress.' }],
    challenges: [{ title: 'Data integrity', text: 'Preserve source ordering and stable IDs; validate dataset checksums and retain unknown entries on import to avoid data loss. Source anomalies and missing links are surfaced instead of silently fabricated.' }, { title: 'Revision scheduling', text: 'Outcome-specific rescheduling, pauses, overdue dates and practice-only sessions must not accidentally alter solving status or scheduled history. The repository has dedicated revision logic and regression suites.' }, { title: 'Scope of authentication', text: 'Login is implemented separately from local progress. Cross-device synchronisation and per-user database storage remain future work.' }],
    gallery: [
      figure('dsa-tracker-dashboard.webp','Actual DSA Sheet dashboard with sample progress','Local render of repository AppShell using example progress, equivalent to its test harness; not a real user’s records.'),
      figure('dsa-tracker-roadmap.webp','Topic roadmap and progress filters','Actual source-rendered roadmap and expanded problem list, using example progress.'),
      figure('dsa-tracker-revision.webp','Revision Hub and scheduled items','Genuine source interface with example due dates; revision groups, targets and session controls.'),
      figure('dsa-tracker-important.webp','Important problem list and status controls','Genuine source interface using sample starred problems and an example note.'),
      figure('dsa-notes-home.webp','DSAforge home and topic catalogue','Actual published DSA Notes frontend bundle rendered locally, without calling external AI services.'),
      figure('dsa-notes-topic.webp','DSAforge topic learning page','Actual published frontend rendered locally: a topic and structured learning content.'),
    ],
    conclusion: 'The tracker demonstrates structured data and state design, a genuine revision algorithm and a practical student workflow. The companion DSA Notes application provides an independent learning resource.',
    links: [{ label: 'Tracker GitHub', href: source('DSA_SHEET') }, { label: 'Live tracker', href: 'https://dsasheet-six.vercel.app/' }, { label: 'DSA Notes GitHub', href: source('DSA-Notes') }, { label: 'Live DSA Notes', href: 'https://dsa-notes-five.vercel.app/' }],
  },
  'resonance-digital': {
    subtitle: 'Responsive website development work during a two-month Full-Stack Development Internship at Resonance Digital LLP.',
    overview: 'Resonance Digital presents itself as a VFX and creative studio specialising in visual effects, brand content and real estate visualisation. The website introduces its services, examples of work, company culture and contact information to potential clients.',
    problem: 'A media-heavy studio website must organise varied services and projects into understandable journeys while retaining consistent navigation on desktop and mobile. Client enquiries need a usable, validated contact form.',
    solution: 'Use reusable React page components and routing, responsive layouts, Cloudinary media helpers and an EmailJS enquiry form. My internship role, as documented in my resume, included responsive service pages, reusable layouts and navigation, validated contact forms, media integration and Git/Vercel deployment. The wider website and its creative assets are company work, not solely mine.',
    features: [
      { title: 'Service journeys', text: 'The source routes include VFX, Brands, Real Estate, Content, Brand Solutions and Motion Pictures, alongside About, Awards, Culture and Contact. Page-level components assemble hero sections and media-led content; shared headers and footers support navigation.' },
      { title: 'Responsive navigation', text: 'Header, MobileMenu, NavLink and page layout modules separate shared navigation from individual content pages. React Router handles page transitions, and the ScrollToTop component handles route changes.' },
      { title: 'Media delivery', text: 'Cloudinary helpers construct transformed image and video URLs with width, quality and format parameters. Responsive image source sets and lazy loading support different viewport sizes.' },
      { title: 'Contact interaction', text: 'The Contact component validates required fields, email, phone and message length before passing configured template values to EmailJS. Submitting, success and error states are represented in the interface. No custom backend ownership is claimed.' },
    ],
    technologies: [{ title: 'Frontend', text: 'React, TypeScript, React Router and Tailwind CSS — reusable responsive site pages and navigation.' }, { title: 'UI and media', text: 'Cloudinary, GSAP and Framer Motion dependencies; reusable UI components and media helpers.' }, { title: 'Integration and deployment', text: 'EmailJS client integration, React Helmet, Git and Vercel.' }],
    architecture: [{ title: 'Browser navigation', text: 'Shared header/mobile menu and React Router choose a page.' }, { title: 'Page layouts', text: 'Reusable heroes, selectors, brand sections and footer render the content.' }, { title: 'Media delivery', text: 'Cloudinary helper builds optimised image/video URLs.' }, { title: 'Enquiry form', text: 'Local validation then EmailJS delivery, with loading and result states.' }],
    challenges: [{ title: 'Reusable service layouts', text: 'Route-specific content is separated from the shared page shell to keep navigation and visual structure consistent.' }, { title: 'Responsive media', text: 'Image transformations, srcsets and lazy loading avoid using a single fixed-size asset everywhere.' }, { title: 'Contribution boundaries', text: 'The repository verifies site functionality, not sole authorship. Internship contributions are drawn from the resume; company artwork, client relationships and other team members’ work are not presented as individual achievements.' }],
    gallery: [
      figure('resonance-contact.webp','Resonance Digital contact page with actual company logo and enquiry form','Local render of the actual website repository: contact page, corporate branding and enquiry form. No message was sent.'),
      figure('resonance-home.webp','Resonance Digital homepage headline and brand identity','Source-rendered homepage; external showreel video was unavailable in the local environment, so this view shows the actual fallback background.'),
      figure('resonance-mobile-menu.webp','Responsive Resonance Digital navigation panel','Local mobile viewport render of the actual responsive navigation.'),
    ],
    conclusion: 'This work illustrates practical development inside a company context: reusable interfaces, responsive pages, integrations and deployment. It is not a claim to have independently created the whole company website.',
    links: [{ label: 'Company website', href: 'https://resonancedigital.in/' }, { label: 'Website repository', href: source('Resonance_website') }],
  },
  'nutri5d': {
    subtitle: 'Full-stack billing, inventory and shop-management software designed for Nutri5D’s owner and authorised staff.',
    overview: 'Nutri5D brings products, stock, billing, customers, suppliers, purchases, payments and daily closing into one workflow. Reportedly adopted by Nutri5D for its daily business operations, this single-shop system aims to replace fragmented manual records and preserve auditability across operational changes.',
    problem: 'Disconnected billing and stock tools make it difficult to know what is available, trace purchases, reconcile cash or investigate mistakes. Concurrent sales and retried requests can create duplicate invoices or inconsistent stock unless those operations are carefully coordinated.',
    solution: 'Build a single-origin React and Express application backed by PostgreSQL. Model operations with typed entities and record financial and stock changes transactionally. Use explicit role checks, validated inputs and replay-safe request keys for sensitive workflows.',
    features: [
      { title: 'Inventory and products', text: 'Manage product/SKU records, categories, stock levels, reasoned adjustments and stock-movement history. Low-stock and valuation summaries help staff identify stock changes. Products can be archived; expiry restrictions are checked before billing.' },
      { title: 'Billing and invoices', text: 'Search the product catalogue, add items to the cart, optionally link a customer, calculate discounts and configured GST, record split payments and produce A4 PDF invoices. Checkout validates available stock and MRP and writes invoice and stock effects atomically.' },
      { title: 'Customers, suppliers and purchases', text: 'Customer profiles connect purchases to invoice history. Supplier records track purchase bills, multiple product lines and outstanding dues; recording a purchase increases stock and captures costs. Partial/full supplier payments and administrator-only reversals maintain an audit trail.' },
      { title: 'Daily closing and reconciliation', text: 'A daily summary aggregates sales, payment methods, refunds and supplier payments. Opening cash, expenses/adjustments and counted cash produce a reconciliation variance; a day can be closed once. Authorised CSV exports support review and backup workflows.' },
      { title: 'Accounts and permissions', text: 'Administrator and staff access are enforced by the API. Administrator-only cancellation restores stock and records refunds with reasons. Revocable cookie-based sessions, password hashing and request validation protect private shop data.' },
    ],
    technologies: [{ title: 'Frontend', text: 'React, TypeScript, Vite and Tailwind CSS — operator interface, forms and navigation.' }, { title: 'Backend', text: 'Node.js, Express, Zod and PDFKit — validated API operations, business rules and invoice rendering.' }, { title: 'Persistence', text: 'PostgreSQL and Prisma ORM — relational entities, migrations, exact decimals, locks and transactions.' }, { title: 'Testing', text: 'Vitest, Supertest and Playwright — unit, API and browser workflow checks.' }],
    architecture: [{ title: 'React operator workspace', text: 'Inventory, billing, invoice, customer, supplier and reporting screens.' }, { title: 'Express /api', text: 'Session, role and input validation before service operations.' }, { title: 'Business transactions', text: 'Checkout, purchases, stock movements, payments and closing logic; exact money arithmetic and replay-safe keys.' }, { title: 'Prisma + PostgreSQL', text: 'Typed product, invoice, stock, customer, supplier, payment and daily-closing records.' }, { title: 'Outputs', text: 'Invoice PDFs, history, financial summaries and protected CSV exports.' }],
    challenges: [{ title: 'Transactional integrity', text: 'PostgreSQL advisory/ordered row locks and request keys coordinate retried and concurrent checkouts. Transactions keep related stock and invoice changes together.' }, { title: 'Financial precision and auditability', text: 'Money is computed in integer paise and stored as exact database decimals. Cancellations preserve original invoices and have explicit stock/refund effects; daily closing records cannot be silently overwritten.' }, { title: 'Verification and scope', text: 'Repository documentation reports 68 backend, 3 frontend and 13 Playwright tests passing in its sandbox. Native Prisma engine deployment and customer-hosted restore were not verified in that report. This is shop-management software, not a full accounting or tax-filing product.' }],
    gallery: [
      figure('nutri5d-daily-closing.png','Nutri5D daily closing and reports','Actual project screenshot of financial summaries, reporting and exports.'),
      figure('nutri5d-products.webp','Nutri5D inventory products screen','Repository documentation screenshot with sample products and stock summary.'),
      figure('nutri5d-billing.webp','Nutri5D billing screen','Repository screenshot of the point-of-sale catalogue, customer fields and cart.'),
      figure('nutri5d-purchase.webp','Nutri5D new purchase screen','Repository screenshot of incoming product and supplier bill workflow.'),
      figure('nutri5d-invoices.webp','Nutri5D invoice history','Repository screenshot containing sample invoice/customer data.'),
    ],
    conclusion: 'The system showcases end-to-end business workflows, relational modelling and safe transaction handling for a real business use case. Its private operational interface is not exposed as a public demo.',
    links: [{ label: 'GitHub repository', href: source('Nutri5D') }],
  },
};
