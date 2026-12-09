import type { DiagramId } from '@/content/site';

/*
 * Architecture diagrams, drawn as SVG and tagged by story stage:
 *   stage 1 = the problem (the landscape that existed)
 *   stage 2 = what was built (components and wiring)
 *   stage 3 = the system running (data in motion)
 * The work section reveals stages as the reader scrolls. Without JS, everything is visible.
 */

type Stage = 1 | 2 | 3;

interface BoxProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  core?: boolean;
  stage: Stage;
}

function Box({ x, y, w, h, title, sub, core, stage }: BoxProps) {
  const cx = x + w / 2;
  const titleY = sub ? y + h / 2 - 2 : y + h / 2 + 5;
  return (
    <g data-stage={stage} data-core={core || undefined} className="dg-box">
      <rect x={x} y={y} width={w} height={h} rx={3} className="dg-rect" />
      <text x={cx} y={titleY} textAnchor="middle" className="dg-title">
        {title}
      </text>
      {sub && (
        <text x={cx} y={titleY + 15} textAnchor="middle" className="dg-sub">
          {sub}
        </text>
      )}
    </g>
  );
}

/** A connection. When `flow` is set, packets travel along it once the system is running. */
function Wire({ d, i = 0, flow, dur = 2.2, delay = 0 }: { d: string; i?: number; flow?: boolean; dur?: number; delay?: number }) {
  return (
    <g data-stage={2}>
      <path d={d} pathLength={1} className="dg-wire" style={{ '--i': i } as React.CSSProperties} />
      {flow && (
        <g data-stage={3} className="dg-packet">
          <circle r={6} className="dg-packet-halo">
            <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" path={d} />
          </circle>
          <circle r={2.4} className="dg-packet-core">
            <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" path={d} />
          </circle>
        </g>
      )}
    </g>
  );
}

function Frame({ viewBox, label, children }: { viewBox: string; label: string; children: React.ReactNode }) {
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} className="dg h-auto w-full">
      {children}
    </svg>
  );
}

/* ---------- diagrams ---------- */

function MultiTenant() {
  const tenants = [
    { x: 20, title: 'School A' },
    { x: 250, title: 'School B' },
    { x: 480, title: 'School N' },
  ];
  return (
    <Frame
      viewBox="0 0 720 330"
      label="Multi-tenant architecture: a super admin provisions school tenants, each with role-based portals, running on domain microservices on AWS."
    >
      {tenants.map((t, i) => (
        <Wire key={`w${t.x}`} d={`M360 132 V152 H${t.x + 110} V172`} i={i + 2} flow dur={2} delay={i * 0.5} />
      ))}
      {tenants.map((t, i) => (
        <Wire key={`d${t.x}`} d={`M${t.x + 110} 230 V270`} i={i + 5} flow dur={1.6} delay={0.8 + i * 0.4} />
      ))}
      <Wire d="M360 54 V88" i={1} flow dur={1.6} />

      <Box x={290} y={14} w={140} h={40} title="Super admin" stage={1} />
      <Box x={225} y={88} w={270} h={44} title="Tenant provisioning" sub="CREATE SCHOOL · AUTO ONBOARDING" stage={2} />
      {tenants.map((t) => (
        <Box key={t.x} x={t.x} y={172} w={220} h={58} title={`Tenant · ${t.title}`} sub="ADMIN · TEACHERS · STUDENTS · PARENTS" stage={1} />
      ))}
      <Box x={20} y={270} w={680} h={48} title="Domain microservices on AWS" sub="TENANT-ISOLATED DATA · ROLE-BASED ACCESS" core stage={2} />
    </Frame>
  );
}

function CronIntegration() {
  const sources = [
    { y: 74, title: 'Airline system A', sub: 'REST API' },
    { y: 134, title: 'Airline system B', sub: 'SFTP FILES' },
    { y: 194, title: 'Airline system N', sub: 'SCHEDULED SYNC' },
  ];
  const modules = [
    { x: 420, title: 'Crew' },
    { x: 520, title: 'Operations' },
    { x: 620, title: 'Reports' },
  ];
  return (
    <Frame
      viewBox="0 0 720 290"
      label="Cron integration flow: a scheduler triggers integration jobs that pull from airline systems into a central PostgreSQL store used by the crew, operations and reports modules."
    >
      <Wire d="M325 52 V98" i={0} />
      {sources.map((s, i) => (
        <Wire
          key={s.y}
          d={`M160 ${s.y + 23} H192 V${120 + i * 15} H220`}
          i={i + 1}
          flow
          dur={1.8}
          delay={i * 0.6}
        />
      ))}
      <Wire d="M430 135 H480" i={4} flow dur={1.2} delay={0.3} />
      {modules.map((m, i) => (
        <Wire key={m.x} d={`M590 160 V190 H${m.x + 45} V220`} i={5 + i} flow dur={1.6} delay={0.6 + i * 0.4} />
      ))}

      <Box x={235} y={12} w={180} h={40} title="Cron scheduler" stage={2} />
      {sources.map((s) => (
        <Box key={s.y} x={10} y={s.y} w={150} h={46} title={s.title} sub={s.sub} stage={1} />
      ))}
      <Box x={220} y={98} w={210} h={74} title="Integration module" sub="PULL · VALIDATE · NORMALIZE" stage={2} />
      <Box x={480} y={110} w={220} h={50} title="PostgreSQL" sub="SINGLE SOURCE OF TRUTH" core stage={2} />
      {modules.map((m) => (
        <Box key={m.x} x={m.x} y={220} w={90} h={40} title={m.title} stage={2} />
      ))}
    </Frame>
  );
}

