/**
 * Local-AI assessment: pure, deterministic decision rules.
 *
 * The engine only knows ids and returns ids; every visible sentence lives in
 * the localized content. It has no side effects and touches no browser API.
 */

import type { ServiceInterest } from "@/lib/services/schema";

export const APPLICATIONS = [
  "documents",
  "knowledge",
  "automation",
  "email",
  "assistants",
  "exploring",
] as const;
export const SENSITIVITIES = [
  "public",
  "internal",
  "confidential",
  "sensitive",
] as const;
export const INFRASTRUCTURES = [
  "office",
  "powerful",
  "server",
  "unknown",
] as const;
export const USER_RANGES = ["one", "few", "team", "many"] as const;
export const PRIORITIES = [
  "control",
  "independence",
  "costs",
  "performance",
  "automation",
] as const;
export const AI_STAGES = [
  "firstTime",
  "usingApps",
  "improveWorkflows",
  "customSolution",
  "ownInfrastructure",
  "training",
] as const;

export type Application = (typeof APPLICATIONS)[number];
export type Sensitivity = (typeof SENSITIVITIES)[number];
export type Infrastructure = (typeof INFRASTRUCTURES)[number];
export type UserRange = (typeof USER_RANGES)[number];
export type Priority = (typeof PRIORITIES)[number];
export type AiStage = (typeof AI_STAGES)[number];

/** Primary services the assessment may recommend (subset of ServiceInterest). */
export const COMMERCIAL_SERVICES = [
  "toolConsulting",
  "localAiIntegration",
  "customAiDevelopment",
  "automation",
  "potentialAnalysis",
  "starterCourses",
] as const;

export type CommercialService = (typeof COMMERCIAL_SERVICES)[number];

export interface AssessmentAnswers {
  applications: readonly Application[];
  sensitivity: Sensitivity;
  infrastructure: Infrastructure;
  users: UserRange;
  priorities: readonly Priority[];
  aiStage: AiStage;
}

export type Recommendation =
  | "workstation"
  | "dedicated"
  | "hybrid"
  | "feasibility";

export type Reason =
  | "exploringOnly"
  | "singleWorkstation"
  | "evaluateShared"
  | "centralCapacity"
  | "existingServerOption"
  | "performanceNeedsHardware"
  | "mixedWorkloads"
  | "publicTeamHybrid";

export type CommercialReason =
  | "customSoftware"
  | "localDeployment"
  | "workflowAutomation"
  | "unclearRequirements"
  | "toolGuidance"
  | "learningFocus";

export type HeadlineKey =
  | "workstationStart"
  | "sharedTryout"
  | "centralLocal"
  | "workflowAutomation"
  | "hybridSetup"
  | "feasibilityStep"
  | "customSoftware"
  | "integrationSetup"
  | "toolOrientation"
  | "trainingCourse";

export type SummaryKey =
  | "workstationStart"
  | "sharedTryout"
  | "centralLocal"
  | "workflowAutomation"
  | "hybridSetup"
  | "feasibilityStep"
  | "customSoftware"
  | "integration"
  | "consulting"
  | "training";

export type ServiceExplanationKey =
  | "trainingExplicit"
  | "customExplicit"
  | "integrationExplicit"
  | "automationExplicit"
  | "potentialExplicit"
  | "consultingUsingApps"
  | "consultingGeneral"
  | "learningGeneral";

export type InfrastructureNote =
  | Infrastructure
  | "concurrentUsers"
  | "largeTeam"
  | "documentLoad";

export type Consideration =
  | "confidentialData"
  | "sensitiveData"
  | "performanceVsConfidentiality"
  | "performanceVsIndependence"
  | "performanceVsControl"
  | "externalServices"
  | "control"
  | "independence"
  | "costs"
  | "automation"
  | "email"
  | "resultQuality";

export type NextStep =
  | "inventory"
  | "findUseCase"
  | "testOnDevice"
  | "clarifyProtection"
  | "planCapacity"
  | "separateData";

export interface CommercialRecommendation {
  primary: CommercialService;
  secondary?: CommercialService;
  reason: CommercialReason;
  explanationKey: ServiceExplanationKey;
}

