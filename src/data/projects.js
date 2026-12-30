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
    subtitle: "Kolar Tomato Market & Post-Harvest Decision Assistant",
    tagline:
      "Net-realisation mandi comparison, 49-feature gated forecast pipeline (1.84 Rs/kg MAE, 79.34% coverage), live Open-Meteo ripening checks, and EN/KN/HI LiveKit voice assistant.",
    summary:
      "Compares Kolar-district tomato markets on net realisation (deducting transport, handling, fees, and holding risk) over 37,510+ AGMARKNET records stored in Parquet. Pairs a strict baseline-gated forecast with live Open-Meteo weather, a Random Forest ripening classifier, and a multilingual Lyzr + LiveKit WebRTC voice agent.",
    accent: "lime",
    badge: "ML + Voice AI",
    highlightMetric: "37,510+ rows · 1.84 MAE · 79.34% cov · 17 test suites",
    tags: [
      "Python 3.13",
      "FastAPI",
      "React 19",
      "Scikit-learn",
      "Parquet",
      "LiveKit",
      "Lyzr AI",
      "Open-Meteo API",
    ],
    diagramKey: "fasalmitra",

    demoUrl: "https://fasalmitra-ai-t778.onrender.com/",
    videoUrl: null,
    repoUrl: "https://github.com/Rite9717/FASALMITRA-AI",

    caseStudy: {
      problem:
        "Tomato farmers in Kolar district compare nearby mandis using dated headline quotes that hide transport, loading, fee deductions, and post-harvest spoilage risk—and unknown costs often get ignored when comparing markets on a phone.",
      built: [
        "Built a file-backed FastAPI + Pandas/Parquet pipeline (37,510+ AGMARKNET rows from 2002–2026) with incremental data.gov.in OGD background sync, market-alias grouping, freshness tags (recent/delayed/stale), and deterministic net-realisation math that never silently assumes unknown costs are ₹0.",
        "Engineered 49 strictly causal lag/rolling/spread/regime features and evaluated HistGradientBoostingRegressor against baselines (train 21,750 / val 4,658 / test 4,666), plus a 10-feature Random Forest ripening classifier (rf_ripening_nhb_weather_v2, NHB surrogate labels) driven by live 4-day Open-Meteo weather with median fallback.",
        "Shipped an 8-page React 19 SPA in English, Kannada, and Hindi featuring a manual 4-step flow, a LiveKit WebRTC + Lyzr Studio voice agent with live transcript slot extraction, Lyzr Manager Agent chat, JSON-persisted decisions, consent-gated demo quotes, and 14 pytest + 3 Node test suites.",
      ],
      hardDecision: {
        title: "Enforcing a strict 'Do No Harm' gate that rejected the ML price model",
        why: "The candidate HistGradientBoostingRegressor scored 1.8451 Rs/kg MAE vs. the last-observation baseline's 1.8447 Rs/kg MAE. Instead of shipping extra complexity for zero gain, the production gate requires >=1% MAE improvement—so it serves baseline_only with an 80% empirical band (79.34% test coverage) and keeps the ripening model clearly labeled as NHB weather-surrogate guidance.",
      },
      result:
        "Delivered an honest, fully tested decision assistant (14 pytest + 3 Node test suites, zero SQL DB overhead) serving EN/KN/HI web and LiveKit voice flows, real AGMARKNET + Open-Meteo data, net-of-fee rankings, and transparent uncertainty bands.",
    },
  },
  {
    id: "syntra",
    order: 2,
    title: "SYNTRA",
    subtitle: "Self-Hosted Internal Mail, Real-Time Chat & AI Agent",
    tagline:
      "Single-host Spring Boot 3.5, React 19, Kafka (KRaft), Redis, MySQL 8.4, and FastAPI AI agent behind Nginx with Prometheus/Grafana delivery monitoring.",
    summary:
      "Self-hosted internal workspace where admins provision every account. Combines DB-backed private mail, STOMP/WebSocket chat fanned out through Kafka 3.8 KRaft (with direct STOMP fallback), Redis presence/unread counters, a FastAPI AI agent with dual rule fallbacks, and 60s anomaly snapshots.",
    accent: "lilac",
    badge: "Backend + Streaming",
    highlightMetric: "Spring Boot 3.5 · Kafka KRaft · Redis · FastAPI AI",
    tags: [
      "Java 17",
      "Spring Boot 3.5",
      "React 19",
      "FastAPI",
      "Kafka KRaft",
      "Redis 7",
      "MySQL 8.4",
      "Nginx",
      "Docker",
      "Prometheus",
    ],
    diagramKey: "syntra",

    demoUrl: null,
    videoUrl: null,
    repoUrl: "https://github.com/Rite9717/SYNTRA",

    caseStudy: {
      problem:
        "Small teams wanting self-hosted internal mail and real-time chat often end up juggling SMTP servers, external SaaS chat, and fragile bots—with no single RBAC boundary or visibility when message delivery degrades.",
      built: [
        "Built a containerized Nginx (:80) + React 19 SPA + single Spring Boot 3.5.7 (syntra-api :8080) workspace with admin-only onboarding, BCrypt + HS256 JWT (24h), stateless ROLE_ADMIN/ROLE_USER RBAC, and DB-backed private mail with threads, folders, and disk attachments (10 MB limit).",
        "Wired SockJS + STOMP WebSocket chat through Kafka 3.8.1 single-node KRaft (topic syntra.chat with per-instance consumer groups) while storing messages in MySQL 8.4 and using Redis 7 strictly for 45s presence TTLs and unread room counts.",
        "Added a Python FastAPI agent (syntra-ai :8000) for /priority, /summarize, /draft, and /ask (plain httpx + optional gpt-4o-mini over recent room messages), scraped by Prometheus v2.55 + Grafana 11.3 alongside a 60s AnomalyScheduler opening MySQL Incident records on delivery drops or auth spikes.",
      ],
      hardDecision: {
        title: "Single Spring Boot process with dual graceful fallbacks instead of extra brokers",
        why: "Keeping mail, STOMP chat, and anomaly scheduling in one Spring Boot process with Kafka KRaft (no Zookeeper) keeps self-hosting practical on a single t3.medium EC2 node. Falling back directly to SimpMessagingTemplate if Kafka fails—and to deterministic rules if syntra-ai or the LLM API is down—keeps core chat and mail available.",
      },
      result:
        "Shipped a complete self-hosted Docker Compose + Kubernetes-ready platform with admin-controlled JWT/RBAC access, Kafka-backed room fan-out, Redis presence/unread tracking, resilient AI triage/summarization, and live Prometheus/Grafana observability.",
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