function InvoicePipeline() {
  const sources = [
    { y: 14, title: 'CSV imports' },
    { y: 60, title: 'Oracle' },
    { y: 106, title: 'BigQuery' },
    { y: 152, title: 'Secondary DB' },
  ];
  const stages = [
    { y: 16, title: 'Validation' },
    { y: 82, title: 'e-Invoice submission', sub: 'TAX AUTHORITY' },
    { y: 152, title: 'PDF + cloud storage' },
  ];
  return (
    <Frame
      viewBox="0 0 720 210"
      label="E-invoicing pipeline: CSV, Oracle, BigQuery and a secondary database feed ingestion connectors into primary PostgreSQL, then validation, tax authority submission and PDF storage."
    >
      {sources.map((s, i) => (
        <Wire key={s.y} d={`M140 ${s.y + 18} H164 V${96 + i * 6} H190`} i={i} flow dur={1.5} delay={i * 0.4} />
      ))}
      <Wire d="M340 105 H380" i={4} flow dur={1} delay={0.2} />
      <Wire d="M530 105 H550 V34 H570" i={5} flow dur={1.4} delay={0.5} />
      <Wire d="M640 52 V82" i={6} flow dur={1} delay={1} />
      <Wire d="M640 126 V152" i={7} flow dur={1} delay={1.4} />

      {sources.map((s) => (
        <Box key={s.y} x={10} y={s.y} w={130} h={36} title={s.title} stage={1} />
      ))}
      <Box x={190} y={70} w={150} h={70} title="Ingestion" sub="CONNECTORS · NORMALIZE" stage={2} />
      <Box x={380} y={80} w={150} h={50} title="PostgreSQL" sub="PRIMARY STORE" core stage={2} />
      {stages.map((s) => (
        <Box key={s.y} x={570} y={s.y} w={140} h={s.sub ? 44 : 36} title={s.title} sub={s.sub} stage={2} />
      ))}
    </Frame>
  );
}

function HiringFlow() {
  const steps = [
    { title: 'Post job / course', sub: 'EMPLOYER · ADMIN' },
    { title: 'Apply / enroll', sub: 'CANDIDATE' },
    { title: 'Interview', sub: 'SCHEDULING' },
    { title: 'Selection', sub: 'DECISION' },
  ];
  return (
    <Frame
      viewBox="0 0 720 180"
      label="Hiring flow: post a job or course, candidate applies, interview scheduling, selection, with automated email notifications at each step."
    >
      {steps.map((_, i) => {
        const x = 10 + i * 180;
        return (
          <g key={i}>
            {i < steps.length - 1 && <Wire d={`M${x + 150} 46 H${x + 180}`} i={i} flow dur={1.2} delay={i * 0.5} />}
            <Wire d={`M${x + 75} 72 V120`} i={3 + i} flow dur={1.3} delay={0.3 + i * 0.5} />
          </g>
        );
      })}
      {steps.map((s, i) => (
        <Box key={s.title} x={10 + i * 180} y={20} w={150} h={52} title={s.title} sub={s.sub} stage={1} />
      ))}
      <Box x={10} y={120} w={690} h={42} title="Automated email notifications" sub="REGISTRATION · ENROLLMENT · APPLICATION · INTERVIEW" core stage={2} />
    </Frame>
  );
}

const registry: Record<DiagramId, () => React.JSX.Element> = {
  'multi-tenant': MultiTenant,
  'cron-integration': CronIntegration,
  'invoice-pipeline': InvoicePipeline,
  'hiring-flow': HiringFlow,
};

export default function Diagram({ id }: { id: DiagramId }) {
  const Component = registry[id];
  return <Component />;
}
