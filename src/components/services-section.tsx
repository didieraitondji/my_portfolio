import { siteConfig } from "@/config/site";

type ServiceTone = "primary" | "secondary" | "tertiary";

const iconGradient: Record<ServiceTone, string> = {
  primary:
    "bg-linear-to-br from-primary to-primary-container text-on-primary-container",
  secondary:
    "bg-linear-to-br from-secondary to-secondary-container text-on-secondary-container",
  tertiary:
    "bg-linear-to-br from-tertiary to-tertiary-container text-on-tertiary-container",
};

export function ServicesSection() {
  const { services } = siteConfig;

  return (
    <section id="services" className="px-8 py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-16 font-headline text-4xl font-bold">
          {services.title}
        </h2>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {services.items.map((item) => (
            <div
              key={item.title}
              className={`rounded-xl border border-outline-variant/10 bg-surface-container p-8 transition-all hover:-translate-y-2 ${
                item.featured
                  ? "shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
                  : ""
              }`}
            >
              <div
                className={`mb-8 flex h-14 w-14 items-center justify-center rounded-xl ${iconGradient[item.tone as ServiceTone]}`}
              >
                <span className="material-symbols-outlined text-3xl" aria-hidden>
                  {item.icon}
                </span>
              </div>
              <h3 className="mb-4 font-headline text-2xl font-bold">
                {item.title}
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-on-surface-variant">
                {item.description}
              </p>
              <div className="font-label text-xl text-secondary">
                {item.price}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
