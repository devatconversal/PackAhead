import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import {
  AboutHeader,
  AboutInvestigates,
  AboutAiBand,
  AboutGoals,
  AboutWhy,
  AboutConsortium,
  AboutFramework,
  AboutTimeline,
} from "./sections";

export const metadata: Metadata = {
  title: "About — PackAhead",
  description:
    "PackAhead is a four year research and innovation project that uses artificial intelligence to improve how cellulose films are produced and recycled.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHeader />
      <AboutInvestigates />
      <AboutAiBand />
      <AboutGoals />
      <AboutWhy />
      <AboutConsortium />
      <AboutFramework />
      <AboutTimeline />
      <SiteFooter />
    </main>
  );
}
