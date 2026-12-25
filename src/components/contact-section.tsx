import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/config/site";

type SocialTone = "primary" | "surface" | "secondary";

const socialHover: Record<SocialTone, string> = {
  primary: "hover:bg-primary hover:text-on-primary",
  surface: "hover:bg-on-surface hover:text-background",
  secondary: "hover:bg-secondary hover:text-on-secondary",
};

export function ContactSection() {
  const { contact } = siteConfig;

  return (
    <section id="contact" className="bg-surface-container-low px-8 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <h2 className="mb-8 font-headline text-5xl font-bold leading-tight">
              {contact.titleBeforeBreak}
              <br />
              <span className="text-primary">{contact.titleAccent}</span>
            </h2>
            <p className="mb-12 text-lg text-on-surface-variant">
              {contact.intro}
            </p>
            <div className="space-y-6">
              <div className="group flex items-center gap-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container-high text-primary transition-transform group-hover:scale-110">
                  <span className="material-symbols-outlined" aria-hidden>
                    mail
                  </span>
                </div>
                <div>
                  <p className="font-label text-xs uppercase text-on-surface-variant">
                    Email
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-headline font-bold text-on-surface hover:text-primary"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>
              <div className="group flex items-center gap-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container-high text-secondary transition-transform group-hover:scale-110">
                  <span className="material-symbols-outlined" aria-hidden>
                    location_on
                  </span>
                </div>
                <div>
                  <p className="font-label text-xs uppercase text-on-surface-variant">
                    Localisation
                  </p>
                  <p className="font-headline font-bold">{contact.location}</p>
                </div>
              </div>
            </div>
            <div className="mt-16 flex flex-wrap gap-4">
              {contact.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex h-12 w-12 items-center justify-center rounded-full border border-outline-variant text-center text-[10px] font-medium leading-tight transition-all sm:text-xs ${socialHover[s.tone as SocialTone]}`}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-surface-container p-10 shadow-2xl">
            <div className="absolute right-0 top-0 p-8">
              <span
                className="material-symbols-outlined text-8xl text-primary/10"
                aria-hidden
              >
                send
              </span>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
