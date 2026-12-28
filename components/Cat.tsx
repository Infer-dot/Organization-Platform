/** Infer's mascot (public/mascot.webp): floats gently and leans in on hover. */
export default function Cat() {
  return (
    <div className="group mx-auto w-full max-w-[340px]">
      <div className="bob">
        <img src="/mascot.webp" alt="Infer’s mascot, a cat in sunglasses and an Infer T-shirt" loading="lazy"
          className="w-full origin-bottom drop-shadow-xl transition duration-300 group-hover:-rotate-3 group-hover:scale-105 motion-reduce:transform-none" />
      </div>
      <div aria-hidden className="mx-auto h-3 w-2/3 rounded-[50%] bg-navy/15 blur-sm" />
    </div>
  );
}
