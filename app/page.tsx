import type { Metadata } from "next";
import { AboutEducation, Contact, Header, Hero, Projects, Skills } from "@/components/portfolio/Sections";

const title = "Kim Berthilson — AI Developer | AI Automation & Prompt Engineering";
const description = "Portfolio of Kim Berthilson: personal projects in AI agents, multi-agent systems, automation workflows and LLM integrations with Python and FastAPI.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { title, description, card: "summary_large_image" },
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main"><Hero /><Projects /><Skills /><AboutEducation /><Contact /></main>
    </>
  );
}
