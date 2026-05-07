import { ShieldCheck, Fingerprint, Eye } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Content Moderation",
    description:
      "Automated detection systems prevent misuse. Every generation is monitored for harmful content with real-time filtering.",
    color: "bg-accent",
  },
  {
    icon: Fingerprint,
    title: "Accountability",
    description:
      "Full audit trails for all generated content. Voice cloning requires explicit consent verification from voice owners.",
    color: "bg-chart-2",
  },
  {
    icon: Eye,
    title: "AI Provenance",
    description:
      "All AI-generated audio is watermarked with invisible provenance markers, enabling detection and traceability.",
    color: "bg-chart-5",
  },
];

export function Safety() {
  return (
    <section id="safety" className="py-24 px-6 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="inline-block bg-primary border-3 border-foreground px-4 py-1 text-sm font-bold uppercase tracking-widest text-foreground shadow-brutal-sm">
            Safety & Ethics
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-foreground uppercase">
            Responsible AI development
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-foreground font-medium">
            We&apos;re committed to building AI voice technology responsibly, with
            robust safeguards at every layer.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="brutal-card p-8 text-center"
            >
              <div className={`mx-auto mb-6 inline-flex ${pillar.color} border-3 border-foreground p-4 shadow-brutal-sm`}>
                <pillar.icon className="size-8 text-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground uppercase">
                {pillar.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground font-medium">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
