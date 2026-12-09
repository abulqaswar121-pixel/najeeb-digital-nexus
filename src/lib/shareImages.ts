import home from "@/assets/social/home.jpg.asset.json";
import services from "@/assets/social/services.jpg.asset.json";
import caseStudies from "@/assets/social/case-studies.jpg.asset.json";
import talentNetwork from "@/assets/social/talent-network.jpg.asset.json";
import contact from "@/assets/social/contact.jpg.asset.json";

const shareImages = { home, services, caseStudies, talentNetwork, contact };

/** Leaf routes only: never inherit a homepage picture on unrelated pages. */
export function shareImageMeta(page: keyof typeof shareImages, alt: string) {
  // Social crawlers need an absolute public URL on the current primary domain.
  const url = new URL(shareImages[page].url, "https://agency.ndhnet.com").href;
  return [
    { property: "og:image", content: url },
    { property: "og:image:secure_url", content: url },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: alt },
    { name: "twitter:image", content: url },
    { name: "twitter:image:alt", content: alt },
  ];
}
