const paths = {
  shield: "M24 5 40 11V23C40 33 33 40 24 43 15 40 8 33 8 23V11Z M16 24 22 30 33 18",
  tools: "M16 14 6 24 16 34 M32 14 42 24 32 34 M28 9 20 39",
  lean: "M27 4 11 27H23L21 44 37 20H25Z",
  window: "M6 9H42V39H6Z M6 17H42 M13 25 19 29 13 33 M23 33H33",
  api: "M24 6V18 M24 18 10 34 M24 18 38 34 M6 34H14V42H6Z M34 34H42V42H34Z M20 4H28",
  chat: "M7 9H41V33H22L12 41V33H7Z M16 21H17 M24 21H25 M32 21H33",
};
export type IconName = keyof typeof paths;
export default function Icon({ name, className = "h-12 w-12" }: { name: IconName; className?: string }) {
  return (
    <span aria-hidden className={`icon3d ${className}`}>
      <span>
        {[2, 1, 0].map((depth) => (
          <svg key={depth} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"
            style={{ transform: `translateZ(${-depth * 2}px)`, opacity: depth ? 0.22 / depth : 1 }}>
            <path d={paths[name]} />
          </svg>
        ))}
      </span>
    </span>
  );
}
