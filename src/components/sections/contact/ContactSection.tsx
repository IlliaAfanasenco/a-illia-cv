import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TagList } from "@/components/ui/TagList";
import { site } from "@/config/site";
import { social } from "@/config/social";
import { availability } from "@/content/contact";
import type { SectionProps } from "../types";
import { ContactForm } from "./ContactForm";
import { ContactLinks } from "./ContactLinks";

export function ContactSection({ locale, t }: SectionProps) {
  const { contact } = t;
  const label = "font-display text-label text-subtle uppercase";

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-canvas">
      <Container className="py-section">
        <SectionHeading
          id="contact-title"
          eyebrow={contact.eyebrow}
          title={contact.title}
          size="display"
        />

        <div className="mt-block grid items-start gap-block lg:grid-cols-[1fr_48%]">
          <div data-reveal className="max-w-[40rem]">
            <div className="flex flex-col gap-4 leading-normal text-muted">
              {contact.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <h3 className={`mt-10 ${label}`}>{contact.availableFor}</h3>
            <TagList items={availability[locale]} variant="filled" className="mt-3" />
            <h3 className={`mt-10 ${label}`}>{contact.location}</h3>
            <p className="mt-3 flex items-center gap-3 font-display text-lg">
              <Icon name="pin" className="size-5 text-accent" />
              {site.location.city}, {t.hero.location.split(",")[0]}
            </p>
            <h3 className={`mt-10 mb-3 ${label}`}>{contact.links}</h3>
            <ContactLinks locale={locale} t={t} />
          </div>
          <div data-reveal>
            <ContactForm email={social.email} t={contact.form} />
          </div>
        </div>
      </Container>
    </section>
  );
}
