/**
 * TODO: placeholder cover. Replace with the real cover image of
 * "The CISO on the Razor's Edge" once Steve supplies it.
 */
export function BookCover({ title, author }: { title: string; author: string }) {
  return (
    <div
      role="img"
      aria-label={`Cover of ${title} by ${author}`}
      className="relative flex aspect-[2/3] w-full flex-col justify-between overflow-hidden rounded-r-md rounded-l-sm bg-navy p-6 text-white shadow-[12px_18px_40px_-18px_rgba(1,28,64,0.7)] ring-1 ring-white/10"
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/40 to-transparent" />
      <span aria-hidden="true" className="absolute top-1/2 right-0 left-0 h-px -rotate-12 bg-gradient-to-r from-transparent via-sky to-transparent" />
      <p className="text-[0.6rem] font-semibold tracking-[0.25em] text-sky uppercase">An executive guide</p>
      <p className="font-serif text-2xl leading-tight font-semibold">{title}</p>
      <p className="text-xs tracking-[0.2em] text-cream uppercase">{author}</p>
    </div>
  );
}
