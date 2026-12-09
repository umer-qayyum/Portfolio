import { ImageResponse } from 'next/og';
import { buildGraph, project } from '@/lib/system-graph';
import { site } from '@/content/site';

export const alt = `${site.name}, ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const INK = '#0c0f11';
const PAPER = '#f2f0ec';
const PAPER_2 = '#a7abb0';
const PAPER_3 = '#71757a';
const EMBER = '#fb7a39';

/** Social card in the site's identity: the hero's system graph on graphite, headline on the left. */
export default function OpengraphImage() {
  const { nodes, edges } = buildGraph();
  // Same pose as the hero scene, projected to the right half; nothing is drawn behind the headline
  const S = 390;
  const CX = 960;
  const MIN_X = 640;
  const pts = nodes.map((n) => {
    const q = project(n.p, 1);
    return { x: CX + q.x * S, y: 330 - q.y * S, d: q.depth };
  });
  const visible = (i: number) => pts[i].x > MIN_X;
  const color = { core: EMBER, service: PAPER, leaf: PAPER_2, source: PAPER_3 } as const;
  const sizeOf = { core: 30, service: 15, leaf: 8, source: 9 } as const;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: INK, color: PAPER }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: 'absolute', inset: 0 }}>
          {edges.filter(([a, b]) => visible(a) && visible(b)).map(([a, b], i) => (
            <line
              key={i}
              x1={pts[a].x}
              y1={pts[a].y}
              x2={pts[b].x}
              y2={pts[b].y}
              stroke={PAPER}
              strokeOpacity={0.14}
              strokeWidth={1.2}
            />
          ))}
          {nodes.map((n, i) => visible(i) && (
            <circle
              key={i}
              cx={pts[i].x}
              cy={pts[i].y}
              r={((sizeOf[n.tier] * 9) / 900 / pts[i].d) * 0.7 * S}
              fill={color[n.tier]}
              opacity={Math.min(1, Math.max(0.35, (12 - pts[i].d) / 6))}
            />
          ))}
        </svg>
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 72,
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 22, color: PAPER_2, letterSpacing: 2 }}>
            <div style={{ width: 10, height: 10, borderRadius: 5, background: EMBER }} />
            {site.name.toUpperCase()}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 680 }}>
            <div style={{ display: 'flex', flexDirection: 'column', fontSize: 70, fontWeight: 600, lineHeight: 1, letterSpacing: -2.5 }}>
              {site.hero.headline.map((line, i) => (
                <div key={line} style={{ display: 'flex' }}>
                  {line}
                  {i === site.hero.headline.length - 1 && <span style={{ color: EMBER }}>.</span>}
                </div>
              ))}
            </div>
            <div style={{ fontSize: 24, color: PAPER_2, marginTop: 28 }}>{site.title}</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
