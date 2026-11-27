"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { buttonClass } from "@/components/ui/Button";
import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";

export default function NotFound() {
  const { locale } = useParams<{ locale: string }>();
  const current = isLocale(locale) ? locale : defaultLocale;
  const { notFound } = getDictionary(current);

  return (
    <Container className="flex min-h-svh flex-col items-start justify-center gap-8">
      <h1 className="text-display">{notFound.title}</h1>
      <Link href={`/${current}`} className={buttonClass()}>
        {notFound.action}
      </Link>
    </Container>
  );
}
