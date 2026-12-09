import { createFileRoute } from "@tanstack/react-router";
import { AppShell, useAppShell } from "../components/layout/AppShell";
import { TalentNetworkView } from "../components/public/TalentNetworkView";
import { shareImageMeta } from "@/lib/shareImages";

export const Route = createFileRoute("/talent-network")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://agency.ndhnet.com/talent-network" }],
    meta: [
      { property: "og:url", content: "https://agency.ndhnet.com/talent-network" },
      { property: "og:title", content: "Talent Network | NDH Agency" },
      {
        property: "og:description",
        content:
          "Developers, designers and writers: explore the NDH Agency talent network and apply to join.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImageMeta(
        "talentNetwork",
        "NDH Agency talent network — good work starts with good people.",
      ),
      { title: "Talent Network | NDH Agency" },
      {
        name: "description",
        content:
          "Developers, designers and writers: explore the NDH Agency talent network and apply to join.",
      },
    ],
  }),
  component: () => (
    <AppShell currentView="talent-network">
      <TalentNetworkContent />
    </AppShell>
  ),
});

function TalentNetworkContent() {
  const { onOpenBriefWizard, onSelectView } = useAppShell();
  return <TalentNetworkView onSelectView={onSelectView} onOpenBriefWizard={onOpenBriefWizard} />;
}
