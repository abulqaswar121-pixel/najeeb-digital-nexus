import React, { useState } from "react";
import heroImage from "@/assets/share-home-photo.jpg";

import { useCurrencyLanguage } from "../../../lib/currencyLanguageStore";
import { useCaseStudies } from "../../../lib/databaseStore";
import { ClientsMarquee } from "../../home/Marquees";
import { SectionHeading } from "../../home/SectionHeading";
import {
  ShieldCheck,
  ArrowRight,
  LockKeyhole,
  BriefcaseBusiness,
  Layers,
  Zap,
  TrendingUp,
  Quote,
  Sparkles,
  BadgeCheck,
  MessageCircle,
} from "lucide-react";

interface HomepagePreviewProps {
  direction?: string;
  onOpenBriefWizard: () => void;
  onSelectScreen: (screen: string) => void;
}

/**
 * Agency home page — the Academy "Precision Gateway" rhythm.
 *
 * Band order: enterprise hero → client logos → four solution suites + trust,
 * concise delivery path → verified case studies and approved feedback → CTA.
 */
export const HomepagePreview: React.FC<HomepagePreviewProps> = ({
  onOpenBriefWizard,
  onSelectScreen,
}) => {
  const { t } = useCurrencyLanguage();
  const [activeCaseIdx, setActiveCaseIdx] = useState<number>(0);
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
    const subject = encodeURIComponent(`Project quote request — ${quote.organization || quote.fullName}`);
    window.location.href = `mailto:agency@ndhnet.com?subject=${subject}&body=${encodeURIComponent(quoteDetails)}`;
  };

  const caseStudiesData = useCaseStudies();
  const currentCase = caseStudiesData[activeCaseIdx] || caseStudiesData[0];

  // Only case studies that carry recorded client approval and a real quote are
  // shown as feedback — the platform's honesty rule for testimonials.
  const testimonialCases = caseStudiesData
    .filter((c) => c.testimonial && c.clientApprovalRecorded)
    .slice(0, 4);



  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden font-sans">
      {/* ───────── 1. HERO BAND — agency studio background ───────── */}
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
            {/* Animated bureau pill */}
            <div className="gw-eyebrow animate-rise-in mx-auto text-xs shadow-lg backdrop-blur-md">
              <span className="gw-eyebrow-dot" aria-hidden="true" />
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>NDH AGENCY · WEB, BRAND & SOFTWARE ENGINEERING</span>
            </div>

            <h1 className="font-display text-4xl leading-[1.08] font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
              <span className="sr-only">
                Custom Websites, Brand Systems, and Full-Stack Software Engineered for Growth.
              </span>
              <span aria-hidden="true">
                Custom Websites, Brand Systems, and Full-Stack Software Engineered for Growth.
              </span>
            </h1>

            <p className="mx-auto max-w-3xl text-base leading-relaxed text-[var(--eco-on-dark-muted)] sm:text-xl">
              We design, build, and launch production-grade web applications, corporate platforms, and practical AI tools for startups, schools, and organizations in Nigeria and worldwide.
            </p>

            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              <button
                onClick={scrollToQuote}
                className="from-eco-electric to-eco-cyan text-eco-dark inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r px-8 py-4 text-sm font-extrabold shadow-2xl shadow-cyan-500/25 transition-transform hover:scale-[1.03] active:scale-95 sm:w-auto"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
            {["Dedicated Project Manager", "Written Scope & Timeline", "100% Client Code Ownership", "Global Delivery"].map((item) => (
              <div key={item} className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 shrink-0 text-cyan-300" />{item}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 2. WHITE STRIP — real clients only ───────── */}
      <ClientsMarquee />

      {/* Enterprise solution suites */}
      <section className="gw-band gw-band-porcelain gw-band-roomy scroll-mt-24" id="services">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our services" title="Digital engineering for your next stage of growth" description="Four focused capabilities, one senior delivery team, and solutions built around how your organization works." />
          <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              { icon: BriefcaseBusiness, title: "Corporate & High-Converting Websites", description: "Custom business websites, conversion-focused landing pages, search engine optimization, and multilingual support." },
              { icon: Layers, title: "Full-Stack Web Apps & SaaS MVPs", description: "Custom portals, dashboards, booking systems, and scalable databases engineered around your operations." },
              { icon: Sparkles, title: "Brand Identity & UI/UX Design", description: "Distinctive logos, coherent design systems, investor-ready pitch decks, and user-tested interfaces." },
              { icon: Zap, title: "Practical AI & Workflow Automation", description: "Custom AI assistants, WhatsApp bots, and internal business tools that reduce repetitive work." },
            ].map(({ icon: Icon, title, description }) => (
              <article key={title} className="gw-card flex min-w-0 flex-col gap-5 p-6 sm:p-8">
                <Icon className="text-brand-soft h-7 w-7" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold">{title}</h3>
                <p className="text-muted-foreground flex-1 text-sm leading-relaxed">{description}</p>
                <button onClick={onOpenBriefWizard} className="bg-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white sm:w-fit">Scope this Solution <ArrowRight className="h-4 w-4" /></button>
              </article>
            ))}
          </div>
          <div className="rounded-2xl bg-[#091B3F] p-6 text-white sm:p-8">
            <h3 className="font-display text-2xl font-bold">Guaranteed Delivery &amp; Global Payment Protection</h3>
            <ul className="mt-5 grid gap-4 text-sm leading-relaxed text-white/85 md:grid-cols-3">
              <li className="flex gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-cyan-300" />Milestone-based payment protection</li>
              <li className="flex gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-cyan-300" />International payment flexibility (Paystack, International Wire Transfer, or Upwork Direct Contract Escrow)</li>
              <li className="flex gap-3"><LockKeyhole className="h-5 w-5 shrink-0 text-cyan-300" />Mutual NDA before kickoff</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Concise delivery partnership */}
      <section className="gw-band gw-band-white scroll-mt-24 py-12 sm:py-16" id="process">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-brand-soft text-xs font-bold uppercase tracking-wider">Built for delivery</p>
              <h2 className="font-display mt-2 text-2xl font-black tracking-tight sm:text-3xl">A clear path from brief to launch.</h2>
            </div>
            <p className="text-muted-foreground max-w-xl text-sm leading-relaxed">One accountable team takes your project from discovery through architecture and build to a supported launch.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {["Discover", "Architect", "Build", "Launch"].map((step, index) => (
              <div key={step} className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4">
                <span className="text-brand-soft font-mono text-xs font-bold">0{index + 1}</span>
                <span className="font-semibold">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected production work with live public links */}
      <section id="selected-work" className="gw-band gw-band-porcelain gw-band-roomy scroll-mt-24">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Selected work" title="Built, shipped, and working in the real world" description="A few production platforms from across the NDH ecosystem and our client work." />
          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Najeeb Digital Hub", category: "Technology venture studio", description: "Multi-language technology venture studio and ecosystem gateway.", tags: ["Multilingual", "Digital ecosystem"], url: "https://ndhnet.com" },
              { name: "NDH SchoolOS", category: "Education SaaS", description: "School management platform with grading, fee workflows, and parent alerts.", tags: ["School management", "SaaS"], url: "https://ndhnet.com" },
              { name: "NDH ShopOS", category: "Retail technology", description: "Cloud storefront operating system for modern retail merchants.", tags: ["Commerce", "Cloud platform"], url: "https://ndhnet.com" },
              { name: "SureGrade", category: "Consultancy platform", description: "Academic and professional consultancy platform with instant WhatsApp intake.", tags: ["Education", "WhatsApp intake"], url: "https://suregrade.name.ng" },
            ].map((project) => (
              <article key={project.name} className="gw-card flex min-w-0 flex-col gap-4 p-5 sm:p-6">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0"><p className="text-brand-soft text-[10px] font-bold uppercase tracking-wider">{project.category}</p><h3 className="mt-2 break-words font-display text-xl font-bold">{project.name}</h3></div>
                  <span className="shrink-0 rounded-lg bg-brand-subtle p-2"><BriefcaseBusiness className="h-4 w-4 text-brand-soft" /></span>
                </div>
                <p className="text-muted-foreground flex-1 text-sm leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">{project.tags.map((tag) => <span key={tag} className="rounded-full border border-border px-2.5 py-1 text-[10px] font-semibold text-muted-foreground">{tag}</span>)}</div>
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-brand-soft hover:underline">View Live <ArrowRight className="h-4 w-4" /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent starting packages */}
      <section id="pricing" className="gw-band gw-band-white gw-band-roomy scroll-mt-24">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading align="left" eyebrow="Clear starting points" title="Transparent packages. Custom scope." description="Choose the closest starting point. Every engagement is tailored to your requirements." />
            <div className="inline-flex w-fit rounded-xl border border-border bg-surface-raised p-1" role="group" aria-label="Pricing currency">
              {(["NGN", "USD"] as const).map((currency) => <button key={currency} type="button" onClick={() => setPricingCurrency(currency)} aria-pressed={pricingCurrency === currency} className={`rounded-lg px-4 py-2 text-xs font-bold ${pricingCurrency === currency ? "bg-primary text-white" : "text-muted-foreground"}`}>{currency === "NGN" ? "₦ NGN" : "$ USD"}</button>)}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { title: "Launch Website", ngn: "₦150,000", usd: "$150", details: "1–5 pages, mobile-ready, SEO, WhatsApp integration." },
              { title: "Growth Business Platform", ngn: "₦400,000", usd: "$400", details: "Custom multi-page site or portal, admin dashboard, Paystack / Stripe integration." },
              { title: "Custom SaaS / Enterprise", ngn: "₦950,000+", usd: "$950+", details: "Full-stack web app, custom database, authentication, and dedicated engineering lead." },
            ].map((plan) => (
              <article key={plan.title} className="gw-card flex min-w-0 flex-col gap-4 p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold">{plan.title}</h3>
                <p className="font-display text-3xl font-black text-brand-soft">From {pricingCurrency === "NGN" ? plan.ngn : plan.usd}</p>
                <p className="text-muted-foreground flex-1 text-sm leading-relaxed">{plan.details}</p>
                <button type="button" onClick={scrollToQuote} className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white">Request a Quote</button>
              </article>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground">Exact quotes are confirmed in writing before work begins.</p>
        </div>
      </section>

      {/* ───────── 6. WHITE BAND — verified case studies + feedback ───────── */}
      <section className="gw-band gw-band-white gw-band-roomy" id="case-studies">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              align="left"
              eyebrow={t("section_results_badge")}
              title={t("home_results_title")}
              description={t("section_results_desc")}
            />
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
              {caseStudiesData.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCaseIdx(i)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-all ${
                    activeCaseIdx === i
                      ? "bg-primary text-white shadow-lg"
                      : "border-border bg-surface-raised text-muted-foreground hover:border-primary/50 border"
                  }`}
                >
                  {c.clientName}
                </button>
              ))}
            </div>
          </div>

          {/* Active case study spotlight — white container card */}
          {currentCase && (
            <article className="border-border bg-surface grid grid-cols-1 items-center gap-10 rounded-2xl border p-8 shadow-[0_4px_16px_rgba(16,27,64,0.07)] sm:p-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="bg-brand-subtle text-brand-soft border-primary/25 rounded-md border px-3 py-1 text-xs font-bold">
                    {currentCase.industry}
                  </span>
                  {currentCase.year && (
                    <span className="text-muted-foreground font-mono text-xs">
                      {t("label_completed")} {currentCase.year}
                    </span>
                  )}
                  {currentCase.projectDuration && (
                    <span className="text-success font-mono text-xs">
                      • {currentCase.projectDuration}
                    </span>
                  )}
                </div>

                <h3 className="text-foreground font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                  {currentCase.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed">
                  {currentCase.summary ?? currentCase.solution}
                </p>

                {/* Verified metrics — only rendered when real, disclosed data exists */}
                {currentCase.measurableOutcomes.length > 0 && (
                  <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4">
                    {currentCase.measurableOutcomes.slice(0, 4).map((metric, i) => (
                      <div
                        key={i}
                        className="border-border bg-surface-raised rounded-xl border p-3.5"
                      >
                        <div className="text-success font-mono text-lg font-black">
                          {metric.metric}
                        </div>
                        <div className="text-muted-foreground mt-0.5 line-clamp-2 text-[10px]">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="text-muted-foreground flex flex-wrap items-center gap-1.5 text-[11px]">
                    {currentCase.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="border-border bg-surface-raised text-foreground/80 rounded-md border px-2 py-0.5 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </span>
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <button
                    onClick={onOpenBriefWizard}
                    className="bg-primary hover:bg-accent-hover rounded-xl px-5 py-2.5 text-xs font-bold text-white shadow-lg transition-transform hover:scale-[1.03]"
                  >
                    {t("btn_build_similar")}
                  </button>
                  <button
                    onClick={() => onSelectScreen("case-study")}
                    className="text-brand-soft inline-flex items-center gap-1 text-xs font-bold hover:underline"
                  >
                    <span>{t("btn_read_full_dossier")}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="gw-photo-plate border-border bg-slate-950 relative h-72 overflow-hidden rounded-2xl border shadow-xl sm:h-96">
                  <img
                    src={currentCase.heroImage}
                    alt={currentCase.clientName}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="text-slate-300 absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-xl border border-white/10 bg-black/80 p-4 text-xs backdrop-blur-md">
                    <span>
                      {t("label_delivered_by_ndh")} · {currentCase.clientName}
                    </span>
                    {currentCase.clientApprovalRecorded && (
                      <span className="text-emerald-400 flex items-center gap-1 font-mono font-bold">
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        {t("label_verified_project")}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Client feedback — quotes, tags and attribution */}
          <div className="space-y-6 pt-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="gw-eyebrow">
                <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {t("testimonials_badge")}
              </span>
              <h3 className="text-foreground font-display text-xl font-bold tracking-tight sm:text-2xl">
                {t("testimonials_title")}
              </h3>
            </div>
            <p className="text-muted-foreground max-w-3xl text-sm">{t("testimonials_desc")}</p>

            {testimonialCases.length > 0 && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                {testimonialCases.map((csItem) => {
                  const quote = csItem.testimonial!;
                  return (
                    <figure key={csItem.id} className="gw-card gw-card-hover p-6">
                      <Quote className="text-brand-soft h-5 w-5" aria-hidden="true" />
                      <blockquote className="text-muted-foreground mt-3 flex-1 text-sm leading-relaxed">
                        “{quote.quote}”
                      </blockquote>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        <span className="border-border text-muted-foreground rounded-md border bg-surface-raised px-2 py-0.5 font-mono text-[10px] tracking-wide uppercase">
                          {csItem.industry.split("/")[0]?.trim()}
                        </span>
                        {quote.verifiedNDH && (
                          <span className="border-success/30 text-success rounded-md border bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] tracking-wide uppercase">
                            {t("verified")}
                          </span>
                        )}
                      </div>
                      <figcaption className="border-border mt-4 border-t pt-4">
                        <div className="text-foreground text-sm font-bold">{quote.author}</div>
                        <div className="text-muted-foreground text-xs">{quote.title}</div>
                        <div className="text-brand-soft mt-1 font-mono text-[10px] tracking-wide uppercase">
                          {quote.company}
                        </div>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            )}

            <div className="text-center">
              <button
                onClick={() => onSelectScreen("case-study")}
                className="text-brand-soft inline-flex items-center gap-2 text-sm font-bold hover:underline"
              >
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
                {t("home_all_case_studies")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="gw-band gw-band-porcelain gw-band-roomy scroll-mt-24">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="FAQ" title="Questions before we start?" description="Straight answers about working with NDH Agency." />
          <div className="space-y-3">
            {[
              ["How does a project begin?", "Share your goals and requirements through the quote form. We review the brief and confirm a written scope, timeline, and investment before work begins."],
              ["Who owns the finished code and creative work?", "You retain full ownership of client-specific code and approved deliverables as defined in the written agreement."],
              ["Can you work with organizations outside Nigeria?", "Yes. We work remotely with startups, schools, and organizations in Nigeria and worldwide."],
              ["How are payments handled?", "Payments are agreed in writing and can be organized around approved project deliverables and milestones."],
            ].map(([question, answer]) => <details key={question} className="gw-card group p-5"><summary className="cursor-pointer list-none font-bold marker:hidden">{question}<span className="float-right text-brand-soft">+</span></summary><p className="text-muted-foreground mt-3 text-sm leading-relaxed">{answer}</p></details>)}
          </div>
        </div>
      </section>

      <section id="quote-form" className="gw-band gw-band-white gw-band-roomy scroll-mt-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="gw-card space-y-7 p-6 sm:p-10">
            <SectionHeading eyebrow="Request a Project Quote" title="Tell us what you’re building." description="Share a few details and our team will follow up with a written scope and next steps." />
            <form onSubmit={submitQuote} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-sm font-semibold">Full Name<input required autoComplete="name" value={quote.fullName} onChange={(e) => setQuote({ ...quote, fullName: e.target.value })} className="w-full min-w-0 rounded-xl border border-border bg-surface-raised px-4 py-3 text-sm font-normal" /></label>
              <label className="space-y-1.5 text-sm font-semibold">Company / Organization<input required autoComplete="organization" value={quote.organization} onChange={(e) => setQuote({ ...quote, organization: e.target.value })} className="w-full min-w-0 rounded-xl border border-border bg-surface-raised px-4 py-3 text-sm font-normal" /></label>
              <label className="space-y-1.5 text-sm font-semibold">Email or WhatsApp Number<input required value={quote.contact} onChange={(e) => setQuote({ ...quote, contact: e.target.value })} className="w-full min-w-0 rounded-xl border border-border bg-surface-raised px-4 py-3 text-sm font-normal" /></label>
              <label className="space-y-1.5 text-sm font-semibold">Service Needed<select value={quote.service} onChange={(e) => setQuote({ ...quote, service: e.target.value })} className="w-full min-w-0 rounded-xl border border-border bg-surface-raised px-4 py-3 text-sm font-normal"><option>Website</option><option>Web App/SaaS</option><option>Branding</option><option>AI Integration</option></select></label>
              <label className="space-y-1.5 text-sm font-semibold sm:col-span-2">Estimated Budget<select required value={quote.budget} onChange={(e) => setQuote({ ...quote, budget: e.target.value })} className="w-full min-w-0 rounded-xl border border-border bg-surface-raised px-4 py-3 text-sm font-normal"><option value="" disabled>Select a starting range</option><option>₦150,000 / $150</option><option>₦400,000 / $400</option><option>₦950,000+ / $950+</option><option>To be discussed</option></select></label>
              <label className="space-y-1.5 text-sm font-semibold sm:col-span-2">Project Brief<textarea required rows={5} value={quote.brief} onChange={(e) => setQuote({ ...quote, brief: e.target.value })} placeholder="What are you aiming to build, and what would success look like?" className="w-full min-w-0 resize-y rounded-xl border border-border bg-surface-raised px-4 py-3 text-sm font-normal" /></label>
              <div className="flex flex-col gap-3 pt-2 sm:col-span-2 sm:flex-row">
                <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white hover:bg-blue-500 sm:w-auto">Submit Quote Request <ArrowRight className="h-4 w-4" /></button>
                <a href={whatsappQuoteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-raised px-6 py-3.5 text-sm font-bold sm:w-auto"><MessageCircle className="h-4 w-4 text-emerald-600" />Send via WhatsApp</a>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ───────── 7. NAVY ANCHOR BAND — final CTA ───────── */}
      <section className="band-dark gw-band-anchor">
        <div
          className="gw-glow-cyan -top-24 left-1/2 h-[300px] w-[640px] -translate-x-1/2"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-3xl space-y-6 px-4 text-center sm:px-6">
          <span className="gw-eyebrow">
            <span className="gw-eyebrow-dot" aria-hidden="true" />
            {t("cta_badge")}
          </span>
          <h2 className="font-display text-3xl font-black tracking-tight text-white sm:text-5xl">
            {t("cta_title")}
          </h2>
          <p className="text-[var(--eco-on-dark-muted)] text-base leading-relaxed sm:text-lg">
            {t("cta_desc")}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
            <button
              onClick={scrollToQuote}
              className="from-eco-electric to-eco-cyan text-eco-dark inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r px-10 py-4 text-sm font-extrabold shadow-2xl shadow-cyan-500/25 transition-transform hover:scale-[1.03] sm:w-auto"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              onClick={() => onSelectScreen("contact")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/[0.06] px-10 py-4 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/[0.12] sm:w-auto"
            >
              {t("cta_secondary")}
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
