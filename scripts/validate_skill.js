#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