export interface AssessmentResult {
  recommendation: Recommendation;
  reason: Reason;
  commercial: CommercialRecommendation;
  headlineKey: HeadlineKey;
  summaryKey: SummaryKey;
  showHub: boolean;
  applications: Application[];
  infrastructure: InfrastructureNote[];
  considerations: Consideration[];
  nextStep: NextStep;
}

function isRestricted(sensitivity: Sensitivity): boolean {
  return sensitivity === "confidential" || sensitivity === "sensitive";
}

function exploringOnly(applications: readonly Application[]): boolean {
  return (
    applications.length > 0 && applications.every((item) => item === "exploring")
  );
}

function hasImplementationIntent(answers: AssessmentAnswers): boolean {
  if (answers.aiStage === "training") return false;
  const { applications, aiStage, priorities } = answers;
  if (
    applications.some(
      (item) =>
        item !== "exploring" &&
        (item === "automation" ||
          item === "email" ||
          item === "assistants" ||
          item === "documents" ||
          item === "knowledge"),
    )
  ) {
    return true;
  }
  if (
    aiStage === "customSolution" ||
    aiStage === "ownInfrastructure" ||
    aiStage === "improveWorkflows"
  ) {
    return true;
  }
  return priorities.includes("automation") || priorities.includes("performance");
}

/**
 * Whether external services may appear in the recommendation at all.
 * Confidentiality and independence always outrank performance; for internal
 * information, an explicit wish for control does too.
 */
function allowsExternal(answers: AssessmentAnswers): boolean {
  const { sensitivity, priorities } = answers;
  if (isRestricted(sensitivity)) return false;
  if (priorities.includes("independence")) return false;
  return !(sensitivity === "internal" && priorities.includes("control"));
}

function decideTechnical(answers: AssessmentAnswers): [Recommendation, Reason] {
  const { applications, sensitivity, infrastructure, users, priorities } =
    answers;

  if (exploringOnly(applications)) {
    return ["feasibility", "exploringOnly"];
  }

  const wantsPerformance = priorities.includes("performance");
  const largeGroup = users === "team" || users === "many";

  if (
    allowsExternal(answers) &&
    wantsPerformance &&
    largeGroup &&
    infrastructure !== "server"
  ) {
    return ["hybrid", "mixedWorkloads"];
  }

  if (
    allowsExternal(answers) &&
    sensitivity === "public" &&
    largeGroup &&
    infrastructure !== "server" &&
    !priorities.includes("independence")
  ) {
    return ["hybrid", "publicTeamHybrid"];
  }

  if (largeGroup) {
    return ["dedicated", "centralCapacity"];
  }

  if (users === "few") {
    if (
      infrastructure === "server" ||
      applications.includes("knowledge") ||
      applications.includes("assistants")
    ) {
      return ["dedicated", "evaluateShared"];
    }
    return ["workstation", "evaluateShared"];
  }

  if (infrastructure === "server") {
    return ["dedicated", "existingServerOption"];
  }

  if (wantsPerformance && infrastructure === "office") {
    return ["dedicated", "performanceNeedsHardware"];
  }

  return ["workstation", "singleWorkstation"];
}

const COMMERCIAL_PRECEDENCE: readonly CommercialService[] = [
  "customAiDevelopment",
  "localAiIntegration",
  "automation",
  "potentialAnalysis",
  "toolConsulting",
  "starterCourses",
];

/**
 * Commercial precedence when signals compete:
 * training intent → custom software → local integration → automation →
 * potential analysis → tool consulting → starter courses (fallback).
 * Technical and commercial recommendations are decided independently.
 */
