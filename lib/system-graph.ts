/**
 * A deterministic "service graph": sources feed services, services feed one core store.
 * Shared by the WebGL hero scene and its static SVG poster so the two always match.
 */

export type Tier = 'core' | 'service' | 'leaf' | 'source';

export interface GraphNode {
  p: [number, number, number];
  tier: Tier;
}

export interface Graph {
  nodes: GraphNode[];
  /** Directed edges [from, to]; data flows from → to. */
  edges: [number, number][];
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildGraph(seed = 7): Graph {
  const rand = mulberry32(seed);
  const jitter = (s: number) => (rand() - 0.5) * 2 * s;
  const nodes: GraphNode[] = [];
  const edges: [number, number][] = [];
  const add = (p: [number, number, number], tier: Tier) => nodes.push({ p, tier }) - 1;

  const core = add([0, 0, 0], 'core');

  const SERVICES = 5;
  const services: number[] = [];
  for (let i = 0; i < SERVICES; i++) {
    const a = (i / SERVICES) * Math.PI * 2 + 0.35;
    const r = 1.55 + jitter(0.15);
    const s = add([Math.cos(a) * r, jitter(0.55), Math.sin(a) * r], 'service');
    services.push(s);
    edges.push([s, core]);

    // Leaves: the modules each service owns
    const leaves = 3 + Math.floor(rand() * 3);
    let prev = -1;
    for (let j = 0; j < leaves; j++) {
      const la = a + jitter(0.9);
      const lr = r + 0.55 + rand() * 0.45;
      const l = add([Math.cos(la) * lr, jitter(0.9), Math.sin(la) * lr], 'leaf');
      edges.push([s, l]);
      if (prev !== -1 && rand() > 0.55) edges.push([prev, l]);
      prev = l;
    }
  }
  // Ring between neighbouring services
  for (let i = 0; i < SERVICES; i++) {
    if (rand() > 0.3) edges.push([services[i], services[(i + 1) % SERVICES]]);
  }

  // Outer sources feed the nearest service
  const SOURCES = 11;
  for (let i = 0; i < SOURCES; i++) {
    const a = (i / SOURCES) * Math.PI * 2 + jitter(0.2);
    const r = 3.05 + jitter(0.25);
    const p: [number, number, number] = [Math.cos(a) * r, jitter(1.2), Math.sin(a) * r];
    const s = add(p, 'source');
    let best = services[0];
    let bestD = Infinity;
    for (const sv of services) {
      const q = nodes[sv].p;
      const d = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 + (q[2] - p[2]) ** 2;
      if (d < bestD) {
        bestD = d;
        best = sv;
      }
    }
    edges.push([s, best]);
  }

  return { nodes, edges };
}

/** Initial pose shared by the scene and the poster. */
export const POSE = { tiltX: 0.42, rotY: 0.6, cameraZ: 8.2, fov: 38 };

/** Perspective-project a node for the SVG poster using the same pose as the scene. */
export function project([x, y, z]: [number, number, number], aspect: number) {
  const cy = Math.cos(POSE.rotY);
  const sy = Math.sin(POSE.rotY);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const cx = Math.cos(POSE.tiltX);
  const sx = Math.sin(POSE.tiltX);
  const y2 = y * cx - z1 * sx;
  const z2 = y * sx + z1 * cx;
  const depth = POSE.cameraZ - z2;
  const f = 1 / Math.tan(((POSE.fov / 2) * Math.PI) / 180);
  return { x: (x1 * f) / depth / aspect, y: (y2 * f) / depth, depth };
}
