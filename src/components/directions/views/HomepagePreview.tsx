import React, { useState } from "react";
import heroImage from "@/assets/share-home-photo.jpg";
import {
  ArrowRight,
  BriefcaseBusiness,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

import { CLIENT_BRANDS } from "../../../data/clientBrands";
import { ClientsMarquee } from "../../home/Marquees";
import { SectionHeading } from "../../home/SectionHeading";

interface HomepagePreviewProps {
  direction?: string;
  onOpenBriefWizard: () => void;
  onSelectScreen: (screen: string) => void;
}

/** A focused homepage: one promise, one portfolio, one process and one quote form. */
export const HomepagePreview: React.FC<HomepagePreviewProps> = ({
  onOpenBriefWizard,
  onSelectScreen,
}) => {
  const [pricingCurrency, setPricingCurrency] = useState<"NGN" | "USD">("NGN");
  const [quote, setQuote] = useState({
    fullName: "",
    organization: "",
    contact: "",
    service: "Website",
    budget: "",
    brief: "",
  });

  const scrollToQuote = () => {
    document.getElementById("quote-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const quoteDetails = `Name: ${quote.fullName}\nCompany / Organization: ${quote.organization}\nEmail or WhatsApp: ${quote.contact}\nService needed: ${quote.service}\nEstimated budget: ${quote.budget}\nProject brief: ${quote.brief}`;
  const whatsappQuoteUrl = `https://wa.me/2349029932794?text=${encodeURIComponent(`NDH Agency project quote request\n\n${quoteDetails}`)}`;

  const submitQuote = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Project quote request — ${quote.organization || quote.fullName}`,
    );
    window.location.href = `mailto:agency@ndhnet.com?subject=${subject}&body=${encodeURIComponent(quoteDetails)}`;
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
      <section className="gw-band gw-band-hero ndh-home-hero relative overflow-hidden pt-14 pb-16 sm:pt-16 sm:pb-20">
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          width={1200}
          height={630}
          fetchPriority="high"
          decoding="async"
          className="ndh-home-hero-image"
        />
        <div className="ndh-home-hero-scrim" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <div className="gw-eyebrow animate-rise-in mx-auto text-xs shadow-lg backdrop-blur-md">
              <span className="gw-eyebrow-dot" aria-hidden="true" />
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>NDH AGENCY · WEB, BRAND & SOFTWARE ENGINEERING</span>
            </div>

            <h1 className="font-display text-4xl leading-[1.08] font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
              Custom Websites, Brand Systems, and Full-Stack Software Engineered for Growth.
            </h1>

            <p className="mx-auto max-w-3xl text-base leading-relaxed text-[var(--eco-on-dark-muted)] sm:text-xl">
              We design, build, and launch web apps, company platforms, and practical AI tools for
              startups, schools, and organizations in Nigeria and worldwide.
            </p>

            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              <button
                onClick={scrollToQuote}
                className="from-eco-electric to-eco-cyan text-eco-dark inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r px-8 py-4 text-sm font-extrabold shadow-2xl shadow-cyan-500/25 transition-transform hover:scale-[1.03] active:scale-95 sm:w-auto"
              >
                Start a Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                onClick={() => onSelectScreen("contact")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-cyan-200/30 bg-cyan-300/15 px-6 py-4 text-sm font-bold text-white hover:bg-cyan-300/25 sm:w-auto"
              >
                Book 15-Min Intro Call
              </button>
              <a
                href="https://wa.me/2349029932794"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/[0.08] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-white/[0.15] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 border-t border-white/15 pt-5 text-xs font-semibold text-white/90 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Dedicated PM",
              "100% Code Ownership",
              "GMT+1 Global Timezone Overlap",
              "Milestone Payments",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientsMarquee />

      <section className="gw-band gw-band-porcelain gw-band-roomy scroll-mt-24" id="services">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our services"
            title="Digital tools for your next stage of growth"
            description="Four focused services. One team to design, build and launch your project."
          />
          <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              {
                icon: BriefcaseBusiness,
                title: "Corporate & High-Converting Websites",
                description:
                  "Custom company websites, landing pages, search setup and multilingual support.",
              },
              {
                icon: Layers,
                title: "Full-Stack Web Apps & SaaS MVPs",
                description:
                  "Portals, dashboards, booking systems and databases built around how you work.",
              },
              {
                icon: Sparkles,
                title: "Brand Identity & UI/UX Design",
                description: "Logos, design systems, pitch decks and clear product interfaces.",
              },
              {
                icon: Zap,
                title: "Practical AI & Workflow Automation",
                description:
                  "AI assistants, WhatsApp tools and internal systems that reduce repeat work.",
              },
            ].map(({ icon: Icon, title, description }) => (
              <article key={title} className="gw-card flex min-w-0 flex-col gap-5 p-6 sm:p-8">
                <Icon className="h-7 w-7 text-brand-soft" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold">{title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
                <button
                  onClick={onOpenBriefWizard}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white sm:w-fit"
                >
                  Discuss this service <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="selected-work" className="gw-band gw-band-white gw-band-roomy scroll-mt-24">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Selected work"
            title="Real platforms. Live and ready to view."
            description="Explore some of the systems built by NDH and our client teams."
          />
          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENT_BRANDS.slice(0, 6).map((project) => (
              <article
                key={project.name}
                className="gw-card flex min-w-0 flex-col gap-4 p-5 sm:p-6"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={project.logo.url}
                    alt={`${project.name} logo`}
                    width={56}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 shrink-0 rounded-xl border border-border bg-surface object-contain p-1"
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-brand-soft">
                      {project.category}
                    </p>
                    <h3 className="mt-1 break-words font-display text-xl font-bold">
                      {project.name}
                    </h3>
                  </div>
                </div>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-2.5 py-1 text-[10px] font-semibold text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-soft hover:underline"
                >
                  View Live <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
          <div className="text-center">
            <button
              onClick={() => onSelectScreen("case-study")}
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-soft hover:underline"
            >
              See all case studies <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section id="process" className="gw-band gw-band-porcelain gw-band-roomy scroll-mt-24">
        <div className="mx-auto max-w-7xl space-y-9 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="A clear path from idea to launch"
            description="You know what happens next, who is responsible and what you are paying for."
          />
          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [
                "Discovery & written quote",
                "We learn what you need, then agree on the work, price and timing in writing.",
              ],
              ["Design & plan", "We map the pages, user flows and system before the build starts."],
              [
                "Build & test",
                "We develop your product and test it with you on phones and computers.",
              ],
              [
                "Launch & support",
                "We put it live, hand over access and stay available for support.",
              ],
            ].map(([title, description], index) => (
              <li key={title} className="gw-card min-w-0 p-6">
                <span className="font-mono text-sm font-black text-brand-soft">0{index + 1}</span>
                <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pricing" className="gw-band gw-band-white gw-band-roomy scroll-mt-24">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              align="left"
              eyebrow="Clear starting points"
              title="Simple packages. A quote made for you."
              description="Choose the closest starting point. We confirm the full price before work begins."
            />
            <div
              className="inline-flex w-fit rounded-xl border border-border bg-surface-raised p-1"
              role="group"
              aria-label="Pricing currency"
            >
              {(["NGN", "USD"] as const).map((currency) => (
                <button
                  key={currency}
                  type="button"
                  onClick={() => setPricingCurrency(currency)}
                  aria-pressed={pricingCurrency === currency}
                  className={`rounded-lg px-4 py-2 text-xs font-bold ${pricingCurrency === currency ? "bg-primary text-white" : "text-muted-foreground"}`}
                >
                  {currency === "NGN" ? "₦ NGN" : "$ USD"}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                title: "Launch Website",
                ngn: "₦150,000",
                usd: "$150",
                details:
                  "1–5 pages, mobile-ready design, search setup, domain and SSL help, and WhatsApp contact.",
              },
              {
                title: "Growth Business Platform",
                ngn: "₦400,000",
                usd: "$400",
                details:
                  "A custom company site or portal, admin tools, payment setup and priority support.",
              },
              {
                title: "Custom SaaS / Enterprise Build",
                ngn: "₦950,000+",
                usd: "$950+",
                details:
                  "A full web app with custom data, secure accounts, integrations and a dedicated project lead.",
              },
            ].map((plan) => (
              <article key={plan.title} className="gw-card flex min-w-0 flex-col gap-4 p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold">{plan.title}</h3>
                <p className="font-display text-3xl font-black text-brand-soft">
                  From {pricingCurrency === "NGN" ? plan.ngn : plan.usd}
                </p>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  {plan.details}
                </p>
                <button
                  type="button"
                  onClick={scrollToQuote}
                  className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white"
                >
                  Request a Quote
                </button>
              </article>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Exact quotes are confirmed in writing before work begins.
          </p>
        </div>
      </section>

      <section id="faq" className="gw-band gw-band-porcelain gw-band-roomy scroll-mt-24">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions before we start?"
            description="Straight answers about working with NDH Agency."
          />
          <div className="space-y-3">
            {[
              [
                "How does a project begin?",
                "Send your goals through the quote form. We review them and confirm the work, price and timing in writing.",
              ],
              [
                "Who owns the finished work?",
                "You own your project code and approved creative work as stated in your written agreement.",
              ],
              [
                "Can you work outside Nigeria?",
                "Yes. We work remotely with startups, schools and organizations worldwide.",
              ],
              [
                "How do payments work?",
                "We agree on payments in writing and can link them to approved project milestones.",
              ],
            ].map(([question, answer]) => (
              <details key={question} className="gw-card group p-5">
                <summary className="cursor-pointer list-none font-bold marker:hidden">
                  {question}
                  <span className="float-right text-brand-soft">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="quote-form" className="gw-band gw-band-white gw-band-roomy scroll-mt-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="gw-card space-y-7 p-6 sm:p-10">
            <SectionHeading
              eyebrow="Request a Project Quote"
              title="Tell us what you want to build."
              description="Share a few details. We will reply with the next steps and a written quote."
            />
            <form onSubmit={submitQuote} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-sm font-semibold">
                Full Name
                <input
                  required
                  autoComplete="name"
                  value={quote.fullName}
                  onChange={(e) => setQuote({ ...quote, fullName: e.target.value })}
                  className="w-full min-w-0 rounded-xl border border-border bg-surface-raised px-4 py-3 text-sm font-normal"
                />
              </label>
              <label className="space-y-1.5 text-sm font-semibold">
                Company / Organization
                <input
                  required
                  autoComplete="organization"
                  value={quote.organization}
                  onChange={(e) => setQuote({ ...quote, organization: e.target.value })}
                  className="w-full min-w-0 rounded-xl border border-border bg-surface-raised px-4 py-3 text-sm font-normal"
                />
              </label>
              <label className="space-y-1.5 text-sm font-semibold">
                Email or WhatsApp Number
                <input
                  required
                  value={quote.contact}
                  onChange={(e) => setQuote({ ...quote, contact: e.target.value })}
                  className="w-full min-w-0 rounded-xl border border-border bg-surface-raised px-4 py-3 text-sm font-normal"
                />
              </label>
              <label className="space-y-1.5 text-sm font-semibold">
                Service Needed
                <select
                  value={quote.service}
                  onChange={(e) => setQuote({ ...quote, service: e.target.value })}
                  className="w-full min-w-0 rounded-xl border border-border bg-surface-raised px-4 py-3 text-sm font-normal"
                >
                  <option>Website</option>
                  <option>Web App/SaaS</option>
                  <option>Branding</option>
                  <option>AI Integration</option>
                </select>
              </label>
              <label className="space-y-1.5 text-sm font-semibold sm:col-span-2">
                Estimated Budget
                <select
                  required
                  value={quote.budget}
                  onChange={(e) => setQuote({ ...quote, budget: e.target.value })}
                  className="w-full min-w-0 rounded-xl border border-border bg-surface-raised px-4 py-3 text-sm font-normal"
                >
                  <option value="" disabled>
                    Select a starting range
                  </option>
                  <option>₦150,000 / $150</option>
                  <option>₦400,000 / $400</option>
                  <option>₦950,000+ / $950+</option>
                  <option>To be discussed</option>
                </select>
              </label>
              <label className="space-y-1.5 text-sm font-semibold sm:col-span-2">
                Project Brief
                <textarea
                  required
                  rows={5}
                  value={quote.brief}
                  onChange={(e) => setQuote({ ...quote, brief: e.target.value })}
                  placeholder="What do you want to build, and what should it help you achieve?"
                  className="w-full min-w-0 resize-y rounded-xl border border-border bg-surface-raised px-4 py-3 text-sm font-normal"
                />
              </label>
              <div className="flex flex-col gap-3 pt-2 sm:col-span-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white sm:w-auto"
                >
                  Submit Quote Request <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={whatsappQuoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-raised px-6 py-3.5 text-sm font-bold sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-success" />
                  Send via WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