function scoreCommercial(answers: AssessmentAnswers): Record<CommercialService, number> {
  const scores: Record<CommercialService, number> = {
    toolConsulting: 0,
    localAiIntegration: 0,
    customAiDevelopment: 0,
    automation: 0,
    potentialAnalysis: 0,
    starterCourses: 0,
  };

  const { applications, aiStage, priorities } = answers;
  const onlyExploring = exploringOnly(applications);

  if (aiStage === "training") {
    scores.starterCourses = 15;
    if (onlyExploring) scores.potentialAnalysis += 1;
    return scores;
  }

  if (applications.includes("assistants")) scores.customAiDevelopment += 3;
  if (aiStage === "customSolution") scores.customAiDevelopment += 6;
  if (aiStage === "customSolution" && applications.includes("assistants")) {
    scores.customAiDevelopment += 2;
  }

  if (aiStage === "ownInfrastructure") scores.localAiIntegration += 6;
  if (priorities.includes("independence")) scores.localAiIntegration += 2;
  if (priorities.includes("control")) scores.localAiIntegration += 1;
  if (
    applications.includes("documents") ||
    applications.includes("knowledge")
  ) {
    scores.localAiIntegration += 1;
  }

  if (applications.includes("automation")) scores.automation += 5;
  if (applications.includes("email")) scores.automation += 4;
  if (priorities.includes("automation")) scores.automation += 3;
  if (aiStage === "improveWorkflows") scores.automation += 3;

  if (onlyExploring) scores.potentialAnalysis += 6;
  if (aiStage === "firstTime" && onlyExploring) scores.potentialAnalysis += 2;
  if (aiStage === "firstTime" && !hasImplementationIntent(answers)) {
    scores.potentialAnalysis += 1;
  }

  if (aiStage === "usingApps") scores.toolConsulting += 5;
  if (
    aiStage === "firstTime" &&
    !onlyExploring &&
    hasImplementationIntent(answers)
  ) {
    scores.toolConsulting += 2;
  }
  if (applications.includes("exploring") && !onlyExploring) {
    scores.toolConsulting += 1;
  }

  if (aiStage === "firstTime" && onlyExploring && !hasImplementationIntent(answers)) {
    scores.starterCourses += 3;
  }

  if (hasImplementationIntent(answers)) {
    scores.starterCourses = 0;
  }

  return scores;
}

function pickCommercial(
  scores: Record<CommercialService, number>,
): CommercialService {
  let best: CommercialService = "toolConsulting";
  let bestScore = -1;
  for (const service of COMMERCIAL_PRECEDENCE) {
    const value = scores[service];
    if (
      value > bestScore ||
      (value === bestScore &&
        COMMERCIAL_PRECEDENCE.indexOf(service) <
          COMMERCIAL_PRECEDENCE.indexOf(best))
    ) {
      bestScore = value;
      best = service;
    }
  }
  if (bestScore <= 0) {
    return "toolConsulting";
  }
  return best;
}

function serviceExplanationKey(
  primary: CommercialService,
  answers: AssessmentAnswers,
): ServiceExplanationKey {
  if (answers.aiStage === "training" && primary === "starterCourses") {
    return "trainingExplicit";
  }
  switch (primary) {
    case "customAiDevelopment":
      return "customExplicit";
    case "localAiIntegration":
      return "integrationExplicit";
    case "automation":
      return "automationExplicit";
    case "potentialAnalysis":
      return "potentialExplicit";
    case "starterCourses":
      return "learningGeneral";
    case "toolConsulting":
      return answers.aiStage === "usingApps"
        ? "consultingUsingApps"
        : "consultingGeneral";
    default:
      return "consultingGeneral";
  }
}

function commercialReason(
  primary: CommercialService,
  answers: AssessmentAnswers,
): CommercialReason {
  switch (primary) {
    case "customAiDevelopment":
      return "customSoftware";
    case "localAiIntegration":
      return "localDeployment";
    case "automation":
      return "workflowAutomation";
    case "potentialAnalysis":
      return "unclearRequirements";
    case "starterCourses":
      return "learningFocus";
    case "toolConsulting":
    default:
      return answers.aiStage === "usingApps" ? "toolGuidance" : "toolGuidance";
  }
}

