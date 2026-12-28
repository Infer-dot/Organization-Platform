import { socials, team } from "@/lib/content";
import { SiDiscord, SiGithub } from "react-icons/si";
import SocialLinks from "./SocialLinks";
export default function Team() {
  return (
    <section id="developers" className="wrap py-24">
      <h2 className="h2">The developers</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {team.map((m) => (
          <article key={m.name} className="card flex gap-5">
            {m.avatar ? <img src={m.avatar} alt="" className="h-16 w-16 rounded-full object-cover" /> : <div aria-hidden className="h-16 w-16 shrink-0 rounded-full bg-soft" />}
            <div>
              <h3 className="font-display text-xl font-bold">{m.name}</h3>
              <p className="text-sm text-deep">{m.role}</p>
              {m.bio && <p className="mt-3 text-body">{m.bio}</p>}
              <div className="h-3" />
              <SocialLinks links={m.links} />
            </div>
          </article>
        ))}
      </div>
      <h3 className="mt-16 font-display text-3xl font-extrabold">Find Infer</h3>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {socials.map((s) => (
          <a key={s.label} href={s.href} className="group flex items-center gap-5 rounded-2xl bg-navy p-8 text-white transition hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none">
            <span className="text-cyan transition group-hover:scale-110">{s.label === "GitHub" ? <SiGithub aria-hidden className="h-12 w-12 text-white" /> : <SiDiscord aria-hidden className="h-12 w-12 text-[#5865F2]" />}</span>
            <span>
              <span className="block font-display text-2xl font-bold">{s.label}</span>
              <span className="text-neutral-300">{s.label === "GitHub" ? "See our code" : "Join the conversation"}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
