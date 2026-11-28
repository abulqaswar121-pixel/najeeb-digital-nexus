import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Download, Gamepad2, RefreshCw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { OFFLINE_NOTICE_MS, ONLINE_NOTICE_MS, allowsOffline, showInstall } from "@/lib/pwa/policy";
import { registerOffline } from "@/lib/pwa/register";

type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};
type Notice = "offline" | "online" | null;

export function AppExperience() {
  const pending = useRouterState({ select: (state) => state.status === "pending" });
  const [installOpen, setInstallOpen] = useState(false);
  const [ios, setIos] = useState(false);
  const [help, setHelp] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [leaving, setLeaving] = useState(false);
  const [game, setGame] = useState(false);
  const [launch, setLaunch] = useState(false);
  const [launchLeaving, setLaunchLeaving] = useState(false);
  const prompt = useRef<InstallEvent | null>(null);
  const dismissed = useRef(false);
  const installed = useRef(false);
  const noticeTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    void registerOffline().catch(() => undefined);
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in navigator && Boolean(navigator.standalone));
    const eligible = allowsOffline(
      window.location.hostname,
      import.meta.env.PROD,
      window.self !== window.top,
      new URLSearchParams(window.location.search).get("sw") === "off",
    );
    installed.current = standalone;
    try {
      installed.current ||= localStorage.getItem("ndh-app-installed") === "yes";
    } catch {
      /* Optional storage. */
    }
    setIos(
      /iphone|ipad|ipod/i.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
    );
    // Closing lasts for this visit; refreshing starts a new visit.
    setInstallOpen(showInstall(installed.current, false, !eligible));
    const launchTimers: ReturnType<typeof setTimeout>[] = [];
    if (standalone && eligible) {
      setLaunch(true);
      launchTimers.push(setTimeout(() => setLaunchLeaving(true), 1000));
      launchTimers.push(setTimeout(() => setLaunch(false), 1400));
    }
    const beforeInstall = (event: Event) => {
      if (!eligible) return;
      event.preventDefault();
      prompt.current = event as InstallEvent;
      setInstallOpen(showInstall(installed.current, dismissed.current, !eligible));
    };
    const appInstalled = () => {
      installed.current = true;
      prompt.current = null;
      setInstallOpen(false);
      try {
        localStorage.setItem("ndh-app-installed", "yes");
      } catch {
        /* Optional storage. */
      }
    };
    const showNotice = (kind: Notice) => {
      noticeTimers.current.forEach(clearTimeout);
      setLeaving(false);
      setNotice(kind);
      const duration = kind === "offline" ? OFFLINE_NOTICE_MS : ONLINE_NOTICE_MS;
      noticeTimers.current = [
        setTimeout(() => setLeaving(true), duration),
        setTimeout(() => setNotice(null), duration + 260),
      ];
    };
    const offline = () => showNotice("offline");
    const online = () => showNotice("online");
    const back = (event: MessageEvent) => {
      if (event.origin === window.location.origin && event.data?.type === "ndh-game-back")
        setGame(false);
    };
    if (!navigator.onLine) offline();
    window.addEventListener("beforeinstallprompt", beforeInstall);
    window.addEventListener("appinstalled", appInstalled);
    window.addEventListener("offline", offline);
    window.addEventListener("online", online);
    window.addEventListener("message", back);
    return () => {
      launchTimers.forEach(clearTimeout);
      noticeTimers.current.forEach(clearTimeout);
      window.removeEventListener("beforeinstallprompt", beforeInstall);
      window.removeEventListener("appinstalled", appInstalled);
      window.removeEventListener("offline", offline);
      window.removeEventListener("online", online);
      window.removeEventListener("message", back);
    };
  }, []);

  const closeInstall = () => {
    dismissed.current = true;
    setInstallOpen(false);
  };
  const install = async () => {
    const event = prompt.current;
    if (!event) {
      setHelp(true);
      return;
    }
    try {
      await event.prompt();
      const choice = await event.userChoice;
      if (choice.outcome === "accepted") closeInstall();
      else closeInstall();
      prompt.current = null;
    } catch {
      setHelp(true);
    }
  };

  return (
    <>
      {(pending || launch) && (
        <div className="ndh-app-progress" role="progressbar" aria-label="Loading page" />
      )}
      {launch && (
        <div
          className="ndh-app-launch"
          data-leaving={launchLeaving}
          role="status"
          aria-label="Opening NDH Agency"
        >
          <img src="/icons/icon-192.png" alt="NDH Open Gateway Agency logo" />
          <div>
            <small>NAJEEB DIGITAL HUB</small>
            <strong>NDH AGENCY</strong>
          </div>
        </div>
      )}
      <Dialog
        open={installOpen}
        onOpenChange={(open) => {
          if (!open) closeInstall();
        }}
      >
        <DialogContent className="max-w-sm rounded-lg bg-card text-card-foreground">
          <img
            src="/icons/icon-192.png"
            width="72"
            height="72"
            className="mx-auto rounded-lg"
            alt="NDH Open Gateway Agency logo"
          />
          <DialogTitle className="text-center font-display text-xl">NDH Agency</DialogTitle>
          <DialogDescription className="text-center">Save as App</DialogDescription>
          {(ios || help) && (
            <p className="text-sm text-muted-foreground">
              {ios
                ? "Tap Share (square with arrow), then tap 'Add to Home Screen'"
                : "Open your browser’s menu and choose ‘Install App’ or ‘Add to Home Screen’."}
            </p>
          )}
          <Button onClick={() => void install()}>
            <Download />
            Install App
          </Button>
        </DialogContent>
      </Dialog>
      {notice && (
        <aside className="ndh-connection-notice" data-leaving={leaving} role="status">
          <div
            className={`flex flex-wrap items-center gap-2 rounded-lg border px-3 py-2 shadow-lg ${notice === "online" ? "border-success bg-success text-success-foreground" : "border-border bg-card text-card-foreground"}`}
          >
            <span className="min-w-0 flex-1 text-sm font-semibold">
              {notice === "offline"
                ? "You're offline • Showing saved data"
                : "Back online • Tap to refresh"}
            </span>
            {notice === "offline" ? (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setGame(true);
                  setNotice(null);
                }}
              >
                <Gamepad2 />
                Play Game
              </Button>
            ) : (
              <Button size="sm" variant="secondary" onClick={() => window.location.reload()}>
                <RefreshCw />
                Refresh
              </Button>
            )}
            <Button
              size="icon"
              variant="ghost"
              aria-label="Close notice"
              onClick={() => setLeaving(true)}
            >
              <X />
            </Button>
          </div>
        </aside>
      )}
      <Dialog open={game} onOpenChange={setGame}>
        <DialogContent className="max-h-[94dvh] max-w-xl gap-0 overflow-hidden rounded-lg p-0">
          <DialogTitle className="sr-only">Brand Color Match</DialogTitle>
          <DialogDescription className="sr-only">
            NDH Agency’s offline color challenge
          </DialogDescription>
          <iframe
            src="/offline.html"
            title="NDH Agency color game"
            className="h-[min(780px,90dvh)] w-full border-0"
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
