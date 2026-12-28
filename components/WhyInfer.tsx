import Cat from "./Cat";
import Icon, { type IconName } from "./Icon";
const points: [IconName, string, string][] = [
  ["tools", "Developer tools", "Plug-in infrastructure."],
  ["window", "Custom software", "Built around your workflow."],
  ["api", "APIs and backends", "Services, queues, integrations."],
  ["lean", "No bloat", "Clean APIs, modern stacks."],
];
export default function WhyInfer() {
  return (
    <section id="why" className="wrap py-16">
      <div className="grid items-center gap-10 rounded-3xl border border-cyan/40 bg-cyan/10 p-7 backdrop-blur-sm md:grid-cols-[1.3fr_1fr] md:p-14">
        <div>
          <h2 className="h2">What we build</h2>
          <ul className="mt-8 space-y-3">
            {points.map(([icon, title, text]) => (
              <li key={title} className="grid grid-cols-[56px_1fr] items-center gap-4 rounded-2xl bg-white/80 p-4 text-deep transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-cyan/10"><Icon name={icon} className="h-8 w-8" /></span>
                <div><h3 className="text-lg font-bold text-black">{title}</h3><p className="text-body">{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
        <Cat />
      </div>
    </section>
  );
}
