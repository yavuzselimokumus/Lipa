/**
 * Thin analytics wrapper. No provider is wired up yet — calls are no-ops
 * until a real GA4 / GTM / Meta Pixel ID is supplied via environment
 * variables. Wire providers in here without touching call sites.
 */

export type ConversionEvent =
  | "menu_click"
  | "call_click"
  | "directions_click"
  | "order_click"
  | "reservation_click"
  | "instagram_click";

export function trackEvent(event: ConversionEvent, meta?: Record<string, string>) {
  if (typeof window === "undefined") return;

  const w = window as typeof window & {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  };

  try {
    w.gtag?.("event", event, meta);
    w.dataLayer?.push({ event, ...meta });
    w.fbq?.("trackCustom", event, meta);
  } catch {
    // Analytics must never break the UI.
  }
}
