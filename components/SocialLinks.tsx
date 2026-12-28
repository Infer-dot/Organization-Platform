import type { Social } from "@/lib/content";
export default function SocialLinks({ links }: { links: Social[] }) {
  return (
    <ul className="flex flex-wrap gap-4 text-sm font-bold">
      {links.map((l) => <li key={l.label}><a className="underline-offset-4 hover:underline" href={l.href}>{l.label}</a></li>)}
    </ul>
  );
}
