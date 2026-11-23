import { footer, headerCta, headerModelLabel, mobileLinks, navLinks, railSections } from "@/content/site";
import { hero } from "@/content/hero";
import { manifesto } from "@/content/manifesto";
import { performance } from "@/content/performance";
import { featureIntro, features } from "@/content/features";
import { interior } from "@/content/interior";
import { configurator } from "@/content/configurator";
import { reserve } from "@/content/reserve";
import { ConfigProvider } from "@/lib/config-context";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ScrollRail } from "@/components/layout/ScrollRail";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Performance } from "@/components/sections/Performance";
import { DesignFeatures } from "@/components/sections/DesignFeatures";
import { Interior } from "@/components/sections/Interior";
import { Configurator } from "@/components/sections/Configurator";
import { Reserve } from "@/components/sections/Reserve";
import { SiteAnimations } from "@/animations/SiteAnimations";

export default function Home() {
  return (
    <ConfigProvider>
      <SiteHeader links={navLinks} mobileLinks={mobileLinks} cta={headerCta} modelLabel={headerModelLabel} />
      <ScrollRail sections={railSections} />
      <main id="main" tabIndex={-1} className="relative z-10 outline-none">
        <Hero content={hero} />
        <Manifesto content={manifesto} />
        <Performance content={performance} />
        <DesignFeatures intro={featureIntro} features={features} />
        <Interior content={interior} />
        <Configurator content={configurator} />
        <Reserve content={reserve} />
      </main>
      <SiteFooter content={footer} />
      <SiteAnimations />
    </ConfigProvider>
  );
}
