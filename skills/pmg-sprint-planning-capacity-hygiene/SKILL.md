---
name: pmg-sprint-planning-capacity-hygiene
description: >-
  Use when: A team consistently carries over 30%+ of committed sprint points or misses sprint goals. Runs disciplined backlog refinement and sprint planning ceremonies using real team capacity, Definition of Ready gates, relative sizing, and focused sprint goals to improve predictability and flow. Produces: Net capacity calculation sheet accounting for PTO, on-call, and bug buffer. | Kích hoạt khi cần: Lập kế hoạch Sprint, ước lượng khối lượng và làm sạch Backlog hiệu quả - Điều hành nghi thức làm sạch backlog và lập kế hoạch sprint kỷ luật dựa trên năng lực thực tế của nhóm, tiêu chuẩn Definition of Ready, ước lượng tương đối và mục tiêu sprint tập trung..
---

# High-Signal Sprint Planning, Estimation, and Backlog Refinement (Lập kế hoạch Sprint, ước lượng khối lượng và làm sạch Backlog hiệu quả)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Product Management & Agile | **Repository:** `vbc-official/pmg-sprint-planning-capacity-hygiene`
> **VI Summary:** Điều hành nghi thức làm sạch backlog và lập kế hoạch sprint kỷ luật dựa trên năng lực thực tế của nhóm, tiêu chuẩn Definition of Ready, ước lượng tương đối và mục tiêu sprint tập trung.

## 1. When to Use / Khi nào kích hoạt
- A team consistently carries over 30%+ of committed sprint points or misses sprint goals.
- Sprint planning meetings drag past 2 hours because tickets lack acceptance criteria or design specs.
- Onboarding a team to capacity-based commitment accounting for PTO, on-call, and bug buffers.
- Cleaning up a bloated, stale backlog with hundreds of unprioritized or duplicate tickets.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Commit to a cohesive Sprint Goal (an outcome), not a disconnected grab-bag of story points.
- Never bring an unrefined ticket into sprint planning: enforce a strict Definition of Ready.
- Plan against actual net capacity (subtracting PTO, holidays, meetings, and unplanned support/bug tax).
- Keep sprint planning fast (under 60 minutes) by doing estimation and clarification in mid-sprint refinement.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Team Roster & Availability** | Engineers' PTO, holidays, on-call rotation, and any non-sprint commitments for the upcoming sprint. |
| **Historical Velocity & Carryover** | Last 3 to 5 sprints' completed points/count and typical unplanned interrupt load. |
| **Top Prioritized Backlog Items** | Candidate stories and bugs ordered by priority for the next 1 to 2 sprints. |
| **Target Sprint Goal** | Proposed 1-sentence outcome the team wants to achieve by sprint end. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Net Capacity Formula: `Net Capacity = Trailing 3-Sprint Avg Velocity * (Available Person-Days / Baseline Person-Days) * (1 - Interrupt Buffer)`.
- Story Size Ceiling: Any story estimated > 50% of a sprint's duration (e.g., >= 8 points in a 2-week sprint) must be split before commitment.
- Scope Swap Rule: Zero free scope additions mid-sprint; every urgent addition requires PM + Tech Lead sign-off and an explicit removal.
- Backlog Depth Rule: Maintain at most 2 sprints of fully refined ('Ready') tickets; keep deeper items coarse-grained.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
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
