import { Bot, Filter, Kanban, Layers, Send, Sparkles } from "lucide-react";
import {
  AboutSection,
  BenefitsSection,
  CtaBanner,
  FeaturesSection,
  HeroSection,
  LandingFooter,
  LandingNavbar,
  type BenefitStat,
  type FeatureItem,
} from "@/components/homepage";

const PREVIEW_METRICS = [
  {
    label: "Qualified Leads",
    value: "1,284",
    note: "+24.6% this week",
    tone: "mint" as const,
  },
  {
    label: "Active Batches",
    value: "18",
    note: "3 running AI scoring",
    tone: "default" as const,
  },
  {
    label: "Outreach Reply Rate",
    value: "31.4%",
    note: "Above benchmark",
    tone: "primary" as const,
  },
];

const WITHOUT_REVX = [
  "Hours wasted copying businesses from maps and directories into sheets.",
  "Duplicate, outdated, or unqualified contacts clogging your CRM.",
  "No objective scoring criteria to prioritize high-intent buyers.",
  "Disconnected outreach tools with zero pipeline visibility.",
];

const WITH_REVX = [
  "Prompt-driven discovery batches built around your exact niche and city.",
  "Automated cleaning, enrichment, and deduplication via AI pipelines.",
  "Custom qualification scoring so you only contact ready-to-buy leads.",
  "Unified outreach and deal pipeline inside a multi-tenant workspace.",
];

const LANDING_FEATURES: FeatureItem[] = [
  {
    icon: Sparkles,
    title: "AI Lead Discovery",
    description:
      "Describe your ideal customer, location, and batch size to launch targeted discovery jobs in seconds.",
    tag: "Core USP",
  },
  {
    icon: Filter,
    title: "Automated Cleaning",
    description:
      "Normalize raw records and strip out duplicates, invalid phones, and dead websites automatically.",
  },
  {
    icon: Bot,
    title: "Intelligent Scoring",
    description:
      "Rank every prospect against custom business rules before a single outreach message is sent.",
    tag: "AI",
  },
  {
    icon: Layers,
    title: "Batch Management",
    description:
      "Track live progress across multiple concurrent discovery and enrichment queues from one table.",
  },
  {
    icon: Send,
    title: "Multi-Channel Outreach",
    description:
      "Launch structured follow-ups via email, WhatsApp, and automated webhook workflows.",
  },
  {
    icon: Kanban,
    title: "Built-in Pipeline CRM",
    description:
      "Move qualified replies through deal stages without paying for three separate SaaS tools.",
  },
];

const PLATFORM_BENEFITS: BenefitStat[] = [
  {
    value: "10x",
    label: "Faster Prospecting",
    description:
      "Replace days of manual research with automated discovery runs.",
  },
  {
    value: "95%",
    label: "Cleaner Lead Data",
    description:
      "Deduplication and normalization keep your workspace clutter-free.",
  },
  {
    value: "3x",
    label: "Higher Reply Rates",
    description:
      "Focus outreach only on prospects scored against your exact ICP.",
  },
  {
    value: "1",
    label: "Unified Workspace",
    description:
      "Discovery, scoring, outreach, and pipeline under a single roof.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingNavbar ctaHref="/login" />

      <main>
        <HeroSection metrics={PREVIEW_METRICS} ctaHref="/login" />

        <AboutSection
          heading="Stop chasing cold spreadsheets"
          description="Modern B2B sales teams shouldn't spend half their week cleaning CSVs. RevXAI turns lead generation into a repeatable, automated system."
          withoutRevx={WITHOUT_REVX}
          withRevx={WITH_REVX}
        />

        <FeaturesSection
          heading="Built for speed, accuracy, and scale"
          subheading="Every module works together inside one clean SaaS architecture."
          items={LANDING_FEATURES}
        />

        <BenefitsSection
          heading="Real leverage for growing teams"
          subheading="Less busywork for founders and SDRs—more conversations with qualified buyers."
          stats={PLATFORM_BENEFITS}
        />

        <CtaBanner
          heading="Ready to rev your revenue pipeline?"
          subheading="Step into the RevXAI workspace and launch your first AI-qualified lead batch in minutes."
          ctaLabel="Xplore RevXAI Now"
          ctaHref="/login"
        />
      </main>

      <LandingFooter />
    </div>
  );
}
