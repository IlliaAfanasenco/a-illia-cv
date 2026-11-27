import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/config";

/** Downloads the PDF when one is configured, otherwise opens the printable CV. */
export function CvButton({ locale, label }: { locale: Locale; label: string }) {
  const classes = buttonClass({ variant: "outline", size: "small" });
  const content = (
    <>
      <Icon name="download" />
      {label}
    </>
  );

  return site.cvFile ? (
    <a href={site.cvFile} download className={classes}>
      {content}
    </a>
  ) : (
    <Link href={`/${locale}/cv`} className={classes}>
      {content}
    </Link>
  );
}
