import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import {
  PartnersHeader,
  PartnersCoordinator,
  PartnersGrid,
  PartnersWhere,
  PartnersCta,
} from "./sections";

export const metadata: Metadata = {
  title: "Partners — PackAhead",
  description:
    "Universities, research centres and companies that each cover a link in the chain, from enzymes and biotechnology to film production, packaging and recycling.",
};

export default function PartnersPage() {
  return (
    <main>
      <PartnersHeader />
      <PartnersCoordinator />
      <PartnersGrid />
      <PartnersWhere />
      <PartnersCta />
      <SiteFooter />
    </main>
  );
}
