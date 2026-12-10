import React, { useState } from "react";
import { CaseStudy } from "../../../types/ndh";
import { useCaseStudies } from "../../../lib/databaseStore";
import { CASE_STUDY_PROJECTS } from "@/data/caseStudyProjects";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArrowUpRight, ExternalLink, FolderKanban } from "lucide-react";

interface CaseStudyPreviewProps {
  direction?: string;
  onOpenBriefWizard: () => void;
}

export const CaseStudyPreview: React.FC<CaseStudyPreviewProps> = ({ onOpenBriefWizard }) => {
  const [selected, setSelected] = useState<(typeof CASE_STUDY_PROJECTS)[number] | null>(null);
  const caseStudies = useCaseStudies();
  const testimonialFor = (project: { match?: RegExp }): CaseStudy["testimonial"] => {
    if (!project.match) return undefined;
    return caseStudies.find((study) => project.match?.test(`${study.clientName} ${study.title}`))
      ?.testimonial;
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
      <section className="bg-surface-deep px-4 py-14 text-primary-foreground sm:py-20">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary-foreground">
            <FolderKanban className="h-4 w-4" />
            Selected work
          </span>
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-black  sm:text-5xl">
            Real projects. Built for the work they do.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-primary-foreground/80 sm:text-base">
            A selection of live platforms, digital products, and content projects delivered by NDH.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-8 sm:space-y-6 sm:py-12">
        {CASE_STUDY_PROJECTS.map((project) => (
          <article
            key={project.id}
            onClick={() => setSelected(project)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setSelected(project);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`View ${project.name} case study details`}
            className="group grid min-w-0 cursor-pointer overflow-hidden rounded-lg border border-border bg-card shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-lg md:grid-cols-[minmax(230px,0.8fr)_1.2fr]"
          >
            <div className="relative flex items-center aspect-[8/5] overflow-hidden bg-surface-deep">
              <img
                src={project.image}
                alt={`${project.name} project`}
                loading="lazy"
                className="h-full w-full object-contain"
              />
              <img
                src={project.logo}
                alt={`${project.name} logo`}
                loading="lazy"
                className="absolute bottom-4 left-4 h-12 max-w-36 rounded-lg border border-border bg-card object-contain p-2 shadow-lg"
              />
            </div>
            <div className="flex min-w-0 flex-col justify-center p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                  {project.category}
                </span>
                <span className="text-xs font-semibold text-muted-foreground">{project.name}</span>
              </div>
              <h2 className="mt-3 font-display text-xl font-extrabold  sm:text-2xl">
                {project.name}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                {project.summary}
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                {project.url && (
                  <Button asChild>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      onKeyDown={(event) => event.stopPropagation()}
                    >
                      Visit Live Site <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                )}
                <Button
                  variant="outline"
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelected(project);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-bold text-foreground hover:border-primary hover:bg-accent"
                >
                  View Case Study Details <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </article>
        ))}
      </main>

      <Dialog
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="block max-h-[92dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto overflow-x-hidden rounded-lg border-0 bg-card p-0 text-foreground">
          {selected && (
            <>
              <div className="relative h-[min(50dvh,32rem)] overflow-hidden bg-surface-deep">
                <img
                  src={selected.image}
                  alt={`${selected.name} cover`}
                  className="h-full w-full object-contain"
                />
                <img
                  src={selected.logo}
                  alt={`${selected.name} logo`}
                  className="absolute bottom-5 left-5 h-14 max-w-40 rounded-lg border border-border bg-card object-contain p-2 shadow-lg"
                />
              </div>
              <div className="space-y-6 p-5 sm:p-8">
                <DialogHeader className="space-y-2 text-left">
                  <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                    {selected.category}
                  </span>
                  <DialogTitle className="font-display text-2xl font-black sm:text-3xl">
                    {selected.name}
                  </DialogTitle>
                  <DialogDescription className="text-sm leading-6 text-muted-foreground">
                    {selected.summary}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 sm:grid-cols-2">
                  <section className="rounded-lg bg-muted p-5">
                    <h3 className="font-bold">The Challenge</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {selected.challenge}
                    </p>
                  </section>
                  <section className="rounded-lg bg-surface-deep p-5 text-primary-foreground">
                    <h3 className="font-bold">The Managed Solution</h3>
                    <p className="mt-2 text-sm leading-6 text-primary-foreground/80">
                      {selected.solution}
                    </p>
                  </section>
                </div>
                <div>
                  <h3 className="text-sm font-bold">Technology & delivery</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selected.tech.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {testimonialFor(selected) && (
                  <blockquote className="rounded-lg border-l-4 border-primary bg-accent p-5 text-sm italic leading-6 text-foreground">
                    “{testimonialFor(selected)?.quote}”
                    <footer className="mt-2 not-italic font-bold">
                      — {testimonialFor(selected)?.author}, {testimonialFor(selected)?.company}
                    </footer>
                  </blockquote>
                )}
                <div className="flex flex-col gap-3 sm:flex-row">
                  {selected.url && (
                    <Button asChild>
                      <a href={selected.url} target="_blank" rel="noopener noreferrer">
                        Visit Live Site <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSelected(null);
                      onOpenBriefWizard();
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold"
                  >
                    Start a Similar Project <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
