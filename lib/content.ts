export interface Product { slug: string; name: string; summary: string; tagline: string; stack: string[]; capabilities: { title: string; text: string }[] }
export const products: Product[] = [{
  slug: "pulsewave-engine-api",
  name: "PulseWave Engine API",
  summary: "Runs recurring health checks, tracks incidents through a transactional state machine, and dispatches alerts asynchronously.",
  tagline: "Health checks, incident tracking and async alerts.",
  stack: ["NestJS (ESM)", "TypeScript", "PostgreSQL (TypeORM)", "Redis", "BullMQ"],
  capabilities: [
    { title: "Recurring health checks", text: "Automated, scheduled monitoring of your services." },
    { title: "Transactional state machine", text: "Reliable, ACID-backed tracking of each incident’s lifecycle." },
    { title: "Asynchronous alert dispatch", text: "Non-blocking, queue-driven notifications powered by Redis and BullMQ." },
  ],
}];
export interface Member { name: string; role: string; bio?: string; avatar?: string; links: Social[] }
export interface Social { label: string; href: string }
// TODO: replace every "#" with real links.
export const socials: Social[] = [{ label: "GitHub", href: "#" }, { label: "Discord", href: "#" }];
const links: Social[] = [{ label: "GitHub", href: "#" }, { label: "LinkedIn", href: "#" }, { label: "X", href: "#" }];
export const team: Member[] = [
  { name: "Kunal Pal", role: "Cofounder · Architecture and design", links },
  { name: "Kushal Mondal", role: "Cofounder · CTO", links },
];
