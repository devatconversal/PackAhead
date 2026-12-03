import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import {
  InitiativesHeader,
  InitiativesNetwork,
  InitiativesSister,
  InitiativesCta,
} from "./sections";

export const metadata: Metadata = {
  title: "Connected initiatives — PackAhead",
  description:
    "PackAhead plugs into the European S3 Partnership on Food Packaging and works alongside its sister project BioValueAI, funded under the same EU call.",
};

export default function ConnectedInitiativesPage() {
  return (
    <main>
      <InitiativesHeader />
      <InitiativesNetwork />
      <InitiativesSister />
      <InitiativesCta />
      <SiteFooter />
    </main>
  );
}
