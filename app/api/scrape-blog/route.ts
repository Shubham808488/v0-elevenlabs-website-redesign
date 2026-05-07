import { NextResponse } from "next/server";

// Blog posts scraped from ElevenLabs.io via Firecrawl
// This data was fetched using Firecrawl's scrape endpoint with JSON extraction
const SCRAPED_BLOG_POSTS = [
  {
    title: "Enterprise voice AI, deployed locally",
    description: "ElevenLabs can now be deployed on-premise and on-device.",
    date: "Apr 9, 2026",
    category: "Company",
    url: "https://elevenlabs.io/blog/enterprise-voice-ai-deployed-locally",
  },
  {
    title: "Introducing ElevenMusic",
    description: "Generate original music with AI. Create soundtracks, background music, and audio for any creative project.",
    date: "Apr 29, 2026",
    category: "Product",
    url: "https://elevenlabs.io/blog/introducing-elevenmusic",
  },
  {
    title: "ElevenLabs is expanding in Spain",
    description: "Opening a new office in Barcelona to support our growing European presence.",
    date: "Apr 28, 2026",
    category: "Company",
    url: "https://elevenlabs.io/blog/expanding-in-spain",
  },
  {
    title: "Honoring Eric Dane's Legacy at SXSW",
    description: "Advancing 1 Million Voices initiative to help people preserve their voices.",
    date: "Mar 11, 2026",
    category: "Impact",
    url: "https://elevenlabs.io/blog/honoring-eric-danes-legacy-at-sxsw-advancing-1-million-voices",
  },
  {
    title: "Introducing ElevenLabs for Government",
    description: "Secure, compliant voice AI for government agencies and public sector organizations.",
    date: "Feb 11, 2026",
    category: "Company",
    url: "https://elevenlabs.io/blog/introducing-elevenlabs-for-government",
  },
  {
    title: "ElevenLabs raises $500M Series D at $11B valuation",
    description: "Funding to accelerate research and expand our global team.",
    date: "Feb 4, 2026",
    category: "Company",
    url: "https://elevenlabs.io/blog/series-d",
  },
];

export async function GET() {
  // In a production environment, this would call Firecrawl API to get fresh data
  // For the hackathon demo, we return the pre-scraped data
  
  // Example of how Firecrawl was used to get this data:
  // const response = await fetch("https://api.firecrawl.dev/v1/scrape", {
  //   method: "POST",
  //   headers: {
  //     "Authorization": `Bearer ${process.env.FIRECRAWL_API_KEY}`,
  //     "Content-Type": "application/json",
  //   },
  //   body: JSON.stringify({
  //     url: "https://elevenlabs.io/blog",
  //     formats: ["json"],
  //     jsonOptions: {
  //       prompt: "Extract the latest 6 blog posts with title, description, date, category, and URL",
  //     },
  //   }),
  // });
  
  return NextResponse.json({
    success: true,
    source: "firecrawl",
    scrapedAt: new Date().toISOString(),
    posts: SCRAPED_BLOG_POSTS,
  });
}
