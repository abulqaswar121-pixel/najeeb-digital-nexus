import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { DatabaseProjectBrief, ProjectMilestone } from "../../../lib/databaseStore";
import { ClientPortal } from "../ClientPortal";

const mocks = vi.hoisted(() => ({
  briefs: [] as DatabaseProjectBrief[],
  messages: vi.fn(() => []),
  milestones: vi.fn<() => ProjectMilestone[]>(() => []),
  approvals: vi.fn(() => []),
  send: vi.fn().mockResolvedValue(undefined),
  approve: vi.fn().mockResolvedValue(undefined),
}));

vi.mock("../../../lib/authStore", () => ({
  useAuth: () => ({ user: { fullName: "Client", email: "client@example.com" } }),
}));
vi.mock("../../../lib/currencyLanguageStore", () => ({
  useCurrencyLanguage: () => ({ currency: "NGN" }),
}));
vi.mock("../../../lib/databaseStore", () => ({
  useMyBriefs: () => mocks.briefs,
  useMyTransactions: () => [],
  useMyReferrals: () => [],
  useProjectMessages: mocks.messages,
  useProjectMilestones: mocks.milestones,
  useProjectApprovals: mocks.approvals,
  dbService: {
    getMilestoneApproval: vi.fn().mockResolvedValue({ milestoneApproved: false }),
    sendProjectMessage: mocks.send,
    approveMilestoneAsClient: mocks.approve,
  },
}));
vi.mock("../../payment/PaystackPaymentModal", () => ({ PaystackPaymentModal: () => null }));
vi.mock("../PortalNavDropdown", () => ({
  PortalNavDropdown: ({ onSelect }: { onSelect: (id: string) => void }) => (
    <nav>
      <button onClick={() => onSelect("messages")}>Chat</button>
      <button onClick={() => onSelect("milestones")}>Milestones</button>
    </nav>
  ),
}));

function brief(id: string, createdAt: string): DatabaseProjectBrief {
  return {
    id,
    createdAt,
    projectName: id,
    organizationName: "Client company",
    department: "web_app_development",
    scopeTier: "starter",
    budgetAmount: "",
    currency: "NGN",
    timelineWeeks: "",
    clientEmail: "client@example.com",
    briefDetails: "",
    status: "pm_assigned",
    assignedPM: "Project manager",
  };
}

describe("Client portal project selection", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.briefs = [];
  });

  it("reads and writes chat and milestones for the newest brief in the newest-first response", async () => {
    mocks.briefs = [
      brief("new-project", "2026-12-02T14:00:00Z"),
      brief("first-project", "2026-12-01T14:00:00Z"),
    ];
    mocks.milestones.mockImplementation(() => [
      {
        id: "new-step",
        title: "Review",
        status: "qa_ready",
        amount: "",
        currency: "NGN",
        dueDate: "",
        description: "",
        briefId: "new-project",
        createdAt: "2026-12-02T14:00:00Z",
        createdByName: "Project manager",
      },
    ]);
    render(<ClientPortal onOpenBriefWizard={vi.fn()} />);

    expect(mocks.messages).toHaveBeenLastCalledWith("new-project");
    expect(mocks.milestones).toHaveBeenLastCalledWith("new-project");
    expect(mocks.approvals).toHaveBeenLastCalledWith("new-project");

    fireEvent.click(screen.getByRole("button", { name: "Chat" }));
    fireEvent.change(screen.getByPlaceholderText("Write a message..."), {
      target: { value: "Ready to start the new project" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    await waitFor(() =>
      expect(mocks.send).toHaveBeenCalledWith("new-project", "Ready to start the new project"),
    );

    fireEvent.click(screen.getByRole("button", { name: "Milestones" }));
    fireEvent.click(screen.getByRole("button", { name: "Approve & release payment" }));
    await waitFor(() => expect(mocks.approve).toHaveBeenCalledWith("new-project", 0));
  });

  it("does not select a project when the client has no briefs", () => {
    render(<ClientPortal onOpenBriefWizard={vi.fn()} />);
    expect(mocks.messages).toHaveBeenLastCalledWith(undefined);
    expect(mocks.milestones).toHaveBeenLastCalledWith(undefined);
    expect(mocks.approvals).toHaveBeenLastCalledWith(undefined);
  });
});
