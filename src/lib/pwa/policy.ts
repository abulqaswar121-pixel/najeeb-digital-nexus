export const OFFLINE_NOTICE_MS = 6000;
export const ONLINE_NOTICE_MS = 5000;
export const APP_SHORT_NAME = "NDH Agency";
export const PUBLIC_PATHS = [
  "/",
  "/services",
  "/case-studies",
  "/process",
  "/journey",
  "/talent-network",
  "/insights",
  "/contact",
  "/about",
  "/privacy-policy",
  "/terms-of-service",
  "/refund-policy",
];

export function isPreviewHost(host: string): boolean {
  const hostname = host.toLowerCase();
  const label = hostname.split(".")[0] ?? "";
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    /(^|\.)lovableproject(-dev)?\.com$/.test(hostname) ||
    /(^|\.)beta\.lovable\.dev$/.test(hostname) ||
    (/\.(lovable\.app|gpt-eng\.com|gptengineer\.run)$/.test(hostname) &&
      (/^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(label) ||
        /^project--.+-dev$/.test(label)))
  );
}
export function allowsOffline(
  host: string,
  production: boolean,
  framed: boolean,
  disabled: boolean,
): boolean {
  return production && !framed && !disabled && !isPreviewHost(host);
}
export function canSavePage(pathname: string, search: string): boolean {
  return search === "" && PUBLIC_PATHS.includes(pathname);
}
export function showInstall(installed: boolean, dismissed: boolean, preview: boolean): boolean {
  return !installed && !dismissed && !preview;
}
