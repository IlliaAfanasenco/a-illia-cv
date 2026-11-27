import { cn } from "@/lib/cn";

const paths = {
  arrowRight: "M4 12h16m-6-6 6 6-6 6",
  arrowUp: "M12 20V4m-6 6 6-6 6 6",
  arrowUpRight: "M7 17 17 7M8 7h9v9",
  download: "M12 4v11m-5-5 5 5 5-5M5 20h14",
  pin: "M12 21s7-5.700 7-11.500a7 7 0 0 0-14 0C5 15.300 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  linkedin: "M5 10v9M5 5.5v.010M10 19v-9m0 4a4 4 0 0 1 8 0v5",
  github:
    "M9 19c-4 1.300-4-2-6-2.500M15 21v-3.500c0-1 .1-1.400-.5-2 2.800-.3 5.500-1.400 5.500-6a4.6 4.6 0 0 0-1.300-3.200 4.3 4.3 0 0 0-.1-3.2s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.800 5.400 3.1 5.4 3.1a4.3 4.3 0 0 0-.1 3.200A4.6 4.6 0 0 0 4 9.5c0 4.6 2.700 5.700 5.500 6-.6.6-.6 1.200-.5 2V21",
  instagram: "M4 4h16v16H4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm5-9.500v.010",
  tiktok: "M14 3v12.500a4 4 0 1 1-4-4M14 3c.5 3 2.500 5 6 5.2",
  globe:
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18Z",
  file: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  link: "M10 14a4 4 0 0 0 6 0l3-3a4.2 4.2 0 0 0-6-6l-1 1m2 4a4 4 0 0 0-6 0l-3 3a4.2 4.2 0 0 0 6 6l1-1",
  menu: "M4 8h16M4 16h16",
  close: "M6 6l12 12M18 6 6 18",
  check: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-4-9 3 3 5-6",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-10v5m0-8.500v.010",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("size-4 shrink-0", className)}
    >
      <path d={paths[name]} />
    </svg>
  );
}
