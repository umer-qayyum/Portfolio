'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, type RefObject } from 'react';
import * as THREE from 'three';
import { buildGraph, POSE, type Tier } from '@/lib/system-graph';

const BG = '#0c0f11';
const PAPER = new THREE.Color('#f2f0ec');
const PAPER_2 = new THREE.Color('#a7abb0');
const PAPER_3 = new THREE.Color('#71757a');
const EMBER = new THREE.Color('#fb7a39');

const TIER_STYLE: Record<Tier, { size: number; color: THREE.Color }> = {
  core: { size: 30, color: EMBER },
  service: { size: 15, color: PAPER },
  leaf: { size: 8, color: PAPER_2 },
  source: { size: 9, color: PAPER_3 },
};

const PACKETS = 34;

/* One shader for every point: crisp discs for nodes, soft glows for packets. */
const vertexShader = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aSoft;
  uniform float uScale;
  varying vec3 vColor;
  varying float vSoft;
  varying float vFade;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uScale / -mv.z;
    vColor = aColor;
    vSoft = aSoft;
    vFade = smoothstep(12.0, 6.0, -mv.z);
  }
`;
const fragmentShader = /* glsl */ `
  uniform vec3 uBg;
  varying vec3 vColor;
  varying float vSoft;
  varying float vFade;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float disc = 1.0 - smoothstep(0.62, 0.78, d);
    float glow = pow(max(0.0, 1.0 - d), 2.4);
    float depth = mix(0.3, 1.0, vFade);
    // Nodes stay opaque and recede by colour; packets recede by intensity
    float a = mix(disc, glow * depth, vSoft);
    if (a < 0.01) discard;
    vec3 col = mix(mix(uBg, vColor, depth), vColor, vSoft);
    // Packets burn hot at the centre and cool to ember at the edge
    col = mix(col, vec3(1.0, 0.93, 0.85), vSoft * pow(glow, 5.0));
    gl_FragColor = vec4(col, a);
    #include <colorspace_fragment>
  }
