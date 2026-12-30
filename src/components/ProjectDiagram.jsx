/**
 * Clean, high-contrast architecture diagrams for each project.
 * Updated to reflect exact stack and pipelines from Ritesh Kumar's resume.
 */
export default function ProjectDiagram({ diagramKey, compact = false }) {
  const heightClass = compact
    ? "block aspect-[600/260] w-full"
    : "block w-full h-auto";

  if (diagramKey === "fasalmitra") {
    return (
      <svg
        viewBox="0 0 600 260"
        preserveAspectRatio="xMidYMid slice"
        className={heightClass}
        role="img"
        aria-label="FasalMitra AI pipeline: 37,571+ AGMARKNET records with daily OGD sync and Open-Meteo weather feed a 49-feature ML price pipeline (1.84 Rs/kg MAE, 79.34% coverage) and Random Forest spoilage guard, serving Mandi Ranking and a multilingual Lyzr + LiveKit WebRTC voice assistant."
      >
        <defs>
          <marker
            id="arrow-fm"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 1L10 5L0 9z" fill="#111111" />
          </marker>
        </defs>
        <rect width="600" height="260" fill="#F3F9C6" />
        <g stroke="rgba(17,17,17,0.06)" strokeWidth="1">
          <line x1="0" y1="65" x2="600" y2="65" />
          <line x1="0" y1="130" x2="600" y2="130" />
          <line x1="0" y1="195" x2="600" y2="195" />
          <line x1="150" y1="0" x2="150" y2="260" />
          <line x1="300" y1="0" x2="300" y2="260" />
          <line x1="450" y1="0" x2="450" y2="260" />
        </g>

        {/* Data Sources */}
        <g>
          <rect x="24" y="48" width="136" height="72" rx="10" fill="#111111" />
          <rect x="20" y="44" width="136" height="72" rx="10" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
          <text x="88" y="69" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700" fill="#111111">AGMARKNET + OGD</text>
          <text x="88" y="88" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="12.5" fontWeight="700" fill="#111111">37,571+ records</text>
          <text x="88" y="105" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10" fill="#555550">Daily sync · Parquet</text>
        </g>
        <g>
          <rect x="24" y="148" width="136" height="64" rx="10" fill="#111111" />
          <rect x="20" y="144" width="136" height="64" rx="10" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
          <text x="88" y="170" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700" fill="#111111">OPEN-METEO API</text>
          <text x="88" y="191" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10.5" fill="#555550">Live weather feeds</text>
        </g>

        <line x1="156" y1="80" x2="196" y2="108" stroke="#111111" strokeWidth="2.5" markerEnd="url(#arrow-fm)" />
        <line x1="156" y1="176" x2="196" y2="150" stroke="#111111" strokeWidth="2.5" markerEnd="url(#arrow-fm)" />

        {/* ML Engine */}
        <g>
          <rect x="204" y="54" width="166" height="152" rx="12" fill="#111111" />
          <rect x="200" y="50" width="166" height="152" rx="12" fill="#E7F48C" stroke="#111111" strokeWidth="2.5" />
          <text x="283" y="76" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700" fill="#111111">FASTAPI + ML CORE</text>
          <rect x="214" y="88" width="138" height="44" rx="6" fill="#C4A1FF" stroke="#111111" strokeWidth="2" />
          <text x="283" y="106" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="700" fill="#111111">49-Feature Price ML</text>
          <text x="283" y="122" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700" fill="#111111">1.84 Rs/kg · 79.34% cov</text>
          <rect x="214" y="142" width="138" height="44" rx="6" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
          <text x="283" y="160" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="700" fill="#111111">RF Spoilage Guard</text>
          <text x="283" y="176" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10" fill="#555550">Net-of-fee ranking</text>
        </g>

        <line x1="366" y1="100" x2="408" y2="76" stroke="#111111" strokeWidth="2.5" markerEnd="url(#arrow-fm)" />
        <line x1="366" y1="152" x2="408" y2="178" stroke="#111111" strokeWidth="2.5" markerEnd="url(#arrow-fm)" />

        {/* Outputs */}
        <g>
          <rect x="418" y="46" width="160" height="68" rx="10" fill="#111111" />
          <rect x="414" y="42" width="160" height="68" rx="10" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
          <text x="494" y="70" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="12.5" fontWeight="700" fill="#111111">Mandi Ranking UI</text>
          <text x="494" y="90" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10.5" fill="#555550">Fees &amp; transport deducted</text>
        </g>

        <g>
          <rect x="418" y="148" width="160" height="72" rx="10" fill="#111111" />
          <rect x="414" y="144" width="160" height="72" rx="10" fill="#B9F5C9" stroke="#111111" strokeWidth="2.5" />
          <text x="494" y="172" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="12.5" fontWeight="700" fill="#111111">Lyzr + LiveKit AI</text>
          <text x="494" y="191" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#1F3B27">Multilingual WebRTC</text>
          <text x="494" y="206" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="9.5" fill="#1F3B27">57+ automated tests</text>
        </g>
      </svg>
    );
  }

  if (diagramKey === "syntra") {
    return (
      <svg
        viewBox="0 0 600 260"
        preserveAspectRatio="xMidYMid slice"
        className={heightClass}
        role="img"
        aria-label="SYNTRA architecture: React clients connect via Nginx to Spring Boot with JWT/RBAC, WebSocket chat, and private mail, backed by Apache Kafka fan-out, Redis presence/unread state, MySQL, and a FastAPI AI triage agent monitored by Prometheus and Grafana."
      >
        <defs>
          <marker
            id="arrow-sy"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 1L10 5L0 9z" fill="#111111" />
          </marker>
        </defs>
        <rect width="600" height="260" fill="#EAE0FF" />
        <g stroke="rgba(17,17,17,0.06)" strokeWidth="1">
          <line x1="0" y1="65" x2="600" y2="65" />
          <line x1="0" y1="130" x2="600" y2="130" />
          <line x1="0" y1="195" x2="600" y2="195" />
          <line x1="150" y1="0" x2="150" y2="260" />
          <line x1="300" y1="0" x2="300" y2="260" />
          <line x1="450" y1="0" x2="450" y2="260" />
        </g>

        {/* Clients */}
        <g>
          <rect x="24" y="84" width="122" height="92" rx="10" fill="#111111" />
          <rect x="20" y="80" width="122" height="92" rx="10" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
          <text x="81" y="109" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="12.5" fontWeight="700" fill="#111111">React + Nginx</text>
          <text x="81" y="129" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#555550">WebSocket Chat</text>
          <text x="81" y="146" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10.5" fill="#555550">&amp; Private Mail</text>
          <text x="81" y="162" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#666">Docker self-hosted</text>
        </g>

        <line x1="142" y1="126" x2="178" y2="126" stroke="#111111" strokeWidth="2.5" markerEnd="url(#arrow-sy)" />

        {/* Spring Boot Auth */}
        <g>
          <rect x="188" y="68" width="142" height="124" rx="12" fill="#111111" />
          <rect x="184" y="64" width="142" height="124" rx="12" fill="#E7F48C" stroke="#111111" strokeWidth="2.5" />
          <text x="255" y="92" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700" fill="#111111">SPRING BOOT</text>
          <text x="255" y="116" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="13.5" fontWeight="700" fill="#111111">JWT + RBAC</text>
          <text x="255" y="138" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10.5" fill="#333330">Room permissions</text>
          <text x="255" y="155" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#333330">MySQL persistence</text>
          <text x="255" y="173" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#555550">Prom / Grafana</text>
        </g>

        <line x1="326" y1="90" x2="372" y2="56" stroke="#111111" strokeWidth="2.5" markerEnd="url(#arrow-sy)" />
        <line x1="326" y1="126" x2="372" y2="126" stroke="#111111" strokeWidth="2.5" markerEnd="url(#arrow-sy)" />
        <line x1="326" y1="164" x2="372" y2="196" stroke="#111111" strokeWidth="2.5" markerEnd="url(#arrow-sy)" />

        {/* Kafka */}
        <g>
          <rect x="382" y="26" width="194" height="58" rx="10" fill="#111111" />
          <rect x="378" y="22" width="194" height="58" rx="10" fill="#C4A1FF" stroke="#111111" strokeWidth="2.5" />
          <text x="475" y="48" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="12.5" fontWeight="700" fill="#111111">Apache Kafka</text>
          <text x="475" y="66" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#221933">Message fan-out topics</text>
        </g>

        {/* Redis */}
        <g>
          <rect x="382" y="101" width="194" height="58" rx="10" fill="#111111" />
          <rect x="378" y="97" width="194" height="58" rx="10" fill="#B9F5C9" stroke="#111111" strokeWidth="2.5" />
          <text x="475" y="123" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="12.5" fontWeight="700" fill="#111111">Redis Store</text>
          <text x="475" y="141" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#1F3B27">Presence &amp; unread state</text>
        </g>

        {/* FastAPI AI Agent */}
        <g>
          <rect x="382" y="176" width="194" height="58" rx="10" fill="#111111" />
          <rect x="378" y="172" width="194" height="58" rx="10" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
          <text x="475" y="198" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="12.5" fontWeight="700" fill="#111111">FastAPI AI Agent</text>
          <text x="475" y="216" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10.5" fill="#555550">Priority triage &amp; summaries</text>
        </g>
      </svg>
    );
  }

  if (diagramKey === "moviedex") {
    return (
      <svg
        viewBox="0 0 600 260"
        preserveAspectRatio="xMidYMid slice"
        className={heightClass}
        role="img"
        aria-label="MovieDex architecture: TMDB catalog feeds power Discover, Popular, Top Rated, and Upcoming views with search, filters, sorting, and movie detail pages, alongside a persistent Watchlist and a dedicated Adaptive HLS (.m3u8) streaming player."
      >
        <defs>
          <marker
            id="arrow-md"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 1L10 5L0 9z" fill="#111111" />
          </marker>
        </defs>
        <rect width="600" height="260" fill="#F2EDE2" />
        <g stroke="rgba(17,17,17,0.06)" strokeWidth="1">
          <line x1="0" y1="65" x2="600" y2="65" />
          <line x1="0" y1="130" x2="600" y2="130" />
          <line x1="0" y1="195" x2="600" y2="195" />
          <line x1="150" y1="0" x2="150" y2="260" />
          <line x1="300" y1="0" x2="300" y2="260" />
          <line x1="450" y1="0" x2="450" y2="260" />
        </g>

        {/* Data Sources */}
        <g>
          <rect x="24" y="48" width="136" height="70" rx="10" fill="#111111" />
          <rect x="20" y="44" width="136" height="70" rx="10" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
          <text x="88" y="70" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700" fill="#111111">TMDB API</text>
          <text x="88" y="90" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="700" fill="#111111">5.0K+ Titles</text>
          <text x="88" y="105" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="9.5" fill="#555550">Ratings · Cast · ROI</text>
        </g>
        <g>
          <rect x="24" y="148" width="136" height="66" rx="10" fill="#111111" />
          <rect x="20" y="144" width="136" height="66" rx="10" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
          <text x="88" y="170" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700" fill="#111111">HLS STREAMS</text>
          <text x="88" y="191" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10.5" fill="#555550">.m3u8 manifest URLs</text>
        </g>

        <line x1="156" y1="80" x2="196" y2="108" stroke="#111111" strokeWidth="2.5" markerEnd="url(#arrow-md)" />
        <line x1="156" y1="178" x2="196" y2="152" stroke="#111111" strokeWidth="2.5" markerEnd="url(#arrow-md)" />

        {/* Hub */}
        <g>
          <rect x="204" y="54" width="166" height="152" rx="12" fill="#111111" />
          <rect x="200" y="50" width="166" height="152" rx="12" fill="#C4A1FF" stroke="#111111" strokeWidth="2.5" />
          <text x="283" y="76" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700" fill="#111111">MOVIEDEX HUB</text>
          <rect x="214" y="88" width="138" height="44" rx="6" fill="#E7F48C" stroke="#111111" strokeWidth="2" />
          <text x="283" y="106" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="700" fill="#111111">Search &amp; Filters</text>
          <text x="283" y="122" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#111111">Grid / List · Sort</text>
          <rect x="214" y="142" width="138" height="44" rx="6" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
          <text x="283" y="160" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="700" fill="#111111">Watchlist State</text>
          <text x="283" y="176" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10" fill="#555550">Dark / Light theme</text>
        </g>

        <line x1="366" y1="100" x2="408" y2="76" stroke="#111111" strokeWidth="2.5" markerEnd="url(#arrow-md)" />
        <line x1="366" y1="152" x2="408" y2="178" stroke="#111111" strokeWidth="2.5" markerEnd="url(#arrow-md)" />

        {/* Outputs */}
        <g>
          <rect x="418" y="46" width="160" height="68" rx="10" fill="#111111" />
          <rect x="414" y="42" width="160" height="68" rx="10" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
          <text x="494" y="70" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="12.5" fontWeight="700" fill="#111111">Detail &amp; ROI View</text>
          <text x="494" y="90" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10.5" fill="#555550">Trailers · Cast · Similar</text>
        </g>

        <g>
          <rect x="418" y="148" width="160" height="72" rx="10" fill="#111111" />
          <rect x="414" y="144" width="160" height="72" rx="10" fill="#B9F5C9" stroke="#111111" strokeWidth="2.5" />
          <text x="494" y="172" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="12.5" fontWeight="700" fill="#111111">HLS Studio Player</text>
          <text x="494" y="191" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#1F3B27">Adaptive playback</text>
          <text x="494" y="206" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="9.5" fill="#1F3B27">Custom stream URL</text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 600 260"
      preserveAspectRatio="xMidYMid slice"
      className={heightClass}
      role="img"
      aria-label="Sentinal microservice architecture: React Operator Console talks exclusively to API Gateway (:8080) with JWT and correlation ID, routing to auth (:8081), instance (:8082), monitoring (:8083), incident (:8084), remediation (:8085), and Python FastAPI ai-service (:8000). After 3 failed Prometheus health checks, monitoring dispatches to incident and remediation (via HTTP or Outbox/SQS). Remediation requires approval and a kill switch before executing deterministic AWS STS/SSM restarts and verifying 3 healthy checks, backed by 5 isolated MySQL 8.4 schemas and Prometheus scraping."
    >
      <defs>
        <marker
          id="arrow-se"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M0 1L10 5L0 9z" fill="#111111" />
        </marker>
      </defs>
      <rect width="600" height="260" fill="#DEFAE5" />
      <g stroke="rgba(17,17,17,0.06)" strokeWidth="1">
        <line x1="0" y1="65" x2="600" y2="65" />
        <line x1="0" y1="130" x2="600" y2="130" />
        <line x1="0" y1="195" x2="600" y2="195" />
        <line x1="150" y1="0" x2="150" y2="260" />
        <line x1="300" y1="0" x2="300" y2="260" />
        <line x1="450" y1="0" x2="450" y2="260" />
      </g>

      {/* Left Column: Ingress */}
      <g>
        <rect x="20" y="34" width="110" height="58" rx="9" fill="#111111" />
        <rect x="17" y="31" width="110" height="58" rx="9" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />
        <text x="72" y="54" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="700" fill="#111111">Operator UI</text>
        <text x="72" y="69" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.8" fill="#555550">React 19 :3000</text>
        <text x="72" y="81" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8.5" fill="#555550">JWT in memory</text>
      </g>

      <line x1="72" y1="89" x2="72" y2="112" stroke="#111111" strokeWidth="2.2" markerEnd="url(#arrow-se)" />

      <g>
        <rect x="20" y="118" width="110" height="84" rx="9" fill="#111111" />
        <rect x="17" y="115" width="110" height="84" rx="9" fill="#E7F48C" stroke="#111111" strokeWidth="2.2" />
        <text x="72" y="138" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="700" fill="#111111">API Gateway</text>
        <text x="72" y="153" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.8" fontWeight="700" fill="#111111">WebFlux :8080</text>
        <text x="72" y="168" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8.5" fill="#2F2E2B">JWT + X-Corr-ID</text>
        <text x="72" y="180" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8.5" fill="#2F2E2B">Blocks /internal/**</text>
        <text x="72" y="192" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7.8" fill="#44433E">Static routes</text>
      </g>

      {/* Gateway -> Services container */}
      <line x1="127" y1="156" x2="148" y2="156" stroke="#111111" strokeWidth="2.2" markerEnd="url(#arrow-se)" />

      {/* Center Container: 5 Spring Services + FastAPI AI */}
      <rect x="155" y="20" width="290" height="178" rx="12" fill="rgba(255,255,255,0.68)" stroke="#111111" strokeWidth="2" strokeDasharray="5 4" />
      <text x="167" y="36" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700" fill="#111111">SPRING BOOT 3.5 (JAVA 21) + FASTAPI</text>

      {/* Row 1: auth, instance, monitoring */}
      <g>
        <rect x="167" y="48" width="82" height="52" rx="7" fill="#111111" />
        <rect x="165" y="46" width="82" height="52" rx="7" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
        <text x="206" y="65" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="10.5" fontWeight="700" fill="#111111">auth</text>
        <text x="206" y="79" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#555550">:8081 · JWT</text>
        <text x="206" y="90" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="7.8" fill="#555550">OAuth2 / HS256</text>
      </g>

      <g>
        <rect x="259" y="48" width="82" height="52" rx="7" fill="#111111" />
        <rect x="257" y="46" width="82" height="52" rx="7" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
        <text x="298" y="65" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="10.5" fontWeight="700" fill="#111111">instance</text>
        <text x="298" y="79" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#555550">:8082 · EC2</text>
        <text x="298" y="90" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="7.8" fill="#555550">Policy / Allowlist</text>
      </g>

      <g>
        <rect x="351" y="48" width="82" height="52" rx="7" fill="#111111" />
        <rect x="349" y="46" width="82" height="52" rx="7" fill="#E7F48C" stroke="#111111" strokeWidth="2" />
        <text x="390" y="65" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="10.5" fontWeight="700" fill="#111111">monitoring</text>
        <text x="390" y="79" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#2F2E2B">:8083 · WS</text>
        <text x="390" y="90" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="7.8" fill="#2F2E2B">3x fail → fire</text>
      </g>

      {/* Arrows Row 1 -> Row 2 (monitoring -> incident & remediation) */}
      <path d="M372 98 L372 112 L206 112 L206 121" fill="none" stroke="#111111" strokeWidth="1.8" markerEnd="url(#arrow-se)" />
      <path d="M390 98 L390 112 L298 112 L298 121" fill="none" stroke="#111111" strokeWidth="1.8" markerEnd="url(#arrow-se)" />

      {/* Row 2: incident, remediation, ai-service */}
      <g>
        <rect x="167" y="128" width="82" height="56" rx="7" fill="#111111" />
        <rect x="165" y="126" width="82" height="56" rx="7" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
        <text x="206" y="145" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="10.5" fontWeight="700" fill="#111111">incident</text>
        <text x="206" y="159" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#555550">:8084 · WS</text>
        <text x="206" y="172" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="7.7" fill="#555550">beforeEvidence</text>
      </g>

      <g>
        <rect x="259" y="128" width="82" height="56" rx="7" fill="#111111" />
        <rect x="257" y="126" width="82" height="56" rx="7" fill="#C4A1FF" stroke="#111111" strokeWidth="2" />
        <text x="298" y="145" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="10.5" fontWeight="700" fill="#111111">remediation</text>
        <text x="298" y="159" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#221933">:8085 · Gate</text>
        <text x="298" y="172" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="7.7" fill="#221933">Approval + Audit</text>
      </g>

      <g>
        <rect x="351" y="128" width="82" height="56" rx="7" fill="#111111" />
        <rect x="349" y="126" width="82" height="56" rx="7" fill="#B9F5C9" stroke="#111111" strokeWidth="2" />
        <text x="390" y="145" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="10.5" fontWeight="700" fill="#111111">ai-service</text>
        <text x="390" y="159" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#1F3B27">FastAPI :8000</text>
        <text x="390" y="172" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="7.6" fill="#1F3B27">Advisor / 4o-mini</text>
      </g>

      {/* remediation <-> ai-service */}
      <line x1="340" y1="154" x2="348" y2="154" stroke="#111111" strokeWidth="1.6" markerEnd="url(#arrow-se)" />

      {/* incident -> remediation link */}
      <line x1="247" y1="154" x2="255" y2="154" stroke="#111111" strokeWidth="1.6" markerEnd="url(#arrow-se)" />

      {/* Right Column: AWS Execution & Dispatch */}
      <line x1="445" y1="154" x2="466" y2="154" stroke="#111111" strokeWidth="2.2" markerEnd="url(#arrow-se)" />
      <line x1="445" y1="72" x2="466" y2="72" stroke="#111111" strokeWidth="2.2" markerEnd="url(#arrow-se)" />

      <g>
        <rect x="473" y="34" width="110" height="66" rx="9" fill="#111111" />
        <rect x="470" y="31" width="110" height="66" rx="9" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />
        <text x="525" y="53" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11" fontWeight="700" fill="#111111">Prometheus</text>
        <text x="525" y="68" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.3" fill="#555550">v3.5 · 15s scrape</text>
        <text x="525" y="81" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8" fill="#555550">/actuator/prom</text>
        <text x="525" y="91" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="7.6" fill="#666">Optional OTel</text>
      </g>

      <g>
        <rect x="473" y="118" width="110" height="80" rx="9" fill="#111111" />
        <rect x="470" y="115" width="110" height="80" rx="9" fill="#E7F48C" stroke="#111111" strokeWidth="2.2" />
        <text x="525" y="137" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11" fontWeight="700" fill="#111111">AWS STS / SSM</text>
        <text x="525" y="152" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700" fill="#111111">RESTART_SYSTEMD</text>
        <text x="525" y="166" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8" fill="#2F2E2B">Kill-switch gated</text>
        <text x="525" y="179" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8" fill="#2F2E2B">Verify 3x healthy</text>
        <text x="525" y="190" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7.6" fill="#44433E">300s timeout</text>
      </g>

      {/* Bottom Data Bar: MySQL 8.4 + Outbox/SQS */}
      <g>
        <rect x="20" y="213" width="268" height="32" rx="7" fill="#111111" />
        <rect x="17" y="211" width="268" height="32" rx="7" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
        <text x="151" y="231" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.2" fontWeight="700" fill="#111111">MySQL 8.4 · 5 isolated Flyway schemas</text>
      </g>

      <g>
        <rect x="302" y="213" width="281" height="32" rx="7" fill="#111111" />
        <rect x="299" y="211" width="281" height="32" rx="7" fill="#C4A1FF" stroke="#111111" strokeWidth="2" />
        <text x="439" y="231" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.2" fontWeight="700" fill="#111111">HTTP or Outbox → SQS (+DLQ) / LocalStack</text>
      </g>
    </svg>
  );
}
