import React, { useState } from "react";
import { CaseStudy } from "../../../types/ndh";
import { useCaseStudies } from "../../../lib/databaseStore";
import { CLIENT_BRANDS } from "../../../data/clientBrands";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowUpRight, ExternalLink, FolderKanban, X } from "lucide-react";

interface CaseStudyPreviewProps {
  direction?: string;
  onOpenBriefWizard: () => void;
}

const brandAsset = (name: string) => CLIENT_BRANDS.find((brand) => brand.name === name)?.logo.url ?? "/images/ndh-logo-mark.png";

type Project = { id: string; name: string; category: string; summary: string; challenge: string; solution: string; tech: string[]; url: string; image: string; logo: string; match?: RegExp };

const PROJECTS: Project[] = [
  { id: "hague-export", name: "Hague Export", category: "B2B Agro-Export", summary: "Verified B2B agro-export marketplace with supplier verification and a structured RFQ system.", challenge: "International buyers need confidence in supplier identity, product quality, and export readiness before committing to a trade inquiry.", solution: "NDH built a verified marketplace with supplier profiles, tiered verification, commodity discovery, and a structured request-for-quotation workflow.", tech: ["B2B Marketplace", "Supplier Verification", "RFQ Workflow"], url: "https://export.hagueco.com", image: "/case-studies/hague-export.jpg", logo: brandAsset("Hague Export"), match: /Hague Export/i },
  { id: "hague-corporation", name: "Hague Corporation", category: "Corporate & Trade", summary: "Corporate platform connecting trade, logistics, and business operations.", challenge: "A global holding company needed a clear digital home for its connected trade and logistics activities.", solution: "NDH shaped and delivered a responsive corporate platform that presents the company's business areas and provides a direct path for partners to connect.", tech: ["Corporate Platform", "Responsive Web", "Business Operations"], url: "https://hagueco.com", image: "/case-studies/hague-export.jpg", logo: brandAsset("Hague Corporation") },
  { id: "schoolos", name: "NDH SchoolOS", category: "School Management", summary: "School administrative software for report sheets, teacher payroll, and fee reconciliation.", challenge: "Schools often manage grading, staff payments, and fee records across disconnected tools and manual spreadsheets.", solution: "NDH brought these administrative workflows into one connected school operating system, using shared records to simplify reporting and reconciliation.", tech: ["School Administration", "Report Generation", "Payroll", "Fee Reconciliation"], url: "https://schoolos.ndhnet.com", image: "/case-studies/schooldesk.jpg", logo: brandAsset("NDH SchoolOS"), match: /SchoolOS|SchoolDesk/i },
  { id: "shopos", name: "NDH ShopOS", category: "Commerce", summary: "Multi-vendor commerce operating system with vendor dashboards and WhatsApp checkout.", challenge: "Merchants need a practical way to manage multiple vendors, product listings, and customer inquiries without losing the personal touch of WhatsApp.", solution: "NDH created a cloud retail system with vendor management tools and a WhatsApp-enabled buying journey for everyday commerce.", tech: ["Multi-vendor Commerce", "Vendor Dashboards", "WhatsApp Checkout"], url: "https://shopos.ndhnet.com", image: "/case-studies/ndh-estore.jpg", logo: brandAsset("NDH ShopOS") },
  { id: "farmfund", name: "NDH FarmFund", category: "Agriculture & Investment", summary: "Cooperative agricultural ledger and member equity investment tracker.", challenge: "Agricultural cooperatives need a transparent way to follow contributions, operating expenses, farm cycles, and member equity.", solution: "NDH built role-based ledger views to track contributions and farm operations while making member equity information easier to follow.", tech: ["Agricultural Ledger", "Role-Based Access", "Cooperative Equity"], url: "https://farmfund.ndhnet.com", image: "/case-studies/apex-agri-capital-custom.webp", logo: brandAsset("NDH FarmFund"), match: /FarmFund|Apex Agri/i },
  { id: "suregrade", name: "SureGrade", category: "Academic Consultancy", summary: "Academic consultancy and student advisory platform with instant WhatsApp intake.", challenge: "Students need an accessible way to ask questions and connect with academic and admissions guidance.", solution: "NDH designed a focused advisory platform with a low-friction intake path that moves student inquiries directly into WhatsApp.", tech: ["Student Advisory", "Consultancy Intake", "WhatsApp"], url: "https://suregrade.name.ng", image: "/case-studies/najeeb-academy.jpg", logo: brandAsset("SureGrade") },
  { id: "fmie", name: "FMIE", category: "Business & Media", summary: "Business, enterprise insights, and media platform.", challenge: "FMIE needed a digital platform to bring its business information, enterprise insights, and media presence together.", solution: "NDH delivered a responsive content platform organized to present the business and its media and insights clearly.", tech: ["Business Platform", "Enterprise Insights", "Digital Media"], url: "https://fmie.lovable.app", image: "/case-studies/hague-export.jpg", logo: brandAsset("FMIE") },
  { id: "miftah", name: "Miftah al-Arabiyyah", category: "Arabic Curriculum", summary: "An eight-book structured Arabic curriculum series written for Markazus-Salaf School.", challenge: "Learners needed a connected, age-appropriate Arabic curriculum with clear progression across school levels.", solution: "NDH wrote and structured an eight-book series, coordinating the curriculum from concept through production for Markazus-Salaf School.", tech: ["8-book Series", "Arabic Curriculum", "Educational Content"], url: "https://ndhnet.com", image: "/case-studies/miftah-al-arabiyyah-custom.webp", logo: brandAsset("Miftah al-Arabiyyah"), match: /Miftah/i },
  { id: "storyminta", name: "StoryMinta", category: "Digital Publishing", summary: "The Inheritance of Shadows digital novel engine, serial story bible, and custom cover art direction.", challenge: "A serial fiction project needed a coherent story bible and a digital reading experience built around its world and characters.", solution: "NDH developed the digital novel experience, organized its serial story bible, and directed original cover artwork.", tech: ["Digital Publishing", "Serial Story Bible", "Cover Art Direction"], url: "https://storyminta.com", image: "/case-studies/inheritance-of-shadows-custom.webp", logo: brandAsset("StoryMinta"), match: /Inheritance of Shadows|StoryMinta/i },
  { id: "academy", name: "Najeeb Academy", category: "Learning Platform", summary: "AI skills learning platform with 60+ project-based courses and verified capstone certificates.", challenge: "Learners need practical, structured pathways that connect AI skills to projects and demonstrable outcomes.", solution: "NDH built a learning platform for project-based courses, structured progression, and verified capstone certificates.", tech: ["Learning Platform", "AI Skills", "Capstone Certificates"], url: "https://ndhacademy.lovable.app", image: "/case-studies/najeeb-academy.jpg", logo: brandAsset("NDH SchoolOS") },
];