function recommendCommercial(
  answers: AssessmentAnswers,
  technical: Recommendation,
): CommercialRecommendation {
  const scores = scoreCommercial(answers);
  const primary = pickCommercial(scores);
  let secondary: CommercialService | undefined;

  const sorted = COMMERCIAL_PRECEDENCE.map((service) => ({
    service,
    score: scores[service],
  })).sort((a, b) => b.score - a.score);

  const firstRanked = sorted[0];
  const secondRanked = sorted[1];
  if (
    firstRanked &&
    secondRanked &&
    secondRanked.score > 0 &&
    firstRanked.score - secondRanked.score <= 2 &&
    secondRanked.service !== primary
  ) {
    secondary = secondRanked.service;
  }

  if (technical === "feasibility" && primary !== "potentialAnalysis") {
    if (scores.potentialAnalysis >= scores[primary] - 1) {
      return {
        primary: "potentialAnalysis",
        secondary: primary,
        reason: "unclearRequirements",
        explanationKey: serviceExplanationKey("potentialAnalysis", answers),
      };
    }
  }

  return {
    primary,
    secondary,
    reason: commercialReason(primary, answers),
    explanationKey: serviceExplanationKey(primary, answers),
  };
}

function shouldShowHub(
  answers: AssessmentAnswers,
  commercial: CommercialRecommendation,
): boolean {
  if (commercial.primary === "starterCourses") return false;
  if (commercial.primary === "customAiDevelopment") return false;
  const hubApps: Application[] = ["automation", "email", "documents", "knowledge"];
  return answers.applications.some((item) => hubApps.includes(item));
}

function presentationKeys(
  technical: Recommendation,
  commercial: CommercialRecommendation,
  reason: Reason,
): { headlineKey: HeadlineKey; summaryKey: SummaryKey } {
  if (commercial.primary === "starterCourses") {
    return { headlineKey: "trainingCourse", summaryKey: "training" };
  }
  if (commercial.primary === "customAiDevelopment") {
    return { headlineKey: "customSoftware", summaryKey: "customSoftware" };
  }
  if (commercial.primary === "automation") {
    return { headlineKey: "workflowAutomation", summaryKey: "workflowAutomation" };
  }
  if (commercial.primary === "localAiIntegration") {
    return { headlineKey: "integrationSetup", summaryKey: "integration" };
  }
  if (
    commercial.primary === "potentialAnalysis" ||
    technical === "feasibility"
  ) {
    return { headlineKey: "feasibilityStep", summaryKey: "feasibilityStep" };
  }
  if (technical === "hybrid") {
    return { headlineKey: "hybridSetup", summaryKey: "hybridSetup" };
  }
  if (technical === "dedicated") {
    return { headlineKey: "centralLocal", summaryKey: "centralLocal" };
  }
  if (commercial.primary === "toolConsulting") {
    return { headlineKey: "toolOrientation", summaryKey: "consulting" };
  }
  if (technical === "workstation" && reason === "evaluateShared") {
    return { headlineKey: "sharedTryout", summaryKey: "sharedTryout" };
  }
  return { headlineKey: "workstationStart", summaryKey: "workstationStart" };
}

function infrastructureNotes(answers: AssessmentAnswers): InfrastructureNote[] {
  const notes: InfrastructureNote[] = [answers.infrastructure];
  if (answers.users === "few") notes.push("concurrentUsers");
  if (answers.users === "team" || answers.users === "many") {
    notes.push("largeTeam");
  }
  if (
    answers.applications.includes("documents") ||
    answers.applications.includes("knowledge")
  ) {
    notes.push("documentLoad");
  }
  return notes;
}

function considerations(
  answers: AssessmentAnswers,
  recommendation: Recommendation,
): Consideration[] {
  const { applications, sensitivity, priorities } = answers;
  const restricted = isRestricted(sensitivity);
  const wants = (priority: Priority) => priorities.includes(priority);
  const items: Consideration[] = [];

  if (sensitivity === "sensitive") items.push("sensitiveData");
  if (sensitivity === "confidential") items.push("confidentialData");

  if (wants("performance")) {
    if (restricted) items.push("performanceVsConfidentiality");
    if (wants("independence")) items.push("performanceVsIndependence");
    if (sensitivity === "internal" && wants("control")) {
      items.push("performanceVsControl");
    }
  }

  if (recommendation === "hybrid") items.push("externalServices");
  if (
    wants("control") &&
    !restricted &&
    !items.includes("performanceVsControl")
  ) {
    items.push("control");
  }
  if (wants("independence") && !items.includes("performanceVsIndependence")) {
    items.push("independence");
  }
  if (wants("costs")) items.push("costs");
  if (wants("automation") || applications.includes("automation")) {
    items.push("automation");
  }
  if (applications.includes("email")) items.push("email");
  items.push("resultQuality");
  return items;
}

