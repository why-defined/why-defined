import { ContributeSection } from "@/components/contribute-section";
import { DefinitionExplorer } from "@/components/definition-explorer";
import { Hero } from "@/components/hero";
import { MethodSection } from "@/components/method-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <DefinitionExplorer />
        <MethodSection />
        <ContributeSection />
      </main>
      <SiteFooter />
    </>
  );
}
