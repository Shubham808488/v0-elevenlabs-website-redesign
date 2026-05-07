import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { TrustedBy } from "@/components/sections/trusted-by";
import { Platforms } from "@/components/sections/platforms";
import { CreativeFeatures } from "@/components/sections/creative-features";
import { AgentsFeatures } from "@/components/sections/agents-features";
import { ApiShowcase } from "@/components/sections/api-showcase";
import { ResearchTimeline } from "@/components/sections/research-timeline";
import { Safety } from "@/components/sections/safety";
import { BlogUpdates } from "@/components/sections/blog-updates";
import { Footer } from "@/components/sections/footer";
import { GlobalAudioProvider } from "@/components/global-audio-player";

export default function Home() {
  return (
    <GlobalAudioProvider>
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Platforms />
        <CreativeFeatures />
        <AgentsFeatures />
        <ApiShowcase />
        <ResearchTimeline />
        <Safety />
        <BlogUpdates />
      </main>
      <Footer />
    </GlobalAudioProvider>
  );
}
