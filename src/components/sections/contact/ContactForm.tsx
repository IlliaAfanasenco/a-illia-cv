"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { Dictionary } from "@/i18n/getDictionary";
import { createMailtoLink } from "@/lib/mailto";
import { controlClass, FormField } from "./FormField";

const MESSAGE_LIMIT = 500;

/**
 * Prepares an email in the visitor's mail app. No server or third-party service
 * receives the data. Replace `onSubmit` to post to an API later.
 */
export function ContactForm({
  email,
  t,
}: {
  email: string | null;
  t: Dictionary["contact"]["form"];
}) {
  const [length, setLength] = useState(0);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    window.location.href = createMailtoLink(email, {
      subject: `${field("type")} — ${field("name")}`,
      lines: [field("message"), "", field("name"), field("email"), field("company")],
    });
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-x-6 gap-y-8 border border-line bg-surface p-5 sm:grid-cols-2 sm:p-10"
    >
      <FormField label={t.name} required>
        <input
          name="name"
          required
          autoComplete="name"
          placeholder={t.namePlaceholder}
          className={controlClass}
        />
      </FormField>
      <FormField label={t.email} required>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={t.emailPlaceholder}
          className={controlClass}
        />
      </FormField>
      <FormField label={t.company}>
        <input
          name="company"
          autoComplete="organization"
          placeholder={t.companyPlaceholder}
          className={controlClass}
        />
      </FormField>
      <FormField label={t.type}>
        <select name="type" className={`${controlClass} bg-surface`}>
          {t.types.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </FormField>
      <FormField label={t.message} required className="sm:col-span-2">
        <textarea
          name="message"
          required
          rows={5}
          maxLength={MESSAGE_LIMIT}
          placeholder={t.messagePlaceholder}
          onChange={(event) => setLength(event.target.value.length)}
          className={`${controlClass} resize-y`}
        />
      </FormField>
      <p className="-mt-6 text-right text-xs text-subtle sm:col-span-2">
        {length}/{MESSAGE_LIMIT} {t.characters}
      </p>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <Button type="submit" disabled={!email}>
          {t.submit}
          <Icon name="arrowRight" />
        </Button>
        <p className="max-w-[22rem] text-xs text-muted">
          {email ? t.mailNote : t.unavailable}
        </p>
      </div>
    </form>
  );
}
