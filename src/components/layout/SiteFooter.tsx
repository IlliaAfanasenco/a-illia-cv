import { Icon } from "@/components/ui/Icon";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/getDictionary";
import { Container } from "./Container";
import { Marquee } from "./Marquee";

export function SiteFooter({ t }: { t: Dictionary }) {
  return (
    <footer className="bg-raised print:hidden">
      <Marquee phrases={t.footer.motto} />
      <Container className="flex flex-col gap-4 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {site.copyrightYear} {site.name}. {t.footer.rights}
        </p>
        <p className="font-display text-label uppercase">
          {site.location.city} · {site.location.countryCode}
        </p>
        <a href="#content" className="flex items-center gap-2 hover:text-cream">
          {t.footer.backToTop}
          <Icon name="arrowUp" />
        </a>
      </Container>
    </footer>
  );
}
