import { buildGraph, project, type Tier } from '@/lib/system-graph';

const STYLE: Record<Tier, { size: number; fill: string }> = {
  core: { size: 30, fill: 'var(--ember)' },
  service: { size: 15, fill: 'var(--paper)' },
  leaf: { size: 8, fill: 'var(--paper-2)' },
  source: { size: 9, fill: 'var(--paper-3)' },
};

/**
 * Server-rendered still of the hero scene. Same graph, same pose, same projection,
 * so the WebGL canvas can cross-fade over it without a visible jump.
 * Units: the viewBox height is 2, matching how a perspective camera scales with height.
 */
export default function SystemPoster() {
  const { nodes, edges } = buildGraph();
  const pts = nodes.map((n) => {
    const q = project(n.p, 1);
    return { x: q.x, y: -q.y, depth: q.depth, fade: Math.min(1, Math.max(0.35, (12 - q.depth) / 6)) };
  });
  const r = (tier: Tier, depth: number) => ((STYLE[tier].size * 9) / 900 / depth) * 0.7;

  return (
    <svg
      viewBox="-1 -1 2 2"
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 h-full w-full overflow-visible"
      aria-hidden
    >
      <g stroke="var(--paper)" strokeOpacity={0.14} strokeWidth={0.0028}>
        {edges.map(([a, b], i) => (
          <line key={i} x1={pts[a].x} y1={pts[a].y} x2={pts[b].x} y2={pts[b].y} />
        ))}
      </g>
      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={pts[i].x}
          cy={pts[i].y}
          r={r(n.tier, pts[i].depth)}
          fill={STYLE[n.tier].fill}
          opacity={pts[i].fade}
        />
      ))}
    </svg>
  );
}
