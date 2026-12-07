export default function ProjectIllustration({ type }) {
  if (type === 'smartpay') {
    return (
      <svg viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="spGrad" x1="0" y1="0" x2="420" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="spCard" x1="65" y1="35" x2="255" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        <rect width="420" height="200" fill="url(#spGrad)" />
        <circle cx="340" cy="40" r="70" fill="#38bdf8" fillOpacity="0.08" />
        <circle cx="90" cy="170" r="65" fill="#a855f7" fillOpacity="0.1" />

        {/* Digital Wallet Card */}
        <rect x="52" y="38" width="196" height="120" rx="14" fill="url(#spCard)" fillOpacity="0.9" stroke="#93c5fd" strokeOpacity="0.45" />
        <rect x="70" y="58" width="32" height="22" rx="5" fill="#fde68a" fillOpacity="0.85" />
        <rect x="70" y="98" width="110" height="8" rx="4" fill="#ffffff" fillOpacity="0.82" />
        <rect x="70" y="114" width="68" height="6" rx="3" fill="#dbeafe" fillOpacity="0.55" />
        <text x="195" y="140" fill="#ffffff" fontSize="12" fontFamily="monospace" fontWeight="700">
          JDBC
        </text>

        {/* Transaction Feed */}
        <rect x="266" y="42" width="116" height="32" rx="8" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.4" />
        <circle cx="282" cy="58" r="6" fill="#10b981" />
        <rect x="296" y="53" width="68" height="5" rx="2.5" fill="#cbd5e1" />
        <rect x="296" y="62" width="42" height="4" rx="2" fill="#64748b" />

        <rect x="266" y="84" width="116" height="32" rx="8" fill="#0f172a" stroke="#8b5cf6" strokeOpacity="0.4" />
        <circle cx="282" cy="100" r="6" fill="#38bdf8" />
        <rect x="296" y="95" width="62" height="5" rx="2.5" fill="#cbd5e1" />
        <rect x="296" y="104" width="48" height="4" rx="2" fill="#64748b" />

        <rect x="266" y="126" width="116" height="32" rx="8" fill="#0f172a" stroke="#3b82f6" strokeOpacity="0.35" />
        <text x="282" y="146" fill="#60a5fa" fontSize="11" fontFamily="monospace" fontWeight="600">
          MySQL ACID
        </text>
      </svg>
    );
  }

  if (type === 'emergency') {
    return (
      <svg viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="emGrad" x1="0" y1="0" x2="420" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <rect width="420" height="200" fill="url(#emGrad)" />

        {/* Stylized Map Grid */}
        <path d="M0 50 H420 M0 100 H420 M0 150 H420 M80 0 V200 M170 0 V200 M260 0 V200 M350 0 V200" stroke="#94a3b8" strokeOpacity="0.14" strokeWidth="1" />

        {/* Live Dispatch Route */}
        <path
          d="M72 148 C115 148, 130 92, 188 92 C240 92, 248 56, 318 56"
          stroke="#38bdf8"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="7 5"
        />

        {/* Origin & Destination Nodes */}
        <circle cx="72" cy="148" r="14" fill="#f43f5e" fillOpacity="0.22" />
        <circle cx="72" cy="148" r="6" fill="#f43f5e" />

        <circle cx="188" cy="92" r="16" fill="#38bdf8" fillOpacity="0.2" />
        <circle cx="188" cy="92" r="7" fill="#38bdf8" />

        <circle cx="318" cy="56" r="15" fill="#10b981" fillOpacity="0.22" />
        <circle cx="318" cy="56" r="6.5" fill="#10b981" />

        {/* Telemetry Overlay Card */}
        <rect x="236" y="122" width="152" height="54" rx="10" fill="#090e1f" fillOpacity="0.92" stroke="#38bdf8" strokeOpacity="0.4" />
        <circle cx="254" cy="140" r="4.5" fill="#10b981" />
        <text x="266" y="144" fill="#e2e8f0" fontSize="11" fontFamily="monospace" fontWeight="600">
          WS: LIVE_DISPATCH
        </text>
        <text x="250" y="163" fill="#94a3b8" fontSize="10" fontFamily="monospace">
          FastAPI + Leaflet
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="stGrad" x1="0" y1="0" x2="420" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <rect width="420" height="200" fill="url(#stGrad)" />

      {/* Database / Table Window */}
      <rect x="46" y="32" width="328" height="136" rx="12" fill="#090e1f" fillOpacity="0.92" stroke="#818cf8" strokeOpacity="0.38" />
      <rect x="46" y="32" width="328" height="28" rx="12" fill="#111936" />
      <circle cx="64" cy="46" r="4" fill="#f43f5e" />
      <circle cx="78" cy="46" r="4" fill="#f59e0b" />
      <circle cx="92" cy="46" r="4" fill="#10b981" />
      <text x="264" y="50" fill="#94a3b8" fontSize="10" fontFamily="monospace">
        Hibernate ORM
      </text>

      {/* CRUD Rows */}
      <rect x="64" y="74" width="292" height="22" rx="6" fill="#1e293b" fillOpacity="0.7" />
      <rect x="74" y="82" width="44" height="6" rx="3" fill="#38bdf8" />
      <rect x="132" y="82" width="96" height="6" rx="3" fill="#cbd5e1" />
      <rect x="292" y="79" width="52" height="12" rx="6" fill="#10b981" fillOpacity="0.22" />
      <text x="303" y="88" fill="#6ee7b7" fontSize="8.5" fontFamily="monospace">
        CREATE
      </text>

      <rect x="64" y="104" width="292" height="22" rx="6" fill="#1e293b" fillOpacity="0.55" />
      <rect x="74" y="112" width="44" height="6" rx="3" fill="#a855f7" />
      <rect x="132" y="112" width="112" height="6" rx="3" fill="#cbd5e1" />
      <rect x="292" y="109" width="52" height="12" rx="6" fill="#3b82f6" fillOpacity="0.22" />
      <text x="303" y="118" fill="#93c5fd" fontSize="8.5" fontFamily="monospace">
        UPDATE
      </text>

      <rect x="64" y="134" width="292" height="22" rx="6" fill="#1e293b" fillOpacity="0.4" />
      <rect x="74" y="142" width="44" height="6" rx="3" fill="#60a5fa" />
      <rect x="132" y="142" width="84" height="6" rx="3" fill="#94a3b8" />
      <rect x="292" y="139" width="52" height="12" rx="6" fill="#8b5cf6" fillOpacity="0.22" />
      <text x="306" y="148" fill="#c4b5fd" fontSize="8.5" fontFamily="monospace">
        MYSQL
      </text>
    </svg>
  );
}
