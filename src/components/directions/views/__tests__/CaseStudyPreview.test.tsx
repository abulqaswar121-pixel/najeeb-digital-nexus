import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CaseStudyPreview } from "../CaseStudyPreview";

describe("CaseStudyPreview portfolio feed", () => {
  it("shows all ten projects as vertical cards without a horizontal project switcher", () => {
    const { container } = render(<CaseStudyPreview onOpenBriefWizard={vi.fn()} />);
    expect(container.querySelectorAll("main article")).toHaveLength(10);
    expect(container.querySelector("[aria-label='Featured Case Studies:']")).toBeNull();
    for (const name of ["Hague Export", "Hague Corporation", "NDH SchoolOS", "NDH ShopOS", "NDH FarmFund", "SureGrade", "FMIE", "Miftah al-Arabiyyah", "StoryMinta", "Najeeb Academy"]) {
      expect(container.querySelector("main")?.textContent).toContain(name);
    }
  });

  it("opens the project details dialog and starts a similar project from it", () => {
    const onOpenBriefWizard = vi.fn();
    render(<CaseStudyPreview onOpenBriefWizard={onOpenBriefWizard} />);
    fireEvent.click(screen.getByRole("button", { name: /view storyminta case study details/i }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("heading", { name: "StoryMinta" })).toBeInTheDocument();
    expect(within(dialog).getByText("The Challenge")).toBeInTheDocument();
    expect(within(dialog).getByText("The Managed Solution")).toBeInTheDocument();
    expect(within(dialog).getByRole("link", { name: /visit live site/i })).toHaveAttribute("href", "https://storyminta.com");
    fireEvent.click(within(dialog).getByRole("button", { name: /start a similar project/i }));
    expect(onOpenBriefWizard).toHaveBeenCalledOnce();
  });
});
