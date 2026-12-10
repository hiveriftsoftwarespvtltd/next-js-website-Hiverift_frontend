"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackContactClick } from "@/app/utils/analytics";
import { captureUtmParams, syncHiddenUtmFields } from "@/app/utils/utm";

function resolveLinkLocation(anchor: HTMLAnchorElement, channel: "phone" | "whatsapp"): string {
  const explicit = anchor.getAttribute("data-track-location")?.trim();
  if (explicit) return explicit;

  if (anchor.closest("header")) return `header_${channel}`;
  if (anchor.closest("footer")) return `footer_${channel}`;
  if (anchor.closest("aside")) return `floating_${channel}`;

  const sectionId = anchor.closest("section")?.id;
  if (sectionId) return `${sectionId}_${channel}`;

  const pathSlug = (window.location.pathname || "/")
    .replace(/^\/+|\/+$/g, "")
    .replace(/[^a-z0-9]+/gi, "_") || "home";
  return `${pathSlug}_${channel}`;
}

/**
 * Global client listener that:
 * 1) Persists UTM parameters & landing page in sessionStorage and keeps hidden form fields synced.
 * 2) Tracks all public `tel:` and WhatsApp CTA clicks once with page/placement context.
 */
export function AnalyticsAndUtmTracker() {
  const pathname = usePathname();

  useEffect(() => {
    captureUtmParams();
    syncHiddenUtmFields();
  }, [pathname]);

  useEffect(() => {
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node.tagName === "FORM" || node.querySelector("form")) {
            syncHiddenUtmFields(node);
          }
        }
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    const handleDocumentClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      const target = event.target instanceof Element ? event.target : null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        trackContactClick("phone", resolveLinkLocation(anchor, "phone"));
      } else if (href.includes("wa.me") || href.includes("api.whatsapp.com")) {
        trackContactClick("whatsapp", resolveLinkLocation(anchor, "whatsapp"));
      }
    };

    document.addEventListener("click", handleDocumentClick);

    return () => {
      observer.disconnect();
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  return null;
}

