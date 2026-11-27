import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { sectionIds } from "@/config/navigation";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { Container } from "./Container";
import { CvButton } from "./CvButton";
import { HeaderNav } from "./HeaderNav";
import { HeaderShell } from "./HeaderShell";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import type { NavItem } from "./types";

export function SiteHeader({ locale, t }: { locale: Locale; t: Dictionary }) {
  const items: NavItem[] = sectionIds.map((id) => ({
    id,
    label: t.nav[id],
    href: `/${locale}#${id}`,
  }));
  const [first, last] = site.brand.split(".");
  const talkLink = (
    <Link href={`/${locale}#contact`} className={buttonClass({ size: "small" })}>
      {t.common.letsTalk}
    </Link>
  );

  return (
    <HeaderShell>
      <Container className="flex h-header items-center justify-between gap-4">
        <Link
          href={`/${locale}#home`}
          aria-label={t.header.homeLabel}
          className="font-display text-sm font-bold tracking-[0.25em]"
        >
          {first}
          <span className="text-accent">.</span>
          {last}
        </Link>

        <HeaderNav items={items} label={t.header.navigationLabel} />

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher locale={locale} label={t.header.languageLabel} />
          </div>
          <div className="hidden 2xl:block">
            <CvButton locale={locale} label={t.common.downloadCv} />
          </div>
          <div className="hidden sm:block">{talkLink}</div>
          <MobileMenu
            items={items}
            labels={{
              open: t.header.openMenu,
              close: t.header.closeMenu,
              navigation: t.header.navigationLabel,
            }}
          >
            <LanguageSwitcher locale={locale} label={t.header.languageLabel} />
            <CvButton locale={locale} label={t.common.downloadCv} />
            {talkLink}
          </MobileMenu>
        </div>
      </Container>
    </HeaderShell>
  );
}
