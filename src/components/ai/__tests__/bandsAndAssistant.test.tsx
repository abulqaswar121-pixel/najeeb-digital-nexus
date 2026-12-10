import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";

import { AIAssistantWidget } from "@/components/ai/AIAssistantWidget";
import { HomepagePreview } from "@/components/directions/views/HomepagePreview";

/**
 * Coverage for the two parent-ecosystem alignments:
 *   1. the alternating light/dark band rhythm on the agency homepage, and
 *   2. the unified floating AI assistant launcher with the official avatar.
 *
 * These are rendered-DOM assertions. Layout-dependent criteria (no horizontal
 * scroll at 360px, the orbit ring's visual rotation) still need a real browser
 * — see e2e/brand-ecosystem.spec.ts.
 */

describe("NDH Agency studio homepage", () => {
  const renderHome = () =>
    render(<HomepagePreview onOpenBriefWizard={() => {}} onSelectScreen={() => {}} />);

  it("shows the requested studio hero copy and primary contact actions", () => {
    renderHome();
    expect(screen.getByText("NDH AGENCY · WEB, BRAND & SOFTWARE ENGINEERING")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Custom Websites, Brand Systems, and Full-Stack Software Engineered for Growth.",
    );
    expect(screen.getByText(/web apps, company platforms.*worldwide/i)).toBeInTheDocument();
    expect(screen.getByText("Dedicated PM")).toBeInTheDocument();
    expect(screen.getByText("100% Code Ownership")).toBeInTheDocument();
    expect(screen.getByText("GMT+1 Global Timezone Overlap")).toBeInTheDocument();
    expect(screen.getByText("Milestone Payments")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /start a project/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /chat on whatsapp/i })).toHaveAttribute(
      "href",
      "https://wa.me/2349029932794",
    );
  });

  it("renders four equal-style core service cards", () => {
    const { container } = renderHome();
    const cards = container.querySelectorAll("#services article.gw-card");
    expect(cards).toHaveLength(4);
    for (const title of [
      "Corporate & High-Converting Websites",
      "Full-Stack Web Apps & SaaS MVPs",
      "Brand Identity & UI/UX Design",
      "Practical AI & Workflow Automation",
    ])
      expect(container.textContent).toContain(title);
  });

  it("shows the selected live production platforms", () => {
    const { container } = renderHome();
    const work = container.querySelector("#selected-work")!;
    expect(work.querySelectorAll("article")).toHaveLength(6);
    const liveLinks = [...work.querySelectorAll<HTMLAnchorElement>("a")].map((link) => link.href);
    expect(liveLinks).toEqual([
      "https://export.hagueco.com/",
      "https://hagueco.com/",
      "https://schoolos.ndhnet.com/",
      "https://shopos.ndhnet.com/",
      "https://farmfund.ndhnet.com/",
      "https://fmie.uk/",
    ]);
  });

  it("restores Miftah al-Arabiyyah and StoryMinta in the moving client bar", () => {
    renderHome();
    const marquee = screen.getByRole("region", { name: "Real Clients We've Delivered For" });
    const restoredBrands = [
      ["Miftah al-Arabiyyah", "https://agency.ndhnet.com/case-studies"],
      ["StoryMinta", "https://storyminta.com"],
      ["NDH Store on Selar", "https://selar.com/m/njbdigitalhub"],
    ] as const;

    for (const [name, url] of restoredBrands) {
      const links = within(marquee).getAllByRole("link", { name: new RegExp(name) });
      expect(links).toHaveLength(2);
      for (const link of links) expect(link).toHaveAttribute("href", url);
    }
  });

  it("switches the pricing cards between naira and dollars", () => {
    renderHome();
    expect(screen.getByText("From ₦150,000")).toBeInTheDocument();
    expect(screen.getByText("From ₦400,000")).toBeInTheDocument();
    expect(screen.getByText("From ₦950,000+")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "$ USD" }));
    expect(screen.getByText("From $150")).toBeInTheDocument();
    expect(screen.getByText("From $400")).toBeInTheDocument();
    expect(screen.getByText("From $950+")).toBeInTheDocument();
    expect(
      screen.getByText("Exact quotes are confirmed in writing before work begins."),
    ).toBeInTheDocument();
  });

  it("provides a quote form and a WhatsApp link prefilled with entered project details", () => {
    renderHome();
    fireEvent.change(screen.getByLabelText("Full Name"), { target: { value: "Ada Example" } });
    fireEvent.change(screen.getByLabelText("Project Brief"), {
      target: { value: "Build a booking platform" },
    });
    const whatsapp = screen.getByRole("link", { name: /send via whatsapp/i });
    expect(whatsapp.getAttribute("href")).toContain("wa.me/2349029932794?text=");
    expect(decodeURIComponent(whatsapp.getAttribute("href")!)).toContain("Ada Example");
    expect(decodeURIComponent(whatsapp.getAttribute("href")!)).toContain(
      "Build a booking platform",
    );
    expect(screen.getByRole("button", { name: /submit quote request/i })).toBeInTheDocument();
  });

  it("keeps a route from the concise portfolio to the full case studies", () => {
    const onSelectScreen = vi.fn();
    render(<HomepagePreview onOpenBriefWizard={() => {}} onSelectScreen={onSelectScreen} />);
    fireEvent.click(screen.getByRole("button", { name: "See all case studies" }));
    expect(onSelectScreen).toHaveBeenCalledWith("case-study");
  });
});

