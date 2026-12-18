#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="262"
SKILL_SLUG="pmg-sprint-planning-capacity-hygiene"
REPO_URL="https://github.com/vbc-official/pmg-sprint-planning-capacity-hygiene.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Team Roster & Availability" "Engineers' PTO, holidays, on-call rotation, and any non-sprint commitments for the upcoming sprint."
  printf '  - %s: %s\n' "Historical Velocity & Carryover" "Last 3 to 5 sprints' completed points/count and typical unplanned interrupt load."
  printf '  - %s: %s\n' "Top Prioritized Backlog Items" "Candidate stories and bugs ordered by priority for the next 1 to 2 sprints."
  printf '  - %s: %s\n' "Target Sprint Goal" "Proposed 1-sentence outcome the team wants to achieve by sprint end."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Net capacity calculation sheet accounting for PTO, on-call, and bug buffer."
  printf '%s\n' "2. [ ] Clear 1-sentence Sprint Goal aligned with product priorities."
  printf '%s\n' "3. [ ] Committed sprint backlog where 100% of items pass Definition of Ready and size ceiling."
  printf '%s\n' "4. [ ] Mid-sprint scope-change rule and WIP limits agreed by the team."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
