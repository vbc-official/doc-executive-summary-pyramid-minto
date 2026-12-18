#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="403"
SKILL_SLUG="doc-executive-summary-pyramid-minto"
REPO_URL="https://github.com/vbc-official/doc-executive-summary-pyramid-minto.git"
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
  printf '  - %s: %s\n' "Decision or Core Message" "The exact recommendation, approval requested, or key takeaway the executive must act on."
  printf '  - %s: %s\n' "Audience & Stakes" "Who is reading (CEO, VP Engineering, Board) and what budget, timeline, or risk is at stake."
  printf '  - %s: %s\n' "Supporting Evidence" "Verified metrics, cost/benefit numbers, customer data, or technical findings."
  printf '  - %s: %s\n' "Target Length" "Page or word budget (typically 250-500 words or 1 page max)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] 1-page Minto Pyramid executive summary with SCQA intro, BLUF answer, 3-4 MECE pillars, and explicit decision ask."
  printf '%s\n' "2. [ ] All claims backed by concrete figures or verified sources."
  printf '%s\n' "3. [ ] Skim test passed: bolded headings alone convey the full argument."
  printf '%s\n' "4. [ ] Word count within 250-500 words (or requested target)."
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
