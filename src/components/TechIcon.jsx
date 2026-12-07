import {
  Binary,
  Boxes,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  Network,
  Server,
  Table2,
  Terminal,
  Wrench,
} from 'lucide-react';

const BADGE_STYLES = {
  java: { bg: 'rgba(249, 115, 22, 0.16)', color: '#fb923c', label: 'JV' },
  javascript: { bg: 'rgba(234, 179, 8, 0.16)', color: '#facc15', label: 'JS' },
  springboot: { bg: 'rgba(34, 197, 94, 0.16)', color: '#4ade80', label: 'SB' },
  hibernate: { bg: 'rgba(217, 119, 6, 0.16)', color: '#fbbf24', label: 'HB' },
  react: { bg: 'rgba(56, 189, 248, 0.16)', color: '#38bdf8', label: 'RE' },
  html5: { bg: 'rgba(239, 68, 68, 0.16)', color: '#f87171', label: 'H5' },
  css3: { bg: 'rgba(59, 130, 246, 0.16)', color: '#60a5fa', label: 'C3' },
  mysql: { bg: 'rgba(14, 165, 233, 0.16)', color: '#38bdf8', label: 'MY' },
  postgresql: { bg: 'rgba(99, 102, 241, 0.16)', color: '#818cf8', label: 'PG' },
};

const ICON_MAP = {
  java: Coffee,
  jdbc: Database,
  servlets: Server,
  hibernate: Layers,
  springboot: Cpu,
  rest: Globe,
  git: GitBranch,
  github: Github,
  eclipse: FileCode2,
  vscode: Terminal,
  maven: Boxes,
  tomcat: Server,
  oop: Boxes,
  dsa: Binary,
  dbms: Database,
  sql: Table2,
  os: Cpu,
  network: Network,
};

export default function TechIcon({ iconKey }) {
  const badge = BADGE_STYLES[iconKey];

  if (badge) {
    return (
      <span
        aria-hidden="true"
        style={{
          display: 'inline-grid',
          placeItems: 'center',
          width: '22px',
          height: '22px',
          borderRadius: '6px',
          background: badge.bg,
          color: badge.color,
          fontFamily: 'var(--font-mono)',
          fontSize: '0.64rem',
          fontWeight: 700,
          letterSpacing: '-0.02em',
          flexShrink: 0,
        }}
      >
        {badge.label}
      </span>
    );
  }

  const IconComponent = ICON_MAP[iconKey] || Wrench;

  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-grid',
        placeItems: 'center',
        width: '22px',
        height: '22px',
        borderRadius: '6px',
        background: 'rgba(59, 130, 246, 0.14)',
        color: 'var(--accent-cyan)',
        flexShrink: 0,
      }}
    >
      <IconComponent size={13} />
    </span>
  );
}
