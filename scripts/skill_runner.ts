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
  "id": "403",
  "slug": "doc-executive-summary-pyramid-minto",
  "title": "Writing Executive Summaries Using the Minto Pyramid Principle (BLUF)",
  "description": "Structures executive summaries and decision briefs using the Minto Pyramid Principle and BLUF (Bottom Line Up Front) so senior leaders grasp the recommendation and evidence in under 60 seconds.",
  "category": "Technical & Business Writing",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Decision or Core Message",
      "detail": "The exact recommendation, approval requested, or key takeaway the executive must act on."
    },
    {
      "field": "Audience & Stakes",
      "detail": "Who is reading (CEO, VP Engineering, Board) and what budget, timeline, or risk is at stake."
    },
    {
      "field": "Supporting Evidence",
      "detail": "Verified metrics, cost/benefit numbers, customer data, or technical findings."
    },
    {
      "field": "Target Length",
      "detail": "Page or word budget (typically 250-500 words or 1 page max)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Draft the SCQA Opening Hook",
      "actions": [
        "Write 1-2 sentences for Situation (shared baseline fact) and 1-2 sentences for Complication (what changed or broke).",
        "State the implicit or explicit Question and immediately deliver the Answer (the governing recommendation) in bold or a callout."
      ]
    },
    {
      "stepTitle": "Build the MECE Supporting Pyramid",
      "actions": [
        "Group all supporting arguments into 3-4 distinct, non-overlapping pillars (e.g., Revenue Impact, Engineering Cost, Risk Mitigation).",
        "Ensure every pillar directly answers 'Why?' or 'How?' for the governing Answer, with zero orphan facts."
      ]
    },
    {
      "stepTitle": "Anchor Each Pillar with Quantified Proof",
      "actions": [
        "Attach specific numbers, timeframes, and named sources to every claim (replace 'significant savings' with '$140K/year').",
        "Summarize trade-offs and rejected alternatives briefly so leaders see rigorous evaluation."
      ]
    },
    {
      "stepTitle": "Define Clear Next Steps and Decision Ask",
      "actions": [
        "State the exact decision, budget sign-off, or owner assignment needed by a specific date.",
        "List the immediate next 2-3 milestones if approved."
      ]
    },
    {
      "stepTitle": "Apply the 30-Second Skim Test",
      "actions": [
        "Read only the opening Answer and the bolded topic sentences of each pillar; verify the full logic holds without reading body text.",
        "Cut background history, methodology minutiae, and hedging phrases that dilute executive clarity."
      ]
    }
  ],
  "rules": [
    "Pyramid Ratio: 1 Governing Answer -> 3-4 MECE Key Lines -> 2-3 Data Points per Key Line.",
    "BLUF Check: The core recommendation must appear within the first 75 words.",
    "Action-Oriented Headings: Use full-claim subheadings ('Migrating saves $180K/year') instead of vague labels ('Background', 'Analysis')."
  ],
  "pitfalls": [
    "Writing a chronological mystery novel ('First we looked at A, then B, and finally concluded C').",
    "Overlapping pillars that repeat the same metric under two different headings (violating MECE).",
    "Omitting the explicit decision ask, leaving executives unsure what action is requested."
  ],
  "checklist": [
    "1-page Minto Pyramid executive summary with SCQA intro, BLUF answer, 3-4 MECE pillars, and explicit decision ask.",
    "All claims backed by concrete figures or verified sources.",
    "Skim test passed: bolded headings alone convey the full argument.",
    "Word count within 250-500 words (or requested target)."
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
