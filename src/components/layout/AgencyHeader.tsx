import React, { useEffect, useRef, useState } from "react";
import { MainNavView } from "./navViews";
import { BrandLogo } from "../brand/BrandLogo";
import { useAuth, openAuthModal } from "../../lib/authStore";
import { useCurrencyLanguage } from "../../lib/currencyLanguageStore";
import { ArrowRight, Check, ChevronDown, LogOut, Menu, User, X } from "lucide-react";

const PRIMARY_LINKS = [
  { label: "Services", section: "services" },
  { label: "Selected Work", section: "selected-work" },
  { label: "Pricing", section: "pricing" },
  { label: "Process", section: "process" },
  { label: "FAQ", section: "faq" },
] as const;

interface Props {
  currentView: MainNavView;
  onSelectView: (view: MainNavView) => void;
  onOpenBriefWizard?: () => void;
}

/**
 * Agency header — the Academy "Precision Gateway" chrome.
 *
 * A porcelain, hairline-bordered sticky bar (not a blanket dark band) that
 * carries the original NDH lockup, focused studio destinations and a clear
 * quote CTA; the utility link identifies NDH Agency as part of NDH.
 */
export const AgencyHeader: React.FC<Props> = ({ currentView, onSelectView }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { currency, setCurrency, currencies, language, setLanguage, languages, t } =
    useCurrencyLanguage();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const prefsRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  const go = (view: MainNavView) => {
    onSelectView(view);
    setMobileOpen(false);
    setPrefsOpen(false);
    setUserOpen(false);
  };

  const activeSection = currentView === "case-study" ? "selected-work" : currentView;

  const goToSection = (section: string) => {
    setMobileOpen(false);
    setPrefsOpen(false);
    if (currentView === "homepage") {
      const target = document.getElementById(section);
      if (target && typeof target.scrollIntoView === "function") {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      window.history.replaceState(null, "", `#${section}`);
    } else {
      window.location.assign(`/#${section}`);
    }
  };

  const goToWorkspace = () => {
    if (user?.role === "super_admin") go("admin-command");
    else if (user?.role === "project_manager") go("pm-dashboard");
    else if (user?.role === "talent") go("talent-dashboard");
    else go("client-dashboard");
  };

  // Dismiss the two header dropdowns on outside click / Escape.
  useEffect(() => {
    if (!prefsOpen && !userOpen) return;
    const onPointer = (e: MouseEvent) => {
      const t = e.target as Node;
      if (prefsRef.current && !prefsRef.current.contains(t)) setPrefsOpen(false);
      if (userRef.current && !userRef.current.contains(t)) setUserOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPrefsOpen(false);
        setUserOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [prefsOpen, userOpen]);

  return (
    <header className="border-border bg-surface/95 sticky top-0 z-50 w-full max-w-full overflow-x-clip border-b backdrop-blur-xl">
      <div className="bg-[#0A1A30] px-4 py-1.5 text-center text-[11px] text-white/80 sm:text-left sm:px-6">
        <div className="mx-auto max-w-7xl"><a href="https://ndhnet.com" target="_blank" rel="noopener noreferrer" className="inline-flex max-w-full items-center gap-1.5 hover:text-cyan-300">← Part of Najeeb Digital Hub (ndhnet.com)</a></div>
      </div>
      <div className="mx-auto flex h-16 w-full min-w-0 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand lockup — Open Gateway tile + agency sector badge */}
        <div className="min-w-0 shrink-0">
          <BrandLogo size="sm" asLink className="sm:hidden" />
          <BrandLogo size="md" asLink compactBadge className="hidden sm:flex" />
        </div>

        {/* Desktop navigation — agency destinations only */}
        <nav
          className="mx-auto hidden min-w-0 items-center gap-0.5 lg:flex"
          aria-label="Main navigation"
        >
          {PRIMARY_LINKS.map((link) => (
            <button
              key={link.section}
              type="button"
              onClick={() => goToSection(link.section)}
              aria-current={activeSection === link.section ? "page" : undefined}
              className="text-muted-foreground hover:text-foreground hover:bg-accent/60 rounded-lg px-2 py-2 text-[12px] font-semibold whitespace-nowrap transition-colors"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="ml-auto flex min-w-0 items-center gap-2">
          {/* Region preferences — currency + language in one compact dropdown */}
          <div className="relative hidden xl:block" ref={prefsRef}>
            <button
              type="button"
              onClick={() => {
                setPrefsOpen((v) => !v);
                setUserOpen(false);
              }}
              aria-label="Currency and language preferences"
              aria-expanded={prefsOpen}
              className="border-border bg-surface text-foreground hover:border-primary/45 flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors"
            >
              <span className="text-sm leading-none">{currencies[currency]?.flag}</span>
              <span className="font-mono">{currency}</span>
              <span className="text-muted-foreground/60 hidden lg:inline">·</span>
              <span className="hidden uppercase lg:inline">{language}</span>
              <ChevronDown
                className={`text-muted-foreground h-3.5 w-3.5 transition-transform ${prefsOpen ? "rotate-180" : ""}`}
              />
            </button>

            {prefsOpen && (
              <div className="border-border bg-surface absolute right-0 z-50 mt-2 w-64 rounded-2xl border p-3 shadow-2xl">
                <div className="text-brand-soft mb-2 text-[10px] font-bold tracking-[0.14em] uppercase">
                  {t("nav_currency")}
                </div>
                <div className="mb-3 max-h-44 space-y-0.5 overflow-y-auto">
                  {(Object.keys(currencies) as (keyof typeof currencies)[]).map((code) => {
                    const c = currencies[code]!;
                    const selected = currency === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setCurrency(code)}
                        className={`hover:bg-accent flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                          selected ? "bg-accent text-brand-soft font-bold" : "text-foreground/80"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{c.flag}</span>
                          <span>{c.name}</span>
                        </span>
                        <span className="text-muted-foreground font-mono text-[11px]">
                          {c.symbol} {code}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="border-border text-brand-soft border-t pt-3 pb-2 text-[10px] font-bold tracking-[0.14em] uppercase">
                  {t("nav_language")}
                </div>
                <div className="space-y-0.5">
                  {(Object.keys(languages) as (keyof typeof languages)[]).map((code) => {
                    const l = languages[code]!;
                    const selected = language === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLanguage(code)}
                        className={`hover:bg-accent flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                          selected ? "bg-accent text-brand-soft font-bold" : "text-foreground/80"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{l.flag}</span>
                          <span>{l.nativeName}</span>
                        </span>
                        {selected && <Check className="h-3.5 w-3.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Session */}
          <div className="relative hidden xl:block" ref={userRef}>
            {isAuthenticated && user ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setUserOpen((v) => !v);
                    setPrefsOpen(false);
                  }}
                  aria-label="Account menu"
                  aria-expanded={userOpen}
                  className="border-border bg-surface hover:border-primary/45 flex items-center gap-2 rounded-xl border py-1 pr-2.5 pl-1 transition-colors"
                >
                  <img src={user.avatarUrl} alt="" className="h-7 w-7 rounded-lg object-cover" />
                  <span className="text-foreground hidden max-w-[6rem] truncate text-xs lg:inline font-bold">
                    {user.fullName}
                  </span>
                  <ChevronDown className="text-muted-foreground h-3.5 w-3.5" />
                </button>

                {userOpen && (
                  <div className="border-border bg-surface absolute right-0 z-50 mt-2 w-56 rounded-2xl border p-2 shadow-2xl">
                    <div className="border-border mb-1 border-b px-2.5 py-2">
                      <div className="text-foreground truncate text-xs font-bold">
                        {user.fullName}
                      </div>
                      <div className="text-brand-soft truncate font-mono text-[10px]">
                        {user.roleTitle}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={goToWorkspace}
                      className="hover:bg-accent text-foreground/85 flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors"
                    >
                      <User className="h-3.5 w-3.5" />
                      {t("nav_my_workspace")}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setUserOpen(false);
                      }}
                      className="hover:bg-accent flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold text-red-600 transition-colors"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      {t("nav_sign_out")}
                    </button>
                  </div>
                )}
              </>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal("login")}
                className="text-muted-foreground hover:text-foreground hover:bg-accent/60 rounded-lg px-3 py-2 text-xs font-bold transition-colors"
              >
                {t("nav_sign_in")}
              </button>
            )}
          </div>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={() => goToSection("quote-form")}
            className="bg-blue-600 hover:bg-blue-500 hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-xs font-extrabold text-white shadow-lg transition-colors lg:inline-flex"
          >
            Request a Quote
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          {/* Mobile trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="border-border bg-surface text-foreground grid h-10 w-10 place-items-center rounded-xl border lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer — compact studio links with no horizontal overflow */}
      {mobileOpen && (
        <div className="border-border bg-surface max-h-[calc(100dvh-4rem)] overflow-y-auto border-t lg:hidden">
          <div className="mx-auto max-w-7xl space-y-4 px-4 py-5 sm:px-6">
            <nav className="space-y-1" aria-label="Mobile navigation">
              {PRIMARY_LINKS.map((link) => (
                <button
                  key={link.section}
                  type="button"
                  onClick={() => goToSection(link.section)}
                  aria-current={activeSection === link.section ? "page" : undefined}
                  className="w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-foreground/80 transition-colors hover:bg-accent/60"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => goToSection("quote-form")}
              className="w-full rounded-xl bg-blue-600 py-3.5 text-center text-sm font-extrabold text-white shadow-lg hover:bg-blue-500"
            >
              Request a Quote
            </button>

            <div className="border-border grid grid-cols-2 gap-3 border-t pt-4">
              <label className="block min-w-0">
                <span className="text-muted-foreground mb-1 block text-[10px] font-bold uppercase">
                  {t("nav_currency")}
                </span>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as typeof currency)}
                  className="border-border bg-surface-raised text-foreground w-full min-w-0 rounded-lg border p-2 text-xs font-bold"
                >
                  {(Object.keys(currencies) as (keyof typeof currencies)[]).map((c) => (
                    <option key={c} value={c}>
                      {currencies[c]?.flag} {c} ({currencies[c]?.symbol})
                    </option>
                  ))}
                </select>
              </label>
              <label className="block min-w-0">
                <span className="text-muted-foreground mb-1 block text-[10px] font-bold uppercase">
                  {t("nav_language")}
                </span>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as typeof language)}
                  className="border-border bg-surface-raised text-foreground w-full min-w-0 rounded-lg border p-2 text-xs font-bold"
                >
                  {(Object.keys(languages) as (keyof typeof languages)[]).map((l) => (
                    <option key={l} value={l}>
                      {languages[l]?.flag} {languages[l]?.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {isAuthenticated && user ? (
              <div className="border-border bg-surface-raised flex items-center justify-between gap-3 rounded-2xl border p-3">
                <span className="min-w-0">
                  <span className="text-foreground block truncate text-xs font-bold">
                    {user.fullName}
                  </span>
                  <span className="text-brand-soft block truncate font-mono text-[10px]">
                    {user.roleTitle}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={goToWorkspace}
                  className="bg-primary shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold text-white"
                >
                  Workspace
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openAuthModal("login");
                }}
                className="border-border bg-surface-raised text-foreground flex w-full items-center justify-center gap-2 rounded-xl border py-3 text-xs font-bold"
              >
                <User className="text-brand-soft h-4 w-4" />
                {t("nav_sign_in")}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
