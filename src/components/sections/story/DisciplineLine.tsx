import { Fragment } from "react";
import { Container } from "@/components/layout/Container";

export function DisciplineLine({ items }: { items: readonly string[] }) {
  return (
    <div className="border-b border-line">
      <Container>
        <p
          data-reveal-group
          className="flex flex-col py-block font-display text-[length:clamp(1.75rem,3.2vw,3.75rem)] leading-tight font-semibold tracking-tight uppercase lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-4"
        >
          {items.map((item, index) => (
            <Fragment key={item}>
              {index > 0 && (
                <span aria-hidden="true" className="text-accent">
                  ×
                </span>
              )}
              <span>{item}</span>
            </Fragment>
          ))}
        </p>
      </Container>
    </div>
  );
}
