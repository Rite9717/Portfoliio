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
        aria-label="FasalMitra AI architecture: AGMARKNET/OGD 37,510+ rows in Parquet and live 4-day Open-Meteo weather feed a FastAPI backend running a 49-feature gated forecast pipeline (baseline_only at 1.8447 Rs/kg MAE, 79.34% coverage), a 10-feature Random Forest ripening classifier over NHB rules, and a deterministic net-of-fee optimiser. Outputs serve an 8-page React 19 UI in English, Kannada, and Hindi (with JSON decision storage) and a Lyzr + LiveKit WebRTC voice and chat agent, verified by 14 pytest and 3 Node test suites."
      >
        <defs>
          <marker
            id="arrow-fm"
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
        <rect width="600" height="260" fill="#F3F9C6" />
        <g stroke="rgba(17,17,17,0.06)" strokeWidth="1">
          <line x1="0" y1="65" x2="600" y2="65" />
          <line x1="0" y1="130" x2="600" y2="130" />
          <line x1="0" y1="195" x2="600" y2="195" />
          <line x1="150" y1="0" x2="150" y2="260" />
          <line x1="300" y1="0" x2="300" y2="260" />
          <line x1="450" y1="0" x2="450" y2="260" />
        </g>

        {/* Left Sources */}
        <g>
          <rect x="20" y="34" width="132" height="72" rx="9" fill="#111111" />
          <rect x="17" y="31" width="132" height="72" rx="9" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />
          <text x="83" y="54" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.3" fontWeight="700" fill="#111111">OGD / AGMARKNET</text>
          <text x="83" y="72" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="700" fill="#111111">37,510+ rows</text>
          <text x="83" y="86" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8.5" fill="#555550">2002–2026 · Parquet</text>
          <text x="83" y="97" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7.6" fill="#666">Startup API sync</text>
        </g>

        <g>
          <rect x="20" y="124" width="132" height="68" rx="9" fill="#111111" />
          <rect x="17" y="121" width="132" height="68" rx="9" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />
          <text x="83" y="145" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.3" fontWeight="700" fill="#111111">OPEN-METEO API</text>
          <text x="83" y="164" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11" fontWeight="700" fill="#111111">Live 4d Weather</text>
          <text x="83" y="179" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8.3" fill="#555550">30m cache + fallback</text>
        </g>

        <line x1="149" y1="67" x2="174" y2="85" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-fm)" />
        <line x1="149" y1="155" x2="174" y2="138" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-fm)" />

        {/* Center FastAPI Core */}
        <rect x="180" y="20" width="238" height="178" rx="12" fill="rgba(255,255,255,0.72)" stroke="#111111" strokeWidth="2" strokeDasharray="5 4" />
        <text x="193" y="36" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700" fill="#111111">FASTAPI (PY 3.13) · NO SQL DB</text>

        <g>
          <rect x="193" y="45" width="214" height="42" rx="7" fill="#111111" />
          <rect x="191" y="43" width="214" height="42" rx="7" fill="#C4A1FF" stroke="#111111" strokeWidth="2" />
          <text x="298" y="61" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="10.5" fontWeight="700" fill="#111111">49-Feature Gate (baseline_only)</text>
          <text x="298" y="75" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#221933">HGBR 1.8451 vs Base 1.8447 MAE</text>
        </g>

        <g>
          <rect x="193" y="96" width="214" height="42" rx="7" fill="#111111" />
          <rect x="191" y="94" width="214" height="42" rx="7" fill="#E7F48C" stroke="#111111" strokeWidth="2" />
          <text x="298" y="112" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="10.5" fontWeight="700" fill="#111111">RF Ripening + NHB Rules</text>
          <text x="298" y="126" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#2F2E2B">10-feat weather surrogate · 3 classes</text>
        </g>

        <g>
          <rect x="193" y="147" width="214" height="42" rx="7" fill="#111111" />
          <rect x="191" y="145" width="214" height="42" rx="7" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
          <text x="298" y="163" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="10.5" fontWeight="700" fill="#111111">Net-of-Fee Optimiser</text>
          <text x="298" y="177" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8.3" fill="#555550">Freshness tags · never assumes ₹0</text>
        </g>

        <line x1="418" y1="82" x2="443" y2="68" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-fm)" />
        <line x1="418" y1="142" x2="443" y2="156" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-fm)" />

        {/* Right Outputs */}
        <g>
          <rect x="451" y="34" width="132" height="72" rx="9" fill="#111111" />
          <rect x="448" y="31" width="132" height="72" rx="9" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />
          <text x="514" y="54" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11.2" fontWeight="700" fill="#111111">React 19 SPA</text>
          <text x="514" y="69" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#555550">8 pages · EN/KN/HI</text>
          <text x="514" y="83" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8.2" fill="#555550">JSON decision store</text>
          <text x="514" y="95" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="7.6" fill="#666">Consent demo quotes</text>
        </g>

        <g>
          <rect x="451" y="124" width="132" height="68" rx="9" fill="#111111" />
          <rect x="448" y="121" width="132" height="68" rx="9" fill="#B9F5C9" stroke="#111111" strokeWidth="2.2" />
          <text x="514" y="144" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11.2" fontWeight="700" fill="#111111">Lyzr + LiveKit</text>
          <text x="514" y="160" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.3" fill="#1F3B27">WebRTC Voice + Chat</text>
          <text x="514" y="175" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8" fill="#1F3B27">Live slot extraction</text>
        </g>

        {/* Bottom Info Bars */}
        <g>
          <rect x="20" y="213" width="274" height="32" rx="7" fill="#111111" />
          <rect x="17" y="211" width="274" height="32" rx="7" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
          <text x="154" y="231" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.1" fontWeight="700" fill="#111111">79.34% empirical 80% prediction band</text>
        </g>

        <g>
          <rect x="309" y="213" width="274" height="32" rx="7" fill="#111111" />
          <rect x="306" y="211" width="274" height="32" rx="7" fill="#C4A1FF" stroke="#111111" strokeWidth="2" />
          <text x="443" y="231" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.1" fontWeight="700" fill="#111111">14 pytest + 3 Node test suites</text>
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
        aria-label="SYNTRA architecture: React 19 SPA connects via Nginx (:80) to a single Spring Boot 3.5.7 backend (syntra-api :8080, Java 17) handling admin-only JWT/RBAC, DB-backed internal mail, STOMP/WebSocket chat, and 60s anomaly scheduling. Chat publishes to Kafka 3.8.1 KRaft (syntra.chat) with direct STOMP fallback; Redis 7 holds 45s presence TTLs and unread counters; Python FastAPI syntra-ai (:8000) provides /priority, /summarize, /draft, and /ask with dual rule fallbacks; MySQL 8.4 stores data, and Prometheus v2.55 + Grafana 11.3 monitor delivery."
      >
        <defs>
          <marker
            id="arrow-sy"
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
        <rect width="600" height="260" fill="#EAE0FF" />
        <g stroke="rgba(17,17,17,0.06)" strokeWidth="1">
          <line x1="0" y1="65" x2="600" y2="65" />
          <line x1="0" y1="130" x2="600" y2="130" />
          <line x1="0" y1="195" x2="600" y2="195" />
          <line x1="150" y1="0" x2="150" y2="260" />
          <line x1="300" y1="0" x2="300" y2="260" />
          <line x1="450" y1="0" x2="450" y2="260" />
        </g>

        {/* Left Ingress */}
        <g>
          <rect x="20" y="34" width="114" height="62" rx="9" fill="#111111" />
          <rect x="17" y="31" width="114" height="62" rx="9" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />
          <text x="74" y="54" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="700" fill="#111111">React 19 SPA</text>
          <text x="74" y="69" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.3" fill="#555550">STOMP / SockJS</text>
          <text x="74" y="83" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8.2" fill="#555550">Mail + Chat + AI</text>
        </g>

        <line x1="74" y1="93" x2="74" y2="115" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-sy)" />

        <g>
          <rect x="20" y="121" width="114" height="72" rx="9" fill="#111111" />
          <rect x="17" y="118" width="114" height="72" rx="9" fill="#E7F48C" stroke="#111111" strokeWidth="2.2" />
          <text x="74" y="142" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="700" fill="#111111">Nginx Proxy</text>
          <text x="74" y="157" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.6" fontWeight="700" fill="#111111">:80 → :8080</text>
          <text x="74" y="172" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8.2" fill="#2F2E2B">/api/* &amp; /ws/*</text>
          <text x="74" y="183" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="7.6" fill="#444">SPA static dist</text>
        </g>

        <line x1="131" y1="154" x2="156" y2="122" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-sy)" />

        {/* Center Single Spring Boot Process */}
        <rect x="162" y="20" width="224" height="178" rx="12" fill="rgba(255,255,255,0.75)" stroke="#111111" strokeWidth="2" strokeDasharray="5 4" />
        <text x="174" y="36" fontFamily="JetBrains Mono, monospace" fontSize="8.4" fontWeight="700" fill="#111111">syntra-api :8080 (SPRING BOOT 3.5)</text>

        <g>
          <rect x="175" y="45" width="200" height="42" rx="7" fill="#111111" />
          <rect x="173" y="43" width="200" height="42" rx="7" fill="#C4A1FF" stroke="#111111" strokeWidth="2" />
          <text x="273" y="61" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="10.5" fontWeight="700" fill="#111111">Admin-Only JWT / RBAC</text>
          <text x="273" y="75" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#221933">BCrypt · HS256 (24h) · ?token=</text>
        </g>

        <g>
          <rect x="175" y="96" width="200" height="42" rx="7" fill="#111111" />
          <rect x="173" y="94" width="200" height="42" rx="7" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
          <text x="273" y="112" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="10.5" fontWeight="700" fill="#111111">Internal Mail + STOMP Chat</text>
          <text x="273" y="126" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8.2" fill="#555550">DB mail (no SMTP) · disk uploads</text>
        </g>

        <g>
          <rect x="175" y="147" width="200" height="42" rx="7" fill="#111111" />
          <rect x="173" y="145" width="200" height="42" rx="7" fill="#E7F48C" stroke="#111111" strokeWidth="2" />
          <text x="273" y="163" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="10.5" fontWeight="700" fill="#111111">AnomalyScheduler (60s)</text>
          <text x="273" y="177" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8.2" fill="#2F2E2B">Rate drop / auth spike incidents</text>
        </g>

        {/* Arrows Out */}
        <line x1="386" y1="62" x2="412" y2="54" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-sy)" />
        <line x1="386" y1="115" x2="412" y2="115" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-sy)" />
        <line x1="386" y1="166" x2="412" y2="174" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-sy)" />

        {/* Right Companions */}
        <g>
          <rect x="421" y="26" width="162" height="54" rx="8" fill="#111111" />
          <rect x="418" y="23" width="162" height="54" rx="8" fill="#C4A1FF" stroke="#111111" strokeWidth="2" />
          <text x="499" y="45" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11.2" fontWeight="700" fill="#111111">Kafka 3.8 (KRaft)</text>
          <text x="499" y="60" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#221933">syntra.chat + STOMP fallback</text>
          <text x="499" y="71" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="7.5" fill="#221933">No Zookeeper · per-node group</text>
        </g>

        <g>
          <rect x="421" y="90" width="162" height="52" rx="8" fill="#111111" />
          <rect x="418" y="87" width="162" height="52" rx="8" fill="#B9F5C9" stroke="#111111" strokeWidth="2" />
          <text x="499" y="109" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11.2" fontWeight="700" fill="#111111">Redis 7</text>
          <text x="499" y="124" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#1F3B27">45s presence TTL · unread</text>
        </g>

        <g>
          <rect x="421" y="152" width="162" height="50" rx="8" fill="#111111" />
          <rect x="418" y="149" width="162" height="50" rx="8" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
          <text x="499" y="170" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="11" fontWeight="700" fill="#111111">syntra-ai :8000</text>
          <text x="499" y="185" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7.8" fill="#555550">FastAPI · 4o-mini / rule fallback</text>
        </g>

        {/* Bottom Infra Bar */}
        <g>
          <rect x="20" y="213" width="274" height="32" rx="7" fill="#111111" />
          <rect x="17" y="211" width="274" height="32" rx="7" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
          <text x="154" y="231" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.1" fontWeight="700" fill="#111111">MySQL 8.4 · mail · chat · incidents</text>
        </g>

        <g>
          <rect x="309" y="213" width="274" height="32" rx="7" fill="#111111" />
          <rect x="306" y="211" width="274" height="32" rx="7" fill="#E7F48C" stroke="#111111" strokeWidth="2" />
          <text x="443" y="231" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.1" fontWeight="700" fill="#111111">Prometheus v2.55 + Grafana 11.3</text>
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