export const CaseStudyPreview: React.FC<CaseStudyPreviewProps> = ({ onOpenBriefWizard }) => {
  const [selected, setSelected] = useState<(typeof PROJECTS)[number] | null>(null);
  const caseStudies = useCaseStudies();
  const testimonialFor = (project: { match?: RegExp }): CaseStudy["testimonial"] => {
    if (!project.match) return undefined;
    return caseStudies.find((study) => project.match?.test(`${study.clientName} ${study.title}`))?.testimonial;
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F8FAFC] font-sans text-[#102448]">
      <section className="bg-[#091B3F] px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1.5 text-xs font-bold text-cyan-100"><FolderKanban className="h-4 w-4"/>Selected work</span>
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-black tracking-tight sm:text-5xl">Real projects. Built for the work they do.</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">A selection of live platforms, digital products, and content projects delivered by NDH.</p>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-8 sm:space-y-6 sm:py-12">
        {PROJECTS.map((project) => (
          <article key={project.id} onClick={() => setSelected(project)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelected(project); } }} tabIndex={0} role="button" aria-label={`View ${project.name} case study details`} className="group grid min-w-0 cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-lg md:grid-cols-[minmax(230px,0.8fr)_1.2fr]">
            <div className="relative min-h-52 overflow-hidden bg-[#091B3F] md:min-h-64">
              <img src={project.image} alt={`${project.name} project`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091B3F]/75 via-transparent to-transparent" />
              <img src={project.logo} alt={`${project.name} logo`} loading="lazy" className="absolute bottom-4 left-4 h-12 max-w-36 rounded-xl border border-white/70 bg-white object-contain p-2 shadow-lg" />
            </div>
            <div className="flex min-w-0 flex-col justify-center p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-900">{project.category}</span>
                <span className="text-xs font-semibold text-slate-500">{project.name}</span>
              </div>
              <h2 className="mt-3 font-display text-xl font-extrabold tracking-tight sm:text-2xl">{project.name}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{project.summary}</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href={project.url} target="_blank" rel="noopener noreferrer" onClick={(event) => event.stopPropagation()} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#091B3F] px-4 py-3 text-sm font-bold text-white hover:bg-[#123365]">Visit Live Site <ExternalLink className="h-4 w-4"/></a>
                <button type="button" onClick={(event) => { event.stopPropagation(); setSelected(project); }} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-[#102448] hover:border-cyan-400 hover:bg-cyan-50">View Case Study Details <ArrowUpRight className="h-4 w-4"/></button>
              </div>
            </div>
          </article>
        ))}
      </main>

      <Dialog open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="max-h-[96dvh] max-w-4xl overflow-y-auto overflow-x-hidden rounded-2xl border-0 bg-white p-0 text-[#102448]">
          {selected && <>
            <div className="relative h-56 overflow-hidden bg-[#091B3F] sm:h-80">
              <img src={selected.image} alt={`${selected.name} cover`} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091B3F]/80 to-transparent" />
              <img src={selected.logo} alt={`${selected.name} logo`} className="absolute bottom-5 left-5 h-14 max-w-40 rounded-xl border border-white/70 bg-white object-contain p-2 shadow-lg" />
            </div>
            <div className="space-y-6 p-5 sm:p-8">
              <DialogHeader className="space-y-2 text-left">
                <span className="w-fit rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-900">{selected.category}</span>
                <DialogTitle className="font-display text-2xl font-black sm:text-3xl">{selected.name}</DialogTitle>
                <DialogDescription className="text-sm leading-6 text-slate-600">{selected.summary}</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 sm:grid-cols-2">
                <section className="rounded-xl bg-slate-50 p-5"><h3 className="font-bold">The Challenge</h3><p className="mt-2 text-sm leading-6 text-slate-600">{selected.challenge}</p></section>
                <section className="rounded-xl bg-[#091B3F] p-5 text-white"><h3 className="font-bold">The Managed Solution</h3><p className="mt-2 text-sm leading-6 text-slate-200">{selected.solution}</p></section>
              </div>
              <div><h3 className="text-sm font-bold">Technology & delivery</h3><div className="mt-2 flex flex-wrap gap-2">{selected.tech.map((tag) => <span key={tag} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">{tag}</span>)}</div></div>
              {testimonialFor(selected) && <blockquote className="rounded-xl border-l-4 border-cyan-500 bg-cyan-50 p-5 text-sm italic leading-6 text-slate-700">“{testimonialFor(selected)?.quote}”<footer className="mt-2 not-italic font-bold">— {testimonialFor(selected)?.author}, {testimonialFor(selected)?.company}</footer></blockquote>}
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={selected.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#091B3F] px-5 py-3 text-sm font-bold text-white">Visit Live Site <ExternalLink className="h-4 w-4"/></a>
                <button onClick={() => { setSelected(null); onOpenBriefWizard(); }} className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-bold text-[#091B3F] hover:bg-cyan-400">Start a Similar Project <ArrowUpRight className="h-4 w-4"/></button>
              </div>
            </div>
          </>}
        </DialogContent>
      </Dialog>
    </div>
  );
};
