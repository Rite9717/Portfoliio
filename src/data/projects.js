/**
 * Single source of truth for all project cards and case studies.
 *
 * All project titles and diagrams are verified against their live apps and repos.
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
    id: "sentinal",
    order: 3,
    title: "Sentinal",
    subtitle: "Microservice Cloud Monitoring, Incident & Safe AWS Remediation Platform",
    tagline:
      "Eight-service architecture (6 Java 21 / Spring Boot 3.5 services, FastAPI Advisory, React 19 Operator Console) behind an API Gateway with approval-gated AWS SSM remediation.",
    summary:
      "Routes all operator traffic through a WebFlux API Gateway into isolated auth, instance, monitoring, incident, remediation, and FastAPI AI services. Three consecutive Prometheus failures trigger an incident and remediation task gated by operator approval, a kill switch, immutable audit logs, and post-action verification.",
    accent: "mint",
    badge: "Microservices + AWS",
    highlightMetric: "6 Spring Services · FastAPI · AWS STS/SSM · 5 MySQL DBs",
    tags: [
      "Java 21",
      "Spring Boot 3.5",
      "Spring Cloud Gateway",
      "FastAPI",
      "MySQL 8.4",
      "AWS SSM / SQS",
      "Prometheus",
      "React 19",
    ],
    diagramKey: "sentinel",

    demoUrl: null,
    videoUrl: null,
    repoUrl: "https://github.com/Rite9717/Sentinal-As-Microservice",

    caseStudy: {
      problem:
        "Monitoring tools that automatically run shell fixes from an LLM are risky in production, while manual alerting forces operators to juggle instance checks, failure snapshots, IAM checks, and post-restart verification across disconnected tools.",
      built: [
        "Split the platform into 8 services behind api-gateway (:8080, Spring Cloud Gateway WebFlux) with JWT validation, X-Correlation-ID propagation, and external blocking of /api/*/internal/** — exposing only the gateway and React 19 Operator Console (:3000).",
        "Built 5 domain Spring Boot services backed by 5 isolated MySQL 8.4 Flyway schemas: auth (:8081), instance (:8082, EC2/IAM/policy allowlists), monitoring (:8083, 15s Prometheus polling & WebSocket), incident (:8084, beforeEvidence snapshots), and remediation (:8085, approval gate + append-only remediation_step audit triggers).",
        "Added Python FastAPI Sentinal Advisory (:8000) with deterministic planning and optional OpenAI gpt-4o-mini summary rewrites (off by default), plus AWS STS/SSM execution for RESTART_SYSTEMD_SERVICE, HTTP or transactional Outbox → SQS (+DLQ / LocalStack) dispatch, Prometheus scraping, and optional OpenTelemetry tracing.",
      ],
      hardDecision: {
        title: "Keeping AI advisory strictly allowlisted and remediation deterministically gated",
        why: "Instead of letting an LLM invent shell commands or target hosts, monitoring requires 3 consecutive failed checks before firing, remediation enforces WAITING_APPROVAL + REMEDIATION_EXECUTION_ENABLED kill switch + 1 active task per instance/runbook, AWS SSM executes only allowlisted RESTART_SYSTEMD_SERVICE steps, and a scheduler verifies 3 consecutive healthy checks within 300 seconds.",
      },
      result:
        "Delivered a fault-isolated microservice platform with strict service boundaries, 5 isolated MySQL schemas, immutable MySQL audit triggers, safe approval-gated AWS SSM remediation with 15s stabilization and 3x healthy-check verification, and optional SQS/LocalStack and OpenTelemetry overlays.",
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
