import { createFileRoute } from "@tanstack/react-router";
import { AppShell, useAppShell } from "../components/layout/AppShell";
import { ContactView } from "../components/public/ContactView";
import { shareImageMeta } from "@/lib/shareImages";

export const Route = createFileRoute("/contact")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://agency.ndh.com.ng/contact" }],
    meta: [
      { property: "og:url", content: "https://agency.ndh.com.ng/contact" },
      { property: "og:title", content: "Contact | NDH Agency" },
      {
        property: "og:description",
        content: "Start a project or book a discovery consultation with NDH Agency.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImageMeta("contact", "Contact NDH Agency — have a project in mind? Let’s talk."),
      { title: "Contact | NDH Agency" },
      {
        name: "description",
        content: "Start a project or book a discovery consultation with NDH Agency.",
      },
    ],
  }),
  component: () => (
    <AppShell currentView="contact">
      <ContactContent />
    </AppShell>
  ),
});

function ContactContent() {
  const { onOpenBriefWizard, onSelectView } = useAppShell();
  return <ContactView onSelectView={onSelectView} onOpenBriefWizard={onOpenBriefWizard} />;
}
