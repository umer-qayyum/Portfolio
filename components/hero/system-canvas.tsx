'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
const SystemScene = dynamic(() => import('./system-scene'), { ssr: false });

function canRun3D() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (!window.matchMedia('(min-width: 768px) and (pointer: fine)').matches) return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return false;
  try {
    const c = document.createElement('canvas');
    return !!c.getContext('webgl2');
  } catch {
    return false;
  }
}

/**
 * Hosts the hero's WebGL scene on top of the static SVG poster (passed as children).
 * The scene loads only on capable desktop devices, after the page is idle, and pauses off screen.
 */
export default function SystemCanvas({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (!canRun3D()) return;
    const start = () => setEnabled(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 600);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: '80px' });
    if (root.current) io.observe(root.current);
    return () => {
      window.removeEventListener('pointermove', onMove);
      io.disconnect();
    };
  }, [enabled]);

  // Hero scroll progress (0 at top, 1 when the hero has left the viewport), read by the scene each frame
  useEffect(() => {
    if (!enabled) return;
    const section = root.current?.closest('section');
    if (!section) return;
    const update = () => {
      const r = section.getBoundingClientRect();
      progress.current = Math.min(1, Math.max(0, -r.top / r.height));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [enabled]);

  return (
    <div ref={root} className="absolute inset-0">
      <div
        className="absolute inset-0 transition-opacity duration-[900ms] ease-out"
        style={{ opacity: ready ? 0 : 1 }}
      >
        {children}
      </div>
      {enabled && (
        <div
          className="absolute inset-0 transition-opacity duration-[900ms] ease-out"
          style={{ opacity: ready ? 1 : 0 }}
        >
          <SystemScene progress={progress} pointer={pointer} active={active} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