/* ------------------------------------------------------------------ *
 * 2. Unified floating AI assistant
 * ------------------------------------------------------------------ */

describe("Floating AI assistant launcher", () => {
  const renderWidget = () => {
    const onOpenBriefWizard = vi.fn();
    const onNavigateScreen = vi.fn();
    const utils = render(
      <AIAssistantWidget
        onOpenBriefWizard={onOpenBriefWizard}
        onNavigateScreen={onNavigateScreen}
      />,
    );
    return { ...utils, onOpenBriefWizard, onNavigateScreen };
  };

  it("renders the circular launcher with the official avatar, orbit ring and status dot", () => {
    const { container } = renderWidget();
    const launcher = container.querySelector(".ai-assistant-launcher");
    expect(launcher).not.toBeNull();
    expect(launcher!.tagName).toBe("BUTTON");

    const avatar = container.querySelector<HTMLImageElement>(".ai-assistant-avatar");
    expect(avatar).not.toBeNull();
    expect(avatar!.getAttribute("src")).toMatch(/ndh-ai-assistant/);
    // Decorative, so the button's accessible name carries the meaning instead.
    expect(avatar!.getAttribute("alt")).toBe("");

    expect(container.querySelector(".ai-assistant-orbit")).not.toBeNull();
    expect(container.querySelector(".ai-assistant-status")).not.toBeNull();
  });

  it("exposes an accessible name and collapsed state on the launcher", () => {
    renderWidget();
    const button = screen.getByRole("button", { name: /open the ndh ai assistant/i });
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("shows the micro-greeting pill and lets the user dismiss it", () => {
    const { container } = renderWidget();
    const greeting = container.querySelector(".ai-assistant-greeting");
    expect(greeting).not.toBeNull();
    expect(greeting!.textContent).toContain("Need a quote or technical team?");

    fireEvent.click(screen.getByRole("button", { name: /dismiss ai assistant greeting/i }));
    expect(container.querySelector(".ai-assistant-greeting")).toBeNull();
    // Dismissing the pill must not remove the launcher itself.
    expect(container.querySelector(".ai-assistant-launcher")).not.toBeNull();
  });

  it("rolls the micro-greeting away on its own a few seconds after it appears", () => {
    vi.useFakeTimers();
    try {
      const { container } = renderWidget();
      expect(container.querySelector(".ai-assistant-greeting")).not.toBeNull();

      // Still reading on screen just before the roll is due.
      act(() => vi.advanceTimersByTime(4100));
      expect(container.querySelector(".ai-assistant-greeting")).not.toBeNull();

      // Then it slides out, and is taken off the page once the slide finishes.
      act(() => vi.advanceTimersByTime(200));
      expect(container.querySelector(".ai-assistant-greeting--leaving")).not.toBeNull();

      act(() => vi.advanceTimersByTime(400));
      expect(container.querySelector(".ai-assistant-greeting")).toBeNull();
      // The launcher itself always stays put.
      expect(container.querySelector(".ai-assistant-launcher")).not.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it("opens the drawer from the pill's Ask shortcut", () => {
    renderWidget();
    fireEvent.click(screen.getByRole("button", { name: /^ask$/i }));
    expect(screen.getByRole("dialog", { name: /ndh sentinel ai assistant/i })).toBeInTheDocument();
  });

  it("opens the drawer and hides the launcher while open", () => {
    const { container } = renderWidget();
    fireEvent.click(screen.getByRole("button", { name: /open the ndh ai assistant/i }));
    expect(container.querySelector(".ai-assistant-launcher")).toBeNull();
    expect(container.querySelector(".ai-assistant-greeting")).toBeNull();
  });
});

describe("Agency quick-action chips", () => {
  const openDrawer = () => {
    const onOpenBriefWizard = vi.fn();
    const onNavigateScreen = vi.fn();
    render(
      <AIAssistantWidget
        onOpenBriefWizard={onOpenBriefWizard}
        onNavigateScreen={onNavigateScreen}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: /open the ndh ai assistant/i }));
    return { onOpenBriefWizard, onNavigateScreen };
  };

  it("offers all five requested quick actions", () => {
    openDrawer();
    for (const label of [
      "Submit a Project Brief",
      "Estimate Delivery Timeline",
      "Explore Case Studies",
      "Book a Strategy Consultation",
      "Ask about NDH Academy & Courses",
    ]) {
      expect(screen.getByRole("button", { name: label }), label).toBeInTheDocument();
    }
  });

  it("wires 'Submit a Project Brief' to the real brief wizard", () => {
    const { onOpenBriefWizard } = openDrawer();
    fireEvent.click(screen.getByRole("button", { name: "Submit a Project Brief" }));
    expect(onOpenBriefWizard).toHaveBeenCalledTimes(1);
  });

  it("wires 'Explore Case Studies' to the case-study view", () => {
    const { onNavigateScreen } = openDrawer();
    fireEvent.click(screen.getByRole("button", { name: "Explore Case Studies" }));
    expect(onNavigateScreen).toHaveBeenCalledWith("case-study");
  });

  it("wires 'Book a Strategy Consultation' to the contact/consultation view", () => {
    const { onNavigateScreen } = openDrawer();
    fireEvent.click(screen.getByRole("button", { name: "Book a Strategy Consultation" }));
    expect(onNavigateScreen).toHaveBeenCalledWith("contact");
  });

  it("keeps the two legacy explainers reachable as follow-ups rather than orphaned", () => {
    openDrawer();
    const input = screen.getByPlaceholderText(/message|ask|type/i);
    fireEvent.change(input, { target: { value: "something unmatched xyz" } });
    fireEvent.click(screen.getByRole("button", { name: /send/i }));

    // The canned reply is produced on a timer in the widget.
    const dialog = screen.getByRole("dialog", { name: /ndh sentinel ai assistant/i });
    return vi.waitFor(
      () => {
        expect(
          within(dialog).getByRole("button", { name: "Recommend Service" }),
        ).toBeInTheDocument();
        expect(
          within(dialog).getByRole("button", { name: "Privacy & PM Model" }),
        ).toBeInTheDocument();
      },
      { timeout: 3000 },
    );
  });
});
