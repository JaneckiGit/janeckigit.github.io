// Third-party IDs are read from environment variables at build time instead of
// being hard-coded in the repository. In CI they come from GitHub Actions
// secrets (see .github/workflows/deploy.yml); locally from .env.local
// (see .env.example).
//
// NOTE: these are *public* client-side identifiers. Any ID used by the browser
// (GA, GTM, Cookiebot, Formspree, LinkedIn) necessarily ends up in the built
// HTML/JS that every visitor downloads. Keeping them out of the source code
// stops them being copied from the public repo, but it is not encryption.

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "";
export const COOKIEBOT_CBID = process.env.NEXT_PUBLIC_COOKIEBOT_CBID ?? "";
export const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "";
export const LINKEDIN_PARTNER_ID = process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID ?? "";
export const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ?? "";
export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";
export const BING_SITE_VERIFICATION = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? "";

type Gtag = (...args: unknown[]) => void;

/** Sends a GA4 event if gtag is present (no-op otherwise, e.g. before consent/load). */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") gtag("event", name, params);
}
