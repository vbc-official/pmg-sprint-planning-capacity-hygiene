# High-Signal Sprint Planning, Estimation, and Backlog Refinement (Lập kế hoạch Sprint, ước lượng khối lượng và làm sạch Backlog hiệu quả)

> **Category / Danh mục:** Product Management & Agile | **Repository:** `vbc-official/pmg-sprint-planning-capacity-hygiene` | **License:** MIT

- **EN:** Runs disciplined backlog refinement and sprint planning ceremonies using real team capacity, Definition of Ready gates, relative sizing, and focused sprint goals to improve predictability and flow.
- **VI:** **Lập kế hoạch Sprint, ước lượng khối lượng và làm sạch Backlog hiệu quả** - Điều hành nghi thức làm sạch backlog và lập kế hoạch sprint kỷ luật dựa trên năng lực thực tế của nhóm, tiêu chuẩn Definition of Ready, ước lượng tương đối và mục tiêu sprint tập trung.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **High-Signal Sprint Planning, Estimation, and Backlog Refinement** (**Lập kế hoạch Sprint, ước lượng khối lượng và làm sạch Backlog hiệu quả**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- A team consistently carries over 30%+ of committed sprint points or misses sprint goals.
- Sprint planning meetings drag past 2 hours because tickets lack acceptance criteria or design specs.
- Onboarding a team to capacity-based commitment accounting for PTO, on-call, and bug buffers.
- Cleaning up a bloated, stale backlog with hundreds of unprioritized or duplicate tickets.

**Sample Prompts (EN / VI):**
- *"Use `pmg-sprint-planning-capacity-hygiene` to execute High-Signal Sprint Planning, Estimation, and Backlog Refinement for my current project."*
- *"Áp dụng skill `pmg-sprint-planning-capacity-hygiene` (Lập kế hoạch Sprint, ước lượng khối lượng và làm sạch Backlog hiệu quả) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for High-Signal Sprint Planning, Estimation, and Backlog Refinement."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Commit to a cohesive Sprint Goal (an outcome), not a disconnected grab-bag of story points.
- Never bring an unrefined ticket into sprint planning: enforce a strict Definition of Ready.
- Plan against actual net capacity (subtracting PTO, holidays, meetings, and unplanned support/bug tax).
- Keep sprint planning fast (under 60 minutes) by doing estimation and clarification in mid-sprint refinement.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Team Roster & Availability** | Engineers' PTO, holidays, on-call rotation, and any non-sprint commitments for the upcoming sprint. |
| **Historical Velocity & Carryover** | Last 3 to 5 sprints' completed points/count and typical unplanned interrupt load. |
| **Top Prioritized Backlog Items** | Candidate stories and bugs ordered by priority for the next 1 to 2 sprints. |
| **Target Sprint Goal** | Proposed 1-sentence outcome the team wants to achieve by sprint end. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Team Roster & Availability": "<Engineers' PTO, holidays, on-call rotation, and >",
  "Historical Velocity & Carryover": "<Last 3 to 5 sprints' completed points/count and >",
  "Top Prioritized Backlog Items": "<Candidate stories and bugs ordered by priority f>",
  "Target Sprint Goal": "<Proposed 1-sentence outcome the team wants to ac>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Enforce Backlog Hygiene and Definition of Ready
  - Archive or close stale tickets untouched for > 90 days unless explicitly re-prioritized.
  - Verify top candidate tickets meet Definition of Ready: clear story, Given-When-Then criteria, designs attached, dependencies resolved.

### Step 2: Run Focused Mid-Sprint Refinement
  - Review upcoming N+1 sprint items 3 to 5 days before planning so engineers can flag technical unknowns early.
  - Estimate relatively (Fibonacci 1, 2, 3, 5, 8) and immediately split any item sized >= 8 points.

### Step 3: Calculate Net Sprint Capacity
  - Compute net available person-days after subtracting PTO, company holidays, and on-call/support allocation.
  - Reserve an explicit 15% to 20% buffer for urgent bugs and code-review/deployment overhead.

### Step 4: Set the Sprint Goal and Commit
  - Draft a 1-sentence Sprint Goal that explains why this sprint matters to users or the business.
  - Pull Ready tickets into the sprint until net capacity is reached, explicitly flagging stretch goals separately.

### Step 5: Track Flow and Mid-Sprint Scope Changes
  - Limit Work-In-Progress (WIP) per engineer so tickets finish rather than piling up in 'In Review'.
  - Enforce a trade-in rule: if urgent scope enters mid-sprint, an equal-sized item must move out.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Net Capacity Formula: `Net Capacity = Trailing 3-Sprint Avg Velocity * (Available Person-Days / Baseline Person-Days) * (1 - Interrupt Buffer)`.
- Story Size Ceiling: Any story estimated > 50% of a sprint's duration (e.g., >= 8 points in a 2-week sprint) must be split before commitment.
- Scope Swap Rule: Zero free scope additions mid-sprint; every urgent addition requires PM + Tech Lead sign-off and an explicit removal.
- Backlog Depth Rule: Maintain at most 2 sprints of fully refined ('Ready') tickets; keep deeper items coarse-grained.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Using story points to compare velocity across different teams or as individual developer performance metrics.
- [!] Planning to 100% theoretical capacity with zero buffer for bugs, PR reviews, or production incidents.
- [!] Writing vague tickets during planning live on a call while 8 engineers sit idle.
- [!] Letting carried-over stories silently roll over 3 sprints in a row without splitting or re-scoping.

### Verification Checklist
- [ ] Net capacity calculation sheet accounting for PTO, on-call, and bug buffer.
- [ ] Clear 1-sentence Sprint Goal aligned with product priorities.
- [ ] Committed sprint backlog where 100% of items pass Definition of Ready and size ceiling.
- [ ] Mid-sprint scope-change rule and WIP limits agreed by the team.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/pmg-sprint-planning-capacity-hygiene.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\pmg-sprint-planning-capacity-hygiene` (Windows) or `~/.gemini/config/plugins/pmg-sprint-planning-capacity-hygiene` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/pmg-sprint-planning-capacity-hygiene/` into `.agents/skills/pmg-sprint-planning-capacity-hygiene` or `.claude/skills/pmg-sprint-planning-capacity-hygiene`.

### Repository Layout / Cấu trúc tệp
```text
pmg-sprint-planning-capacity-hygiene/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/pmg-sprint-planning-capacity-hygiene/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
