import { createFileRoute } from "@tanstack/react-router";
import { AppShell, useAppShell } from "../components/layout/AppShell";
import { ServicesPreview } from "../components/directions/views/ServicesPreview";
import { shareImageMeta } from "@/lib/shareImages";

export const Route = createFileRoute("/services")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://agency.ndhnet.com/services" }],
    meta: [
      { property: "og:url", content: "https://agency.ndhnet.com/services" },
      {
        property: "og:description",
        content:
          "Websites, online stores, booking systems, business platforms, design and content — built around your business needs.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Services | NDH Agency" },
      {
        name: "description",
        content:
          "Websites, online stores, booking systems, business platforms, design and content — built around your business needs.",
      },
      { property: "og:title", content: "Services | NDH Agency" },
      { property: "og:type", content: "website" },
      ...shareImageMeta("services", "NDH Agency services — built for the way you do business."),
    ],
  }),
  component: () => (
    <AppShell currentView="services">
      <ServicesContent />
    </AppShell>
  ),
});

function ServicesContent() {
  const { onOpenBriefWizard } = useAppShell();
  return <ServicesPreview onOpenBriefWizard={onOpenBriefWizard} />;
}
