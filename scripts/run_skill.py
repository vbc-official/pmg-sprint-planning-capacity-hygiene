#!/usr/bin/env python3
"""Python runner and input validator for pmg-sprint-planning-capacity-hygiene."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