`;

function pointMaterial(blending: THREE.Blending) {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { uScale: { value: 8 }, uBg: { value: new THREE.Color(BG) } },
    transparent: true,
    depthWrite: false,
    blending,
  });
}

interface Packet {
  edge: number;
  t: number;
  speed: number;
}

function SystemGraph({
  progress,
  pointer,
}: {
  progress: RefObject<number>;
  pointer: RefObject<{ x: number; y: number }>;
}) {
  const group = useRef<THREE.Group>(null);
  const { camera, gl } = useThree();
  const graph = useMemo(() => buildGraph(), []);

  // Outgoing edges per node, so packets can follow the flow of data
  const outgoing = useMemo(() => {
    const out: number[][] = graph.nodes.map(() => []);
    graph.edges.forEach(([a], i) => out[a].push(i));
    return out;
  }, [graph]);
  const sourceEdges = useMemo(
    () => graph.edges.flatMap(([a], i) => (graph.nodes[a].tier === 'source' ? [i] : [])),
    [graph],
  );

  const { nodeGeo, edgeGeo, packetGeo, nodeMat, packetMat, edgeMat } = useMemo(() => {
    const n = graph.nodes.length;
    const pos = new Float32Array(n * 3);
    const size = new Float32Array(n);
    const color = new Float32Array(n * 3);
    const soft = new Float32Array(n);
    graph.nodes.forEach((node, i) => {
      pos.set(node.p, i * 3);
      const s = TIER_STYLE[node.tier];
      size[i] = s.size;
      color.set([s.color.r, s.color.g, s.color.b], i * 3);
    });
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    nodeGeo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    nodeGeo.setAttribute('aColor', new THREE.BufferAttribute(color, 3));
    nodeGeo.setAttribute('aSoft', new THREE.BufferAttribute(soft, 1));

    const ePos = new Float32Array(graph.edges.length * 6);
    graph.edges.forEach(([a, b], i) => {
      ePos.set(graph.nodes[a].p, i * 6);
      ePos.set(graph.nodes[b].p, i * 6 + 3);
    });
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.BufferAttribute(ePos, 3));

    // Packets: a bright head plus a soft halo, drawn as one glow point
    const pPos = new Float32Array(PACKETS * 3);
    const pSize = new Float32Array(PACKETS).fill(22);
    const pColor = new Float32Array(PACKETS * 3);
    for (let i = 0; i < PACKETS; i++) pColor.set([EMBER.r, EMBER.g, EMBER.b], i * 3);
    const packetGeo = new THREE.BufferGeometry();
    packetGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    packetGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1));
    packetGeo.setAttribute('aColor', new THREE.BufferAttribute(pColor, 3));
    packetGeo.setAttribute('aSoft', new THREE.BufferAttribute(new Float32Array(PACKETS).fill(1), 1));

    return {
      nodeGeo,
      edgeGeo,
      packetGeo,
      nodeMat: pointMaterial(THREE.NormalBlending),
      packetMat: pointMaterial(THREE.AdditiveBlending),
      edgeMat: new THREE.LineBasicMaterial({ color: PAPER, transparent: true, opacity: 0.16, fog: true, depthWrite: false }),
    };
  }, [graph]);

  useEffect(
    () => () => {
      [nodeGeo, edgeGeo, packetGeo].forEach((g) => g.dispose());
      [nodeMat, packetMat, edgeMat].forEach((m) => m.dispose());
    },
    [nodeGeo, edgeGeo, packetGeo, nodeMat, packetMat, edgeMat],
  );

  const packets = useMemo<Packet[]>(() => {
    const all = graph.edges.map((_, i) => i);
    return Array.from({ length: PACKETS }, (_, i) => ({
      edge: all[(i * 7) % all.length],
      t: (i * 0.137) % 1,
      speed: 0.28 + ((i * 0.31) % 1) * 0.35,
    }));
  }, [graph]);

  const scaleUniform = () => gl.getPixelRatio() * (gl.domElement.clientHeight / 900) * 9;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const g = group.current;
    if (!g) return;
    const p = progress.current ?? 0;
    const ptr = pointer.current ?? { x: 0, y: 0 };

    // Slow drift, a little cursor parallax, and a dolly as the hero scrolls away
    const targetY = POSE.rotY + state.clock.elapsedTime * 0.045 + ptr.x * 0.22 + p * 0.9;
    const targetX = POSE.tiltX + ptr.y * 0.1 - p * 0.25;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 3, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, POSE.cameraZ - p * 2.4, 4, dt);

    const s = scaleUniform();
    nodeMat.uniforms.uScale.value = s;
    packetMat.uniforms.uScale.value = s;

    // Move packets along edges; at the end, follow an outgoing edge or respawn at a source
    const attr = packetGeo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < PACKETS; i++) {
      const pk = packets[i];
      pk.t += pk.speed * dt;
      if (pk.t >= 1) {
        const end = graph.edges[pk.edge][1];
        const next = outgoing[end];
        pk.edge = next.length
          ? next[Math.floor(Math.random() * next.length)]
          : sourceEdges[Math.floor(Math.random() * sourceEdges.length)];
        pk.t = 0;
      }
      const [a, b] = graph.edges[pk.edge];
      const pa = graph.nodes[a].p;
      const pb = graph.nodes[b].p;
      const e = pk.t * pk.t * (3 - 2 * pk.t);
      attr.setXYZ(i, pa[0] + (pb[0] - pa[0]) * e, pa[1] + (pb[1] - pa[1]) * e, pa[2] + (pb[2] - pa[2]) * e);
    }
    attr.needsUpdate = true;
  });

  return (
    <group ref={group} rotation={[POSE.tiltX, POSE.rotY, 0]}>
      <lineSegments geometry={edgeGeo} material={edgeMat} renderOrder={0} />
      <points geometry={packetGeo} material={packetMat} renderOrder={1} />
      <points geometry={nodeGeo} material={nodeMat} renderOrder={2} />
    </group>
  );
}

export default function SystemScene({
  progress,
  pointer,
  active,
  onReady,
}: {
  progress: RefObject<number>;
  pointer: RefObject<{ x: number; y: number }>;
  active: boolean;
  onReady: () => void;
}) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, POSE.cameraZ], fov: POSE.fov, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        requestAnimationFrame(onReady);
      }}
      aria-hidden
    >
      <fog attach="fog" args={[BG, 6.5, 12.5]} />
      <SystemGraph progress={progress} pointer={pointer} />
    </Canvas>
  );
}
