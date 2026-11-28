import { describe, expect, it } from "vitest";
import {
  allowsOffline,
  APP_SHORT_NAME,
  canSavePage,
  isPreviewHost,
  OFFLINE_NOTICE_MS,
  ONLINE_NOTICE_MS,
  showInstall,
} from "../policy";
import { bestScore, nextScore, ROUND_SECONDS } from "../../../../public/pwa/game-engine.js";

describe("app safety rules", () => {
  it("turns caching off in development", () =>
    expect(allowsOffline("agency.ndh.com.ng", false, false, false)).toBe(false));
  it("turns caching off in embedded previews", () =>
    expect(allowsOffline("agency.ndh.com.ng", true, true, false)).toBe(false));
  it.each([
    "id-preview--abc.lovable.app",
    "preview-v2--shop.lovable.app",
    "preview--shop.gpt-eng.com",
    "project--abc-dev.lovable.app",
    "lovableproject.com",
    "shop.lovableproject-dev.com",
    "beta.lovable.dev",
    "localhost",
  ])("turns caching off at %s", (host) => expect(isPreviewHost(host)).toBe(true));
  it("allows a published custom domain", () =>
    expect(allowsOffline("agency.ndh.com.ng", true, false, false)).toBe(true));
  it("does not mistake a custom domain for preview", () =>
    expect(isPreviewHost("preview-v2--shop.example.com")).toBe(false));
  it("supports the offline kill switch", () =>
    expect(allowsOffline("agency.ndh.com.ng", true, false, true)).toBe(false));
  it("does not save private portal pages", () =>
    expect(canSavePage("/portal/client", "")).toBe(false));
  it("does not save payment/API responses", () =>
    expect(canSavePage("/api/payments", "")).toBe(false));
  it("does not save OAuth URLs", () => expect(canSavePage("/~oauth", "")).toBe(false));
  it("does not save token-bearing pages", () =>
    expect(canSavePage("/", "?token=private")).toBe(false));
  it("allows saved services", () => expect(canSavePage("/services", "")).toBe(true));
  it("offline notice lasts six seconds", () => expect(OFFLINE_NOTICE_MS).toBe(6000));
  it("online notice lasts five seconds", () => expect(ONLINE_NOTICE_MS).toBe(5000));
  it("keeps the phone name below twelve letters", () =>
    expect(APP_SHORT_NAME.length).toBeLessThan(12));
  it("hides install cards for installed apps", () =>
    expect(showInstall(true, false, false)).toBe(false));
  it("hides a closed install card", () => expect(showInstall(false, true, false)).toBe(false));
  it("hides install cards inside preview", () =>
    expect(showInstall(false, false, true)).toBe(false));
  it("shows install card to a new visitor", () =>
    expect(showInstall(false, false, false)).toBe(true));
});
describe("color game", () => {
  it("runs for thirty seconds", () => expect(ROUND_SECONDS).toBe(30));
  it("awards ten for a match", () => expect(nextScore(10, true)).toBe(20));
  it("deducts five for a wrong color", () => expect(nextScore(10, false)).toBe(5));
  it("does not go below zero", () => expect(nextScore(0, false)).toBe(0));
  it("keeps the saved best score", () => expect(bestScore(50, 20)).toBe(50));
  it("records a new best", () => expect(bestScore(50, 70)).toBe(70));
});
