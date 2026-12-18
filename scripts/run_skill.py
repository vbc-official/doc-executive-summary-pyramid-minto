#!/usr/bin/env python3
"""Python runner and input validator for doc-executive-summary-pyramid-minto."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
