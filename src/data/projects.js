/**
 * Single source of truth for all project cards and case studies.
 *
 * Note: The repo URL is `Sentinal-As-Microservice`; the displayed title is
 * normalized to "Sentinel Platform" per the build plan checklist.
 */
export const projects = [
  {
    id: "fasalmitra-ai",
    order: 1,
    title: "FasalMitra AI",
    subtitle: "Agricultural Market & Post-Harvest Decision Intelligence Platform",
    tagline:
      "Mandi-ranking engine, 49-feature price model, spoilage guard, and multilingual WebRTC voice assistant over 37,571+ AGMARKNET records.",
    summary:
      "Ranks mandis after deducting transport and market fees using daily OGD API sync, pairs a 49-feature ML pipeline (1.84 Rs/kg MAE, 79.34% coverage) with a Random Forest spoilage guard, and adds a multilingual Lyzr + LiveKit voice assistant backed by 57+ tests.",
    accent: "lime",
    badge: "ML + Voice AI",
    highlightMetric: "37,571+ records · 1.84 Rs/kg MAE · 57+ tests",
    tags: [
      "Python",
      "FastAPI",
      "React",
      "Scikit-learn",
      "LiveKit",
      "Lyzr AI",
      "Parquet",
      "Open-Meteo API",
    ],
    diagramKey: "fasalmitra",

    demoUrl: "https://fasalmitra-ai-t778.onrender.com/",
    videoUrl: null,
    repoUrl: "https://github.com/Rite9717/FASALMITRA-AI",

    caseStudy: {
      problem:
        "Crop prices vary sharply across nearby mandis, and checking raw headline rates ignores transport costs, market fees, and post-harvest spoilage risk—making sell-or-hold decisions hard for farmers using a phone.",
      built: [
        "Built a mandi-ranking engine deducting transport and market fees across 37,571+ AGMARKNET records with daily OGD API sync stored in Parquet.",
        "Engineered a 49-feature ML price pipeline (1.84 Rs/kg MAE, 79.34% coverage) and a Random Forest spoilage guard powered by live Open-Meteo weather data.",
        "Integrated a multilingual Lyzr + LiveKit WebRTC voice and chat assistant with decision persistence and 57+ automated tests.",
      ],
      hardDecision: {
        title: "Ranking by net return with interpretable Rs/kg MAE rather than raw headline price",
        why: "Headline mandi rates mislead when distance and market fees eat the margin. Deducting transport and fees directly in the ranking engine—and tracking forecast error in Rs/kg alongside coverage (79.34%)—kept recommendations grounded and auditable.",
      },
      result:
        "Delivered an end-to-end decision platform covering 37,571+ AGMARKNET records with 1.84 Rs/kg MAE, 79.34% prediction coverage, live Open-Meteo spoilage checks, multilingual WebRTC voice/chat assistance, and 57+ passing tests.",
    },
  },
  {
    id: "syntra",
    order: 2,
    title: "SYNTRA",
    subtitle: "Secure Internal Messaging & Communication Platform",
    tagline:
      "Self-hosted Spring Boot and React platform combining private mail, real-time WebSocket chat, Kafka, Redis, and a FastAPI AI triage agent.",
    summary:
      "Supports private mail and live WebSocket rooms with JWT/RBAC access control, Kafka-based message fan-out, Redis presence and unread-state tracking, and a FastAPI AI agent for priority triage and summaries with Prometheus/Grafana monitoring.",
    accent: "lilac",
    badge: "Backend + Streaming",
    highlightMetric: "Spring Boot · Kafka · Redis · FastAPI AI",
    tags: [
      "Spring Boot",
      "React",
      "FastAPI",
      "JWT",
      "WebSocket",
      "Kafka",
      "Redis",
      "MySQL",
      "Docker",
      "Nginx",
    ],
    diagramKey: "syntra",

    demoUrl: null,
    videoUrl: null,
    repoUrl: "https://github.com/Rite9717/SYNTRA",

    caseStudy: {
      problem:
        "Internal team messaging breaks down when private mail, live chat, presence tracking, and access control are tightly coupled—while high message volume leaves teams digging through threads for urgent items.",
      built: [
        "Built a self-hosted Spring Boot and React communication platform supporting both private mail and real-time WebSocket chat behind Nginx and Docker.",
        "Implemented JWT/RBAC authorization, Kafka-based message fan-out, and Redis for live presence and unread-state tracking backed by MySQL.",
        "Added a FastAPI AI agent for priority triage and thread summaries, instrumented with Prometheus and Grafana monitoring.",
      ],
      hardDecision: {
        title: "Splitting Kafka fan-out from Redis presence and MySQL persistence",
        why: "Routing broadcast events through Kafka while keeping presence/unread counters in Redis and durable messages in MySQL prevents slow consumers from stalling active WebSocket rooms and keeps permission checks predictable.",
      },
      result:
        "Produced a self-hosted, containerized internal messaging stack combining real-time WebSocket chat, private mail, JWT/RBAC boundaries, automated AI triage and summaries, and live Prometheus/Grafana observability.",
    },
  },
  {
    id: "sentinel",
    order: 3,
    title: "Sentinel Platform",
    subtitle: "Agentic AI-Based Cloud Monitoring & Incident Management System",
    tagline:
      "Distributed Spring Boot monitoring with real-time health checks, anomaly pipelines, and FastAPI + SambaNova LLM root-cause diagnostics.",
    summary:
      "Tracks instance health and automated state transitions across 20+ REST APIs with MetricSnapshot/MetricAnomaly telemetry pipelines, triggering a FastAPI + SambaNova LLM service for automated root-cause diagnostics and remediation steps.",
    accent: "mint",
    badge: "Reliability + AI",
    highlightMetric: "20+ REST APIs · Prometheus · SambaNova LLM",
    tags: [
      "Java",
      "Spring Boot",
      "Python",
      "FastAPI",
      "MySQL",
      "Prometheus",
      "LLMs",
      "Git",
    ],
    diagramKey: "sentinel",

    demoUrl: null,
    videoUrl: null,
    repoUrl: "https://github.com/Rite9717/Sentinal-As-Microservice",

    caseStudy: {
      problem:
        "Health-check alerts tell on-call engineers that an instance changed state, not why. Stitching together raw telemetry snapshots and anomalies under pressure slows down incident triage and remediation.",
      built: [
        "Built a distributed Spring Boot monitoring system with real-time instance health checks and automated incident state transitions.",
        "Implemented MetricSnapshot and MetricAnomaly telemetry pipelines and 20+ REST APIs backed by MySQL and Prometheus.",
        "Developed a FastAPI + SambaNova LLM service that generates automated root-cause diagnostics and actionable remediation steps.",
      ],
      hardDecision: {
        title: "Running deterministic anomaly pipelines before invoking the SambaNova LLM",
        why: "Calling an LLM on every raw metric snapshot adds latency, cost, and noise. Gating diagnostics behind structured MetricSnapshot/MetricAnomaly state transitions ensures reliable alerting even without the LLM and gives the model cleaner incident context.",
      },
      result:
        "Connected real-time instance health checks, automated state transitions, and 20+ telemetry REST APIs into a single incident workflow that turns detected anomalies into structured root-cause diagnostics and remediation steps.",
    },
  },
  {
    id: "moviedex",
    order: 4,
    title: "MovieDex",
    subtitle: "Movie Discovery Dashboard & Adaptive HLS Cinema Player",
    tagline:
      "TMDB-powered movie discovery hub with multi-page catalog browsing, rich detail views, a saved watchlist, and an adaptive HLS (.m3u8) streaming studio.",
    summary:
      "Combines Discover, Popular, Top Rated, and Upcoming feeds with instant search, genre filters, sorting, grid/list toggle, theme switching, financial/ROI detail pages, and a dedicated adaptive HLS player supporting custom .m3u8 streams.",
    accent: "cream",
    badge: "Frontend + Streaming",
    highlightMetric: "TMDB Catalog · Adaptive HLS (.m3u8) · Live",
    tags: [
      "TMDB API",
      "HLS (.m3u8)",
      "Watchlist",
      "Search & Filters",
      "Dark / Light Mode",
      "Cloudflare Pages",
    ],
    diagramKey: "moviedex",

    demoUrl: "https://moviedex-gh.pages.dev/",
    videoUrl: null,
    repoUrl: "https://github.com/Rite9717/MovieDex",

    caseStudy: {
      problem:
        "Movie discovery apps often scatter ratings, trailers, box-office context, and streaming playback across separate tools—making browsing and tracking titles clunky.",
      built: [
        "Built multi-route catalog browsing (Discover, Popular, Top Rated, Upcoming) powered by TMDB data with live search (/ shortcut), genre filters, sorting, grid/list toggle, pagination, and summary metrics.",
        "Added dedicated movie detail pages displaying trailers, cast, studios, similar recommendations, IMDb/share links, and budget vs. revenue ROI breakdowns.",
        "Implemented a persistent Watchlist view, dark/light theme switching, and a dedicated Adaptive HLS (.m3u8) player supporting built-in and custom stream URLs.",
      ],
      hardDecision: {
        title: "Separating catalog discovery routes from the dedicated HLS streaming studio",
        why: "Keeping browsing fast across paginated TMDB feeds while isolating video playback in its own /movie/watch studio lets users switch streams or load custom .m3u8 manifests without bloating catalog views.",
      },
      result:
        "Shipped live on Cloudflare Pages with responsive dark/light themes, multi-page TMDB catalog filtering, stateful watchlist tracking, rich movie metadata views, and working adaptive HLS playback.",
    },
  },
];
