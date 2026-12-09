import React from "react";

import { CLIENT_BRANDS } from "../../data/clientBrands";
import { DEPARTMENT_MARQUEE } from "../../data/agencyDepartments";
import { useCurrencyLanguage } from "../../lib/currencyLanguageStore";

/** Continuous services ticker. It becomes static when reduced motion is requested. */
export const ServicesMarquee: React.FC = () => {
  const items = [...DEPARTMENT_MARQUEE, ...DEPARTMENT_MARQUEE];

  return (
    <div
      aria-label="16 service departments"
      className="overflow-hidden border-b border-border bg-surface-raised py-3.5"
    >
      <div className="gw-marquee gw-marquee-fast">
        <div className="gw-marquee-track">
          {items.map((dept, i) => {
            const Icon = dept.icon;
            return (
              <span key={`${dept.id}-${i}`} className="gw-marquee-item">
                <Icon aria-hidden="true" />
                <span className="font-bold tracking-wide text-foreground/80">{dept.label}</span>
                <span className="gw-marquee-dot" aria-hidden="true">
                  •
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/** Real client brands, each linked to its live public destination. */
export const ClientsMarquee: React.FC = () => {
  const { t } = useCurrencyLanguage();
  const clients = [...CLIENT_BRANDS, ...CLIENT_BRANDS];

  return (
    <section aria-label={t("marquee_heading")} className="gw-band gw-band-white gw-band-tight">
      <div className="mx-auto mb-3 max-w-7xl px-4 text-center">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
          {t("marquee_heading")}
        </span>
      </div>
      <div className="gw-marquee gw-marquee-slow">
        <div className="gw-marquee-track">
          {clients.map((client, i) => (
            <a
              key={`${client.name}-${i}`}
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              className="gw-marquee-item rounded-full border border-border bg-surface px-4 py-2 shadow-sm transition hover:border-primary hover:text-brand-soft"
            >
              <img
                src={client.logo.url}
                alt=""
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
                className="h-9 w-9 rounded-lg object-contain"
              />
              <span className="font-bold text-foreground/80">{client.name}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
