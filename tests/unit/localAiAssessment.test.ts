import { describe, expect, it } from "vitest";
import {
  AI_STAGES,
  assess,
  COMMERCIAL_SERVICES,
  EMPTY_SELECTIONS,
  QUESTIONS,
  select,
  toAnswers,
  USER_RANGES,
  type AssessmentAnswers,
} from "@/lib/localAi/assessment";

const base: AssessmentAnswers = {
  applications: ["documents"],
  sensitivity: "internal",
  infrastructure: "office",
  users: "one",
  priorities: ["control"],
  aiStage: "usingApps",
};
const run = (overrides: Partial<AssessmentAnswers> = {}) =>
  assess({ ...base, ...overrides });

describe("question flow", () => {
  it("defines six questions including ai stage", () => {
    expect(QUESTIONS).toHaveLength(6);
    expect(QUESTIONS[5].id).toBe("aiStage");
    expect(AI_STAGES).toHaveLength(6);
  });

  it("keeps exploring exclusive in multi-select", () => {
    let state = select(EMPTY_SELECTIONS, "applications", "email");
    state = select(state, "applications", "exploring");
    expect(state.applications).toEqual(["exploring"]);
    state = select(state, "applications", "documents");
    expect(state.applications).toEqual(["documents"]);
  });

  it("yields answers only when every question is answered", () => {
    let state = EMPTY_SELECTIONS;
    for (const question of QUESTIONS) {
      expect(toAnswers(state)).toBeNull();
      state = select(state, question.id, question.options[0]);
    }
    expect(toAnswers(state)?.aiStage).toBe("firstTime");
  });
});

describe("technical recommendation", () => {
  it("recommends a workstation for one person with moderate needs", () => {
    expect(run()).toMatchObject({
      recommendation: "workstation",
      reason: "singleWorkstation",
    });
  });

  it("does not force feasibility solely because hardware is unknown", () => {
    const result = run({ infrastructure: "unknown" });
    expect(result.recommendation).not.toBe("feasibility");
    expect(result.infrastructure).toContain("unknown");
  });

  it("evaluates shared infrastructure for small groups without mandating a server", () => {
    expect(run({ users: "few" })).toMatchObject({
      recommendation: "workstation",
      reason: "evaluateShared",
    });
    expect(run({ users: "few", infrastructure: "server" }).recommendation).toBe(
      "dedicated",
    );
  });

  it("emphasises capacity for larger groups", () => {
    expect(run({ users: "team" })).toMatchObject({
      recommendation: "dedicated",
      reason: "centralCapacity",
    });
  });

  it("does not treat an existing server as automatically sufficient", () => {
    expect(run({ infrastructure: "server", users: "one" })).toMatchObject({
      recommendation: "dedicated",
      reason: "existingServerOption",
    });
  });

  it("limits hybrid to reviewed mixed-workload cases", () => {
    expect(
      run({ sensitivity: "public", priorities: ["performance"], users: "one" })
        .recommendation,
    ).toBe("dedicated");
    expect(
      run({
        sensitivity: "public",
        priorities: ["performance"],
        users: "team",
      }),
    ).toMatchObject({ recommendation: "hybrid", reason: "mixedWorkloads" });
  });

  it("blocks hybrid for confidential data", () => {
    expect(
      run({
        sensitivity: "confidential",
        priorities: ["performance"],
        users: "team",
      }).recommendation,
    ).toBe("dedicated");
  });

  it("recommends feasibility only for exploring-only applications", () => {
    expect(
      run({ applications: ["exploring"], aiStage: "firstTime" }),
    ).toMatchObject({ recommendation: "feasibility", reason: "exploringOnly" });
  });
});

describe("commercial recommendation", () => {
  it("maps to existing service ids", () => {
    for (const service of COMMERCIAL_SERVICES) {
      expect(typeof service).toBe("string");
    }
  });

  it("prioritises custom development when requested", () => {
    expect(
      run({
        applications: ["assistants"],
        aiStage: "customSolution",
      }).commercial.primary,
    ).toBe("customAiDevelopment");
  });

  it("suggests integration for own infrastructure goals", () => {
    expect(
      run({ aiStage: "ownInfrastructure" }).commercial.primary,
    ).toBe("localAiIntegration");
  });

  it("suggests automation for workflow and email focus", () => {
    expect(
      run({
        applications: ["automation", "email"],
        aiStage: "improveWorkflows",
      }).commercial.primary,
    ).toBe("automation");
  });

  it("keeps beginners with concrete plans out of training-only", () => {
    expect(
      run({
        applications: ["documents"],
        aiStage: "firstTime",
      }).commercial.primary,
    ).not.toBe("starterCourses");
  });

  it("recommends training when training intent is explicit", () => {
    expect(
      run({
        applications: ["assistants", "documents"],
        aiStage: "training",
      }),
    ).toMatchObject({
      commercial: {
        primary: "starterCourses",
        explanationKey: "trainingExplicit",
      },
    });
  });

  it("does not recommend custom development when training is explicit", () => {
    expect(
      run({
        applications: ["assistants"],
        aiStage: "training",
      }).commercial.primary,
    ).toBe("starterCourses");
  });

  it("shows hub for administrative application patterns", () => {
    expect(run({ applications: ["email"] }).showHub).toBe(true);
    expect(
      run({ applications: ["assistants"], aiStage: "customSolution" }).showHub,
    ).toBe(false);
  });
});

describe("safety invariants", () => {
  it("never recommends hybrid for restricted data", () => {
    for (const sensitivity of ["confidential", "sensitive"] as const) {
      for (const users of USER_RANGES) {
        for (const aiStage of AI_STAGES) {
          const answers: AssessmentAnswers = {
            applications: ["documents", "email"],
            sensitivity,
            infrastructure: "office",
            users,
            priorities: ["performance", "control"],
            aiStage,
          };
          const { recommendation, considerations } = assess(answers);
          expect(recommendation).not.toBe("hybrid");
          expect(considerations).not.toContain("externalServices");
        }
      }
    }
  });

  it("never puts team or many users on a single workstation", () => {
    for (const users of ["team", "many"] as const) {
      const result = run({ users });
      expect(result.recommendation).not.toBe("workstation");
    }
  });
});