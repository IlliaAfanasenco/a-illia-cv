import { site } from "@/config/site";

export function HeroName() {
  return (
    <h1 className="font-display text-hero font-semibold uppercase lg:text-hero-wide">
      <span className="block animate-rise [animation-delay:80ms]">{site.firstName} </span>
      <span className="block animate-rise [animation-delay:180ms]">
        {site.lastName}
        <span aria-hidden="true" className="text-accent">
          .
        </span>
      </span>
    </h1>
  );
}
