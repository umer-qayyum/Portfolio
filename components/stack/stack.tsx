import { buildLayers } from '@/lib/evidence';
import StackExplorer from './stack-explorer';

export default function Stack() {
  const layers = buildLayers();
  // Start on the technology with the most evidence behind it
  const initial = layers
    .flatMap((l) => l.items)
    .reduce((best, item) => (item.evidence.length > best.evidence.length ? item : best)).name;

  return (
    <section id="stack" aria-labelledby="stack-title" className="border-t border-rule py-[var(--section-y)]">
      <div className="frame">
        <header className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <p className="meta flex items-center gap-3 self-start lg:col-span-4 lg:pt-4">
            <span className="text-ember">03</span> Stack
          </p>
          <div className="lg:col-span-8">
            <h2 id="stack-title" className="h2 max-w-[16ch]">
              The stack, traced to the work
            </h2>
            <p className="mt-6 max-w-[38rem] text-lead text-paper-2">
              No ratings or percentages. Pick a technology to see the case studies and roles where I used it.
            </p>
          </div>
        </header>

        <div className="mt-[clamp(3rem,6vw,5rem)]">
          <StackExplorer layers={layers} initial={initial} />
        </div>
      </div>
    </section>
  );
}
