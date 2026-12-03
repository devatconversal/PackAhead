import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { LEGAL_PAGES, SITE_PAGES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sitemap — PackAhead",
  description: "An overview of every page on the PackAhead website.",
};

export default function SiteMapPage() {
  return (
    <LegalPage title="Sitemap." intro="Every page on this website at a glance." showUpdated={false}>
      <h2>Project</h2>
      <ul>
        {SITE_PAGES.map((page) => (
          <li key={page.href}>
            <Link href={page.href}>{page.label}</Link>
          </li>
        ))}
      </ul>

      <h2>Legal</h2>
      <ul>
        {LEGAL_PAGES.filter((page) => page.href !== "/site-map").map((page) => (
          <li key={page.href}>
            <Link href={page.href}>{page.label}</Link>
          </li>
        ))}
      </ul>
    </LegalPage>
  );
}
