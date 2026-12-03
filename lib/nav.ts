// `label` is the uppercase pill label; `name` is used in the full-screen mobile menu.
export const NAV_LINKS = [
  { href: "/about", label: "ABOUT", name: "About" },
  { href: "/partners", label: "PARTNERS", name: "Partners" },
  { href: "/connected-initiatives", label: "CONNECTED INITIATIVES", name: "Connected initiatives" },
  { href: "/media-corner", label: "MEDIA CORNER", name: "Media corner" },
] as const;

export const CONTACT_EMAIL = "info@packahead.eu";

export const CONTACT_HREF = "/contact";

export const LINKEDIN_HREF = "https://www.linkedin.com/company/packahead/";

// Legal pages in the footer. None of them exist yet; point each href at its
// page once written. PRIVACY_HREF is also used by the forms' consent text.
export const PRIVACY_HREF = "#";

export const LEGAL_LINKS = [
  { label: "Terms of use", href: "#" },
  { label: "Privacy policy", href: PRIVACY_HREF },
  { label: "Cookie policy", href: "#" },
  { label: "Accessibility statement", href: "#" },
  { label: "Sitemap", href: "#" },
] as const;
