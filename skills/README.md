# Claude Skill: `tio-assessment`

The automated assessment for the escalation pathway, packaged as a
[Claude Skill](https://claude.com/skills) — a folder of instructions and reference
material Claude loads when the task matches. Two modes:

- **Mode A — pre-escalation readiness check** (before the consumer is offered
  escalation): scheme fit, jurisdiction pre-check, consumer-file completeness
  (missing items become Ajust-agent actions), urgency/vulnerability screen.
- **Mode B — escalation assessment pack** (at escalation): jurisdiction trace
  for TIO verification, classification, evidence weights, likely outcome with
  confidence score + breakdown, remedy against caps, cited basis, questions for
  the member (for the TIO to put), recommended intake path.

Scope boundary: the skill covers the *moment of escalation* only — it never
drafts TIO notices or decisions, and jurisdiction/gap-handling is split by
responsibility (Ajust closes consumer-side gaps pre-escalation; only the TIO
puts questions to the member).

```
skills/tio-assessment/
├── SKILL.md                        # the skill: workflow + hard rules
├── references/
│   ├── tio-jurisdiction.md         # distilled TIO Terms of Reference
│   ├── tio-decision-guidance.md    # distilled Complaint Handling Procedures 2025 + evidence policy
│   ├── tio-billing-guidance.md     # distilled TIO billing guidance
│   └── output-template.md          # the assessment pack format
└── examples/
    ├── sample-case.md              # the demo case file (fictional)
    ├── sample-readiness.md         # expected Mode A output for the demo case
    └── sample-assessment.md        # expected Mode B output for the demo case
```

## Run it in claude.ai (no API key needed)

**Option A — Skills (recommended).** In claude.ai go to *Settings → Capabilities →
Skills* and upload the `tio-assessment` folder (zip it first if asked). Then start
a chat, attach or paste `examples/sample-case.md`, and say:
*"Assess this escalated complaint for the TIO."* Claude loads the skill and
produces the assessment pack.

**Option B — Project.** Create a claude.ai Project, add all files under
`tio-assessment/` as project knowledge, and instruct: *"Follow SKILL.md to assess
the case file I give you."*

**Option C — Claude Code.** From the repo root:
`claude "Follow skills/tio-assessment/SKILL.md and assess skills/tio-assessment/examples/sample-case.md"`.

The output should match `examples/sample-assessment.md` in structure and
substance (exact wording will vary run to run; the confidence score should stay
in the High band for this case).

## How this would run in production

In the real pathway the skill runs server-side via the Claude API at the moment
the consumer consents to escalation (prototype step 3): the case file is exported,
the assessment pack is generated and attached, and both are transmitted to the
ombudsman's intake — so the TIO receives a triaged, classified, evidence-weighed
case instead of a blank web-form lodgement.

## Caveats

- The `references/` files are **distilled from public TIO material in July 2026**,
  and the billing reference could not be checked against the TIO's June 2025
  billing PDF from the build environment (download blocked). Verify against the
  source documents before demoing to a TIO audience — file paths are cited inside
  each reference.
- The sample case is entirely fictional (consumer, provider "TelWave Broadband",
  all references and amounts).
