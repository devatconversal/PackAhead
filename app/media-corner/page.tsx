import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import {
  MediaHeader,
  MediaLibrary,
  MediaCta,
} from "./sections";

export const metadata: Metadata = {
  title: "Media corner — PackAhead",
  description:
    "All public documents from the PackAhead project in one place, from deliverables and scientific publications to press releases.",
};

export default function MediaCornerPage() {
  return (
    <main>
      <MediaHeader />
      <MediaLibrary />
      <MediaCta />
      <SiteFooter />
    </main>
  );
}
