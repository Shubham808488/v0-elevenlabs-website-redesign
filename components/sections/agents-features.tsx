"use client";

import {
  Phone,
  BarChart3,
  TestTube2,
  Shield,
  Workflow,
} from "lucide-react";
import { AudioOverviewPlayer } from "@/components/audio-overview-player";

const AGENTS_AUDIO =
  "ElevenAgents empowers you to build conversational AI agents. Deploy omnichannel voice agents across phone, web, and messaging. Get real-time analytics on conversations. Test with simulated scenarios before going live. Apply guardrails for safe, on-brand interactions. And build complex workflows with multi-step agent orchestration.";

const features = [
  {
    icon: Phone,
    title: "Omnichannel Agents",
    description:
      "Deploy voice agents across phone, web, and messaging platforms with a unified experience.",
    stat: "5+ channels",
    color: "bg-chart-5",
  },
  {
    icon: BarChart3,
    title: "Conversation Analytics",
    description:
      "Real-time dashboards for sentiment, resolution rates, and conversation quality metrics.",
    stat: "99.9% uptime",
    color: "bg-accent",
  },
  {
    icon: TestTube2,
    title: "Agent Testing",
    description:
      "Simulate thousands of conversations to test edge cases before deploying to production.",
    stat: "10K+ tests/hr",
    color: "bg-chart-2",
  },
  {
    icon: Shield,
    title: "Guardrails",
    description:
      "Set topic boundaries, compliance rules, and escalation triggers for safe interactions.",
    stat: "Enterprise-grade",
    color: "bg-primary",
  },
  {
    icon: Workflow,
    title: "Workflow Builder",
    description:
      "Design complex multi-step agent workflows with conditional logic and external integrations.",
    stat: "No-code builder",
    color: "bg-chart-4",
  },
];

export function AgentsFeatures() {
  return (
    <section id="agents" className="py-24 px-6 bg-muted">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <span className="inline-block bg-chart-5 border-3 border-foreground px-4 py-1 text-sm font-bold uppercase tracking-widest text-card shadow-brutal-sm">
              ElevenAgents
            </span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-foreground uppercase">
              Conversational AI, deployed
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground font-medium">
              Build, test, and deploy AI voice agents that handle real
              conversations across every channel.
            </p>
          </div>
          <AudioOverviewPlayer
            sectionId="agents"
            text={AGENTS_AUDIO}
            label="Listen"
            className="hidden md:inline-flex shrink-0"
          />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="brutal-card p-6"
            >
              <div className="flex items-start justify-between">
                <div className={`inline-flex ${feature.color} border-3 border-foreground p-3 shadow-brutal-sm`}>
                  <feature.icon className="size-6 text-foreground" />
                </div>
                <span className="bg-foreground text-card px-3 py-1 text-xs font-bold uppercase">
                  {feature.stat}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-foreground uppercase">
                {feature.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground font-medium">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mock Agent Chat */}
        <div className="mt-16 mx-auto max-w-lg brutal-card bg-card p-6">
          <div className="mb-4 flex items-center gap-3 border-b-3 border-foreground pb-4">
            <div className="size-4 bg-accent border-2 border-foreground" />
            <span className="text-sm font-bold text-foreground uppercase">
              Agent Live Demo
            </span>
            <span className="ml-auto text-xs font-bold text-muted-foreground uppercase">
              Powered by ElevenAgents
            </span>
          </div>
          <div className="space-y-4">
            <div className="flex justify-end">
              <div className="bg-chart-2 border-3 border-foreground px-4 py-3 text-sm font-medium text-foreground max-w-[80%] shadow-brutal-sm">
                Hi, I&apos;d like to check on my order status.
              </div>
            </div>
            <div className="flex justify-start">
              <div className="bg-muted border-3 border-foreground px-4 py-3 text-sm font-medium text-foreground max-w-[80%] shadow-brutal-sm">
                Of course! I&apos;d be happy to help. Could you please provide me
                with your order number?
              </div>
            </div>
            <div className="flex justify-end">
              <div className="bg-chart-2 border-3 border-foreground px-4 py-3 text-sm font-medium text-foreground max-w-[80%] shadow-brutal-sm">
                Sure, it&apos;s ORD-284719.
              </div>
            </div>
            <div className="flex justify-start">
              <div className="bg-muted border-3 border-foreground px-4 py-3 text-sm font-medium text-foreground max-w-[80%] shadow-brutal-sm">
                Your order shipped yesterday and is expected to arrive by
                Thursday. Would you like me to send the tracking link?
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
