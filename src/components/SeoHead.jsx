import { useEffect } from "react";

export function getSiteUrl() {
  return (
    import.meta.env.VITE_SITE_URL ||
    (typeof window !== "undefined" ? window.location.origin : "https://exampractice.sk0814629.workers.dev")
  ).replace(/\/$/, "");
}

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function SeoHead({
  title,
  description,
  keywords,
  canonicalPath = "/",
  noIndex = false,
  structuredData = null
}) {
  useEffect(() => {
    const siteUrl = getSiteUrl();
    const fullTitle = title
      ? `${title} | Exam Practice`
      : "Free RRB NTPC Mock Test 2026 | Exam Practice";
    document.title = fullTitle;

    upsertMeta("name", "description", description);
    if (keywords) upsertMeta("name", "keywords", keywords);
    upsertMeta("name", "robots", noIndex ? "noindex, nofollow" : "index, follow");

    const normalizedPath = canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${siteUrl}${normalizedPath}`;
    const ogImage = `${siteUrl}/og-image-exam-practice.png`;

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:site_name", "Exam Practice");
    upsertMeta("property", "og:image", ogImage);
    upsertMeta("property", "og:image:alt", "Exam Practice — Free RRB NTPC Mock Test 2026");
    upsertMeta("property", "og:image:width", "1200");
    upsertMeta("property", "og:image:height", "630");
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", ogImage);

    const scriptId = "railprep-jsonld";
    const existingLd = document.getElementById(scriptId);
    if (noIndex) {
      if (existingLd) existingLd.remove();
      return;
    }

    const defaultSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Exam Practice - RRB Practice Set",
      url: siteUrl,
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/practice/topics?q={search_term_string}`,
        "query-input": "required name=search_term_string"
      }
    };
    const payload = structuredData || defaultSchema;
    let ldEl = existingLd;
    if (!ldEl) {
      ldEl = document.createElement("script");
      ldEl.id = scriptId;
      ldEl.type = "application/ld+json";
      document.head.appendChild(ldEl);
    }
    ldEl.textContent = JSON.stringify(payload);
  }, [title, description, keywords, canonicalPath, noIndex, structuredData]);

  return null;
}
