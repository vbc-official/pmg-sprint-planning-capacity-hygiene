import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "262",
  "slug": "pmg-sprint-planning-capacity-hygiene",
  "title": "High-Signal Sprint Planning, Estimation, and Backlog Refinement",
  "description": "Runs disciplined backlog refinement and sprint planning ceremonies using real team capacity, Definition of Ready gates, relative sizing, and focused sprint goals to improve predictability and flow.",
  "category": "Product Management & Agile",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Team Roster & Availability",
      "detail": "Engineers' PTO, holidays, on-call rotation, and any non-sprint commitments for the upcoming sprint."
    },
    {
      "field": "Historical Velocity & Carryover",
      "detail": "Last 3 to 5 sprints' completed points/count and typical unplanned interrupt load."
    },
    {
      "field": "Top Prioritized Backlog Items",
      "detail": "Candidate stories and bugs ordered by priority for the next 1 to 2 sprints."
    },
    {
      "field": "Target Sprint Goal",
      "detail": "Proposed 1-sentence outcome the team wants to achieve by sprint end."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Enforce Backlog Hygiene and Definition of Ready",
      "actions": [
        "Archive or close stale tickets untouched for > 90 days unless explicitly re-prioritized.",
        "Verify top candidate tickets meet Definition of Ready: clear story, Given-When-Then criteria, designs attached, dependencies resolved."
      ]
    },
    {
      "stepTitle": "Run Focused Mid-Sprint Refinement",
      "actions": [
        "Review upcoming N+1 sprint items 3 to 5 days before planning so engineers can flag technical unknowns early.",
        "Estimate relatively (Fibonacci 1, 2, 3, 5, 8) and immediately split any item sized >= 8 points."
      ]
    },
    {
      "stepTitle": "Calculate Net Sprint Capacity",
      "actions": [
        "Compute net available person-days after subtracting PTO, company holidays, and on-call/support allocation.",
        "Reserve an explicit 15% to 20% buffer for urgent bugs and code-review/deployment overhead."
      ]
    },
    {
      "stepTitle": "Set the Sprint Goal and Commit",
      "actions": [
        "Draft a 1-sentence Sprint Goal that explains why this sprint matters to users or the business.",
        "Pull Ready tickets into the sprint until net capacity is reached, explicitly flagging stretch goals separately."
      ]
    },
    {
      "stepTitle": "Track Flow and Mid-Sprint Scope Changes",
      "actions": [
        "Limit Work-In-Progress (WIP) per engineer so tickets finish rather than piling up in 'In Review'.",
        "Enforce a trade-in rule: if urgent scope enters mid-sprint, an equal-sized item must move out."
      ]
    }
  ],
  "rules": [
    "Net Capacity Formula: `Net Capacity = Trailing 3-Sprint Avg Velocity * (Available Person-Days / Baseline Person-Days) * (1 - Interrupt Buffer)`.",
    "Story Size Ceiling: Any story estimated > 50% of a sprint's duration (e.g., >= 8 points in a 2-week sprint) must be split before commitment.",
    "Scope Swap Rule: Zero free scope additions mid-sprint; every urgent addition requires PM + Tech Lead sign-off and an explicit removal.",
    "Backlog Depth Rule: Maintain at most 2 sprints of fully refined ('Ready') tickets; keep deeper items coarse-grained."
  ],
  "pitfalls": [
    "Using story points to compare velocity across different teams or as individual developer performance metrics.",
    "Planning to 100% theoretical capacity with zero buffer for bugs, PR reviews, or production incidents.",
    "Writing vague tickets during planning live on a call while 8 engineers sit idle.",
    "Letting carried-over stories silently roll over 3 sprints in a row without splitting or re-scoping."
  ],
  "checklist": [
    "Net capacity calculation sheet accounting for PTO, on-call, and bug buffer.",
    "Clear 1-sentence Sprint Goal aligned with product priorities.",
    "Committed sprint backlog where 100% of items pass Definition of Ready and size ceiling.",
    "Mid-sprint scope-change rule and WIP limits agreed by the team."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
