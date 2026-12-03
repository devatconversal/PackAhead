/** Public address of the site, used for absolute URLs (sitemap, social previews). */
export const SITE_URL = "https://packahead.eu";

export const SITE_NAME = "PackAhead";

/** Every page, in menu order. Used by sitemap.xml and the HTML sitemap. */
export const SITE_PAGES = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/partners", label: "Partners" },
  { href: "/connected-initiatives", label: "Connected initiatives" },
  { href: "/media-corner", label: "Media corner" },
  { href: "/contact", label: "Contact" },
] as const;

export const LEGAL_PAGES = [
  { href: "/terms-of-use", label: "Terms of use" },
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/cookie-policy", label: "Cookie policy" },
  { href: "/accessibility-statement", label: "Accessibility statement" },
  { href: "/site-map", label: "Sitemap" },
] as const;

/** Date shown as "Last updated" on the legal pages. */
export const LEGAL_UPDATED = "3 December 2026";
