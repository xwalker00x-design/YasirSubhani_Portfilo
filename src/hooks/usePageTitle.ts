import { useEffect } from "react";

const SITE = "https://yasirsubhani.tech";
const DEFAULT_IMAGE = `${SITE}/og-share.jpg`;

const upsertMeta = (
  attr: "name" | "property",
  key: string,
  content: string,
) => {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertCanonical = (href: string) => {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
};

/**
 * Sets document title, description, canonical, and matching Open Graph / Twitter tags.
 * Pass pathname like "/about" so each route gets its own canonical URL.
 */
export const usePageTitle = (
  title: string,
  description?: string,
  pathname: string = "/",
) => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title;

    const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
    const canonical = path === "/" ? `${SITE}/` : `${SITE}${path}`;

    const descMeta = document.querySelector('meta[name="description"]');
    const prevDescription = descMeta?.getAttribute("content") ?? "";
    const prevCanonical =
      document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? `${SITE}/`;
    const prevOgTitle =
      document.querySelector('meta[property="og:title"]')?.getAttribute("content") ?? "";
    const prevOgDesc =
      document.querySelector('meta[property="og:description"]')?.getAttribute("content") ?? "";
    const prevOgUrl =
      document.querySelector('meta[property="og:url"]')?.getAttribute("content") ?? "";
    const prevOgImage =
      document.querySelector('meta[property="og:image"]')?.getAttribute("content") ?? "";
    const prevTwTitle =
      document.querySelector('meta[name="twitter:title"]')?.getAttribute("content") ?? "";
    const prevTwDesc =
      document.querySelector('meta[name="twitter:description"]')?.getAttribute("content") ?? "";
    const prevTwImage =
      document.querySelector('meta[name="twitter:image"]')?.getAttribute("content") ?? "";
    const prevTwCard =
      document.querySelector('meta[name="twitter:card"]')?.getAttribute("content") ?? "";

    if (description) {
      upsertMeta("name", "description", description);
      upsertMeta("property", "og:description", description);
      upsertMeta("name", "twitter:description", description);
    }

    upsertCanonical(canonical);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:image", DEFAULT_IMAGE);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:image", DEFAULT_IMAGE);

    return () => {
      document.title = prevTitle;
      if (description && descMeta) {
        descMeta.setAttribute("content", prevDescription);
      }
      upsertCanonical(prevCanonical);
      if (prevOgTitle) upsertMeta("property", "og:title", prevOgTitle);
      if (prevOgDesc) upsertMeta("property", "og:description", prevOgDesc);
      if (prevOgUrl) upsertMeta("property", "og:url", prevOgUrl);
      if (prevOgImage) upsertMeta("property", "og:image", prevOgImage);
      if (prevTwTitle) upsertMeta("name", "twitter:title", prevTwTitle);
      if (prevTwDesc) upsertMeta("name", "twitter:description", prevTwDesc);
      if (prevTwImage) upsertMeta("name", "twitter:image", prevTwImage);
      if (prevTwCard) upsertMeta("name", "twitter:card", prevTwCard);
    };
  }, [title, description, pathname]);
};
