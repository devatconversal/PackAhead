import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import {
  ContactHeader,
  ContactSection,
} from "./sections";

export const metadata: Metadata = {
  title: "Contact — PackAhead",
  description:
    "A question about the project, a press request or an idea for working together? Send a message and the right partner will get back to you.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactHeader />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
