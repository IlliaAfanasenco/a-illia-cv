import type { SectionId } from "@/config/navigation";

export interface NavItem {
  id: SectionId;
  label: string;
  href: string;
}
