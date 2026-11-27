/** Endless motto line. The second copy only exists to close the loop visually. */
export function Marquee({ phrases }: { phrases: readonly string[] }) {
  const sequence = (isCopy: boolean) => (
    <ul aria-hidden={isCopy || undefined} className="flex shrink-0 items-center">
      {phrases.map((phrase) => (
        <li key={phrase} className="px-2 whitespace-nowrap">
          {phrase}
        </li>
      ))}
      <li aria-hidden="true" className="px-4 text-accent">
        ✦
      </li>
    </ul>
  );

  return (
    <div className="overflow-hidden border-y border-line py-[clamp(2.5rem,4.5vw,5rem)] font-display text-title font-semibold">
      <div className="flex w-max animate-marquee motion-reduce:w-auto motion-reduce:animate-none motion-reduce:[&_li]:text-center motion-reduce:[&_li]:whitespace-normal motion-reduce:[&>ul]:shrink motion-reduce:[&>ul]:flex-wrap motion-reduce:[&>ul]:justify-center motion-reduce:[&>ul[aria-hidden]]:hidden">
        {sequence(false)}
        {sequence(true)}
      </div>
    </div>
  );
}
