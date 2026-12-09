import { caseStudies, experience, stackEvidence, stackLayers, type Role } from '@/content/site';

export interface Evidence {
  kind: 'Case study' | 'Role';
  label: string;
  meta: string;
  href: string;
}

export interface StackItem {
  name: string;
  evidence: Evidence[];
  exploring: boolean;
}

export interface Layer {
  label: string;
  exploring: boolean;
  items: StackItem[];
}

export const roleId = (r: Pick<Role, 'company'>) => `exp-${r.company.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

/** Every claim on the stack is traced back to a case study or a role on this site. Nothing is inferred. */
export function evidenceFor(name: string): Evidence[] {
  const extra = stackEvidence[name] ?? {};
  const names = [name, ...(extra.aliases ?? [])];
  const studies = caseStudies
    .filter((c) => c.stack.some((t) => names.includes(t)) || extra.caseStudies?.includes(c.slug))
    .map<Evidence>((c) => ({ kind: 'Case study', label: c.title, meta: c.company, href: `/work/${c.slug}` }));
  const roles = experience
    .filter((r) => r.stack?.some((t) => names.includes(t)))
    .map<Evidence>((r) => ({ kind: 'Role', label: r.company, meta: r.title, href: `#${roleId(r)}` }));
  return [...studies, ...roles];
}

export function buildLayers(): Layer[] {
  return stackLayers.map((layer) => ({
    label: layer.label,
    exploring: !!layer.exploring,
    items: layer.items.map((name) => ({
      name,
      exploring: !!layer.exploring,
      evidence: layer.exploring ? [] : evidenceFor(name),
    })),
  }));
}
