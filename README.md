# Writing Executive Summaries Using the Minto Pyramid Principle (BLUF) (Viết Executive Summary theo nguyên lý Kim tự tháp Minto (BLUF))

> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-executive-summary-pyramid-minto` | **License:** MIT

- **EN:** Structures executive summaries and decision briefs using the Minto Pyramid Principle and BLUF (Bottom Line Up Front) so senior leaders grasp the recommendation and evidence in under 60 seconds.
- **VI:** **Viết Executive Summary theo nguyên lý Kim tự tháp Minto (BLUF)** - Cấu trúc bản tóm tắt điều hành và hồ sơ quyết định theo nguyên lý Minto Pyramid và BLUF giúp lãnh đạo nắm bắt khuyến nghị cùng bằng chứng trong dưới 60 giây.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Writing Executive Summaries Using the Minto Pyramid Principle (BLUF)** (**Viết Executive Summary theo nguyên lý Kim tự tháp Minto (BLUF)**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Condensing a 20-page technical analysis, audit, or research report into a 1-page executive summary.
- Preparing a board update, investment ask, or strategic recommendation for time-constrained executives.
- Rewriting bottom-heavy drafts where the main conclusion is buried on the final page.

**Sample Prompts (EN / VI):**
- *"Use `doc-executive-summary-pyramid-minto` to execute Writing Executive Summaries Using the Minto Pyramid Principle (BLUF) for my current project."*
- *"Áp dụng skill `doc-executive-summary-pyramid-minto` (Viết Executive Summary theo nguyên lý Kim tự tháp Minto (BLUF)) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Writing Executive Summaries Using the Minto Pyramid Principle (BLUF)."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Bottom Line Up Front (BLUF): state the governing recommendation or answer in the very first paragraph before explaining how you got there.
- SCQA framing: orient the reader quickly with Situation, Complication, Question, and Answer.
- MECE grouping: support the main conclusion with 3-4 Mutually Exclusive, Collectively Exhaustive pillars backed by quantified evidence.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Decision or Core Message** | The exact recommendation, approval requested, or key takeaway the executive must act on. |
| **Audience & Stakes** | Who is reading (CEO, VP Engineering, Board) and what budget, timeline, or risk is at stake. |
| **Supporting Evidence** | Verified metrics, cost/benefit numbers, customer data, or technical findings. |
| **Target Length** | Page or word budget (typically 250-500 words or 1 page max). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Decision or Core Message": "<The exact recommendation, approval requested, or>",
  "Audience & Stakes": "<Who is reading (CEO, VP Engineering, Board) and >",
  "Supporting Evidence": "<Verified metrics, cost/benefit numbers, customer>",
  "Target Length": "<Page or word budget (typically 250-500 words or >"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Draft the SCQA Opening Hook
  - Write 1-2 sentences for Situation (shared baseline fact) and 1-2 sentences for Complication (what changed or broke).
  - State the implicit or explicit Question and immediately deliver the Answer (the governing recommendation) in bold or a callout.

### Step 2: Build the MECE Supporting Pyramid
  - Group all supporting arguments into 3-4 distinct, non-overlapping pillars (e.g., Revenue Impact, Engineering Cost, Risk Mitigation).
  - Ensure every pillar directly answers 'Why?' or 'How?' for the governing Answer, with zero orphan facts.

### Step 3: Anchor Each Pillar with Quantified Proof
  - Attach specific numbers, timeframes, and named sources to every claim (replace 'significant savings' with '$140K/year').
  - Summarize trade-offs and rejected alternatives briefly so leaders see rigorous evaluation.

### Step 4: Define Clear Next Steps and Decision Ask
  - State the exact decision, budget sign-off, or owner assignment needed by a specific date.
  - List the immediate next 2-3 milestones if approved.

### Step 5: Apply the 30-Second Skim Test
  - Read only the opening Answer and the bolded topic sentences of each pillar; verify the full logic holds without reading body text.
  - Cut background history, methodology minutiae, and hedging phrases that dilute executive clarity.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Pyramid Ratio: 1 Governing Answer -> 3-4 MECE Key Lines -> 2-3 Data Points per Key Line.
- BLUF Check: The core recommendation must appear within the first 75 words.
- Action-Oriented Headings: Use full-claim subheadings ('Migrating saves $180K/year') instead of vague labels ('Background', 'Analysis').

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Writing a chronological mystery novel ('First we looked at A, then B, and finally concluded C').
- [!] Overlapping pillars that repeat the same metric under two different headings (violating MECE).
- [!] Omitting the explicit decision ask, leaving executives unsure what action is requested.

### Verification Checklist
- [ ] 1-page Minto Pyramid executive summary with SCQA intro, BLUF answer, 3-4 MECE pillars, and explicit decision ask.
- [ ] All claims backed by concrete figures or verified sources.
- [ ] Skim test passed: bolded headings alone convey the full argument.
- [ ] Word count within 250-500 words (or requested target).

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/doc-executive-summary-pyramid-minto.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\doc-executive-summary-pyramid-minto` (Windows) or `~/.gemini/config/plugins/doc-executive-summary-pyramid-minto` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/doc-executive-summary-pyramid-minto/` into `.agents/skills/doc-executive-summary-pyramid-minto` or `.claude/skills/doc-executive-summary-pyramid-minto`.

### Repository Layout / Cấu trúc tệp
```text
doc-executive-summary-pyramid-minto/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/doc-executive-summary-pyramid-minto/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
