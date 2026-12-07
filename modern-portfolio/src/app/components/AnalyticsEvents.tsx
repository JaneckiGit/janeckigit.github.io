"use client";
import { useEffect } from "react";
import { trackEvent } from "../../lib/siteConfig";

// One global listener instead of per-component handlers:
//  - cv_download     clicks on any .pdf link (the CV)
//  - email_click     mailto: links
//  - phone_click     tel: links
//  - outbound_click  links to other sites (LinkedIn, GitHub, projects…)
//  - section_view    first time each <section id="…"> reaches mid-viewport
// Events reach GA4 only after the visitor grants analytics consent (Consent Mode).
export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const a = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const label = (a.getAttribute("aria-label") || a.textContent || "").trim().slice(0, 100);

      if (href.toLowerCase().endsWith(".pdf")) {
        trackEvent("cv_download", { file_name: href.split("/").pop(), link_text: label });
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click", { link_text: label });
      } else if (href.startsWith("tel:")) {
        trackEvent("phone_click", { link_text: label });
      } else if (/^https?:\/\//i.test(href)) {
        try {
          const url = new URL(href);
          if (url.hostname !== window.location.hostname) {
            trackEvent("outbound_click", {
              link_domain: url.hostname,
              link_url: url.href,
              link_text: label,
            });
          }
        } catch {
          /* ignore malformed URLs */
        }
      }
    };
    document.addEventListener("click", onClick, true);

    const seen = new Set<string>();
    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                const id = (entry.target as HTMLElement).id;
                if (entry.isIntersecting && id && !seen.has(id)) {
                  seen.add(id);
                  trackEvent("section_view", { section_name: id });
                  observer?.unobserve(entry.target);
                }
              }
            },
            // Fires when a section reaches the middle of the viewport. A ratio
            // threshold would never trigger for sections taller than the screen
            // (e.g. Experience on phones).
            { threshold: 0, rootMargin: "0px 0px -50% 0px" }
          )
        : null;
    document.querySelectorAll("section[id]").forEach((el) => observer?.observe(el));

    return () => {
      document.removeEventListener("click", onClick, true);
      observer?.disconnect();
    };
  }, []);

  return null;
}
