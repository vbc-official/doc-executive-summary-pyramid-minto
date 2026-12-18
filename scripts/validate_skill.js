#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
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
