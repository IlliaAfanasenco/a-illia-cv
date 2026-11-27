import { Quote } from "@/components/ui/Quote";

interface ChapterBodyProps {
  paragraphs: readonly string[];
  quote?: string | null;
}

export function ChapterBody({ paragraphs, quote }: ChapterBodyProps) {
  return (
    <div className="flex max-w-[52rem] flex-col gap-4 leading-normal text-muted">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {quote && <Quote className="mt-3">{quote}</Quote>}
    </div>
  );
}