function nextStep(
  answers: AssessmentAnswers,
  recommendation: Recommendation,
  reason: Reason,
): NextStep {
  if (answers.infrastructure === "unknown") {
    return recommendation === "feasibility" ? "inventory" : "inventory";
  }
  switch (recommendation) {
    case "feasibility":
      return reason === "exploringOnly" ? "findUseCase" : "inventory";
    case "hybrid":
      return "separateData";
    case "workstation":
      return "testOnDevice";
    case "dedicated":
      return isRestricted(answers.sensitivity)
        ? "clarifyProtection"
        : "planCapacity";
  }
}

export function assess(answers: AssessmentAnswers): AssessmentResult {
  const [recommendation, reason] = decideTechnical(answers);
  const commercial = recommendCommercial(answers, recommendation);
  const { headlineKey, summaryKey } = presentationKeys(
    recommendation,
    commercial,
    reason,
  );
  return {
    recommendation,
    reason,
    commercial,
    headlineKey,
    summaryKey,
    showHub: shouldShowHub(answers, commercial),
    applications: APPLICATIONS.filter((item) =>
      answers.applications.includes(item),
    ),
    infrastructure: infrastructureNotes(answers),
    considerations: considerations(answers, recommendation),
    nextStep: nextStep(answers, recommendation, reason),
  };
}

/** Maps assessment recommendations to form interest ids. */
export function commercialToServiceInterest(
  service: CommercialService,
): ServiceInterest {
  return service;
}

/* ---------------------------------------------------------------------------
   Question flow
--------------------------------------------------------------------------- */

export const QUESTIONS = [
  { id: "applications", multiple: true, options: APPLICATIONS },
  { id: "sensitivity", multiple: false, options: SENSITIVITIES },
  { id: "infrastructure", multiple: false, options: INFRASTRUCTURES },
  { id: "users", multiple: false, options: USER_RANGES },
  { id: "priorities", multiple: true, options: PRIORITIES },
  { id: "aiStage", multiple: false, options: AI_STAGES },
] as const;

export type QuestionId = (typeof QUESTIONS)[number]["id"];

export type Selections = Record<QuestionId, readonly string[]>;

export const EMPTY_SELECTIONS: Selections = {
  applications: [],
  sensitivity: [],
  infrastructure: [],
  users: [],
  priorities: [],
  aiStage: [],
};

/** Toggles a multiple-choice option or replaces a single-choice answer. */
export function select(
  selections: Selections,
  id: QuestionId,
  option: string,
): Selections {
  const question = QUESTIONS.find((item) => item.id === id)!;
  const current = selections[id];

  if (id === "applications") {
    if (option === "exploring") {
      return {
        ...selections,
        applications: current.includes("exploring") ? [] : ["exploring"],
      };
    }
    const base = current.filter((item) => item !== "exploring");
    const next = base.includes(option)
      ? base.filter((item) => item !== option)
      : [...base, option];
    return { ...selections, applications: next };
  }

  const next = !question.multiple
    ? [option]
    : current.includes(option)
      ? current.filter((item) => item !== option)
      : [...current, option];
  return { ...selections, [id]: next };
}

export function toAnswers(selections: Selections): AssessmentAnswers | null {
  const pick = <T extends string>(options: readonly T[], id: QuestionId) =>
    options.filter((option) => selections[id].includes(option));

  const applications = pick(APPLICATIONS, "applications");
  const [sensitivity] = pick(SENSITIVITIES, "sensitivity");
  const [infrastructure] = pick(INFRASTRUCTURES, "infrastructure");
  const [users] = pick(USER_RANGES, "users");
  const priorities = pick(PRIORITIES, "priorities");
  const [aiStage] = pick(AI_STAGES, "aiStage");

  if (
    applications.length === 0 ||
    !sensitivity ||
    !infrastructure ||
    !users ||
    priorities.length === 0 ||
    !aiStage
  ) {
    return null;
  }
  return { applications, sensitivity, infrastructure, users, priorities, aiStage };
}