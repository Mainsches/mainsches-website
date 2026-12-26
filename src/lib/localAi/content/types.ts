import type { FaqItem } from "@/lib/i18n/types";
import type {
  AiStage,
  Application,
  CommercialService,
  Consideration,
  HeadlineKey,
  Infrastructure,
  InfrastructureNote,
  NextStep,
  Priority,
  Reason,
  Recommendation,
  Sensitivity,
  ServiceExplanationKey,
  SummaryKey,
  UserRange,
} from "@/lib/localAi/assessment";

interface TitledText {
  title: string;
  body: string;
}

interface OptionText {
  label: string;
  hint?: string;
}

interface QuestionText<Option extends string> {
  /** Short name in the step overview. */
  step: string;
  question: string;
  options: Record<Option, OptionText>;
}

export type ApplicationExampleId =
  | "documents"
  | "knowledge"
  | "email"
  | "extraction"
  | "administration"
  | "assistants"
  | "technical";

export interface ApplicationsContent {
  label: string;
  title: string;
  lede: string;
  problemLabel: string;
  processLabel: string;
  outcomeLabel: string;
  items: {
    id: ApplicationExampleId;
    title: string;
    problem: string;
    process: string;
    outcome: string;
  }[];
}

export interface AssessmentContent {
  label: string;
  title: string;
  lede: string;
  privacy: string;
  noScript: string;
  noScriptCta: string;
  /** "{current}" and "{total}" are replaced. */
  progress: string;
  multipleHint: string;
  singleHint: string;
  exploringExclusiveHint: string;
  missing: string;
  back: string;
  next: string;
  showResult: string;
  questions: {
    applications: QuestionText<Application>;
    sensitivity: QuestionText<Sensitivity>;
    infrastructure: QuestionText<Infrastructure>;
    users: QuestionText<UserRange>;
    priorities: QuestionText<Priority>;
    aiStage: QuestionText<AiStage>;
  };
  result: {
    label: string;
    /** Screen-reader announcement; "{result}" is replaced. */
    announcement: string;
    examplesTitle: string;
    technicalTitle: string;
    recommendationEyebrow: string;
    detailsShow: string;
    detailsHide: string;
    detailsTitle: string;
    disclaimer: string;
    ctaNote: string;
    edit: string;
    restart: string;
    headlines: Record<HeadlineKey, string>;
    summaries: Record<SummaryKey, string>;
    serviceNames: Record<CommercialService, string>;
    serviceCtas: Record<CommercialService, string>;
    serviceExplanations: Record<ServiceExplanationKey, string>;
    secondaryServiceLabel: string;
    hub: {
      name: string;
      description: string;
      link: string;
    };
    directions: Record<Recommendation, TitledText>;
    conclusions: Record<Reason, string>;
    useCases: Record<Application, string>;
    infrastructure: Record<InfrastructureNote, string>;
    considerations: Record<Consideration, TitledText>;
    nextSteps: Record<NextStep, string>;
  };
}

/**
 * Copy for the local-AI page. Kept outside the site dictionary because some
 * pages hand that dictionary to client components, which would ship this
 * page's text to them as well.
 */
export interface LocalAiContent {
  hero: {
    label: string;
    titleLines: [string, string, string];
    lede: string;
    ctaPrimary: string;
    ctaSecondary: string;
    diagram: {
      ariaLabel: string;
      boundary: string;
      inputs: [string, string, string];
      core: [string, string];
      outputs: [string, string, string];
    };
  };
  definition: {
    label: string;
    title: string;
    lead: string;
    blocks: TitledText[];
  };
  comparison: {
    label: string;
    title: string;
    lede: string;
    caption: string;
    criterionLabel: string;
    localLabel: string;
    cloudLabel: string;
    rows: { criterion: string; local: string; cloud: string }[];
    strengthsLabel: string;
    limitsLabel: string;
    summary: { title: string; strengths: string; limits: string }[];
    hybrid: TitledText;
  };
  applications: ApplicationsContent;
  hardware: {
    label: string;
    title: string;
    lede: string;
    tasksLabel: string;
    noteLabel: string;
    /** Three rising steps of local hardware. */
    steps: { title: string; body: string; tasks: string; note: string }[];
    hybrid: { title: string; body: string; tasks: string; note: string };
    factorsTitle: string;
    factors: TitledText[];
  };
  assessment: AssessmentContent;
  expertise: {
    label: string;
    title: string;
    lede: string;
    services: TitledText[];
    hub: TitledText;
    hubLink: string;
    servicesLink: string;
    useCasesLink: string;
  };
  faq: { label: string; title: string; items: FaqItem[] };
  closing: {
    label: string;
    title: string;
    lede: string;
    cta: string;
    assessmentLink: string;
  };
}