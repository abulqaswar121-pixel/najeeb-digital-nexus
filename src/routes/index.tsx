import { createFileRoute } from "@tanstack/react-router";
import { AppShell, useAppShell } from "../components/layout/AppShell";
import { HomepagePreview } from "../components/directions/views/HomepagePreview";
import { MainNavView } from "../components/layout/navViews";
import { shareImageMeta } from "@/lib/shareImages";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://agency.ndhnet.com/" }],
    meta: [
      { property: "og:url", content: "https://agency.ndhnet.com/" },
      { title: "NDH Agency | Global Web Engineering, Custom Software & Brand Systems" },
      {
        name: "description",
        content:
          "NDH Agency designs and engineers high-performance web applications, custom business portals, and brand systems for companies in Nigeria, the UK, US, and worldwide.",
      },
      { property: "og:title", content: "NDH Agency | Global Web Engineering, Custom Software & Brand Systems" },
      {
        property: "og:description",
        content:
          "Global web engineering, custom software, business portals, and brand systems with dedicated project leadership.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImageMeta("home", "NDH Agency — websites that work, systems that grow."),
    ],
  }),
  component: () => (
    <AppShell currentView="homepage">
      <HomepageContent />
    </AppShell>
  ),
});

function HomepageContent() {
  const { onOpenBriefWizard, onSelectView } = useAppShell();
  return (
    <HomepagePreview
      onOpenBriefWizard={onOpenBriefWizard}
      onSelectScreen={(s) => onSelectView(s as MainNavView)}
    />
  );
}
