# Ajust → Ombudsman Escalation Pathway — Proof of Concept

A clickable proof of concept of a **formal escalation pathway from Ajust's platform
to an ombudsman scheme**, focused on the TIO (Telecommunications Industry
Ombudsman). It demonstrates the full pathway end to end:

1. Ajust's agent attempts resolution with the provider
2. The case remains unresolved (deadlock)
3. The agent offers escalation to the TIO
4. The consumer consents
5. The case is escalated **directly** — a structured case file over a custom
   channel, instead of the public complaint form
6. The escalation carries an **automated assessment** that lets the TIO
   fast-track case management

Everything runs on a single fictional demo case: *Mia Chen vs TelWave Broadband*,
a billing dispute over charges taken after a confirmed cancellation. All names,
businesses and references are invented.

## Run the prototype

No install, no build, no network needed (fonts fall back to the system stack
when offline):

- **Open `prototype/index.html` in any browser** and drive the whole story by
  clicking the buttons in the UI — it plays like a real product:
  1. Ajust chat (`index.html`) → **"See my options →"**
  2. Escalation offer with the agent's readiness check (`escalate.html`) →
     **"Yes — escalate my case"** (packaging → assessing → sending spinner)
  3. Transmission view (`transmission.html`) → **"Enter the TIO platform →"**
  4. **Ajust for ombudsmen · Escalations Inbox** (`tio-inbox.html`) — Mia's case
     selected with the assessment preview → **"Open full assessment"**
  5. **Case Assessment** (`tio-case.html`) — confidence ring, a **cited
     chronology of the dispute** (click any citation to open the evidence
     document with the supporting passage highlighted, NotebookLM-style; the
     right-rail evidence bundle opens the same viewer), cited basis, jurisdiction
     & triage trace, remedy vs caps, member questions → **"Agree & issue
     referral"** → **"See what the consumer sees →"**
  6. Consumer confirmation (`confirmation.html`) — **"Track my case"** opens a
     live status timeline (`track.html`) and **"View what was shared"** jumps to
     the consent record + shared-items list — then **"How it all fits
     together →"** → the pathway one-pager (`pathway.html`) → restart.
- **Side rooms** via the Ajust console sidebar (for a leadership/ops audience):
  **Dashboard** (`tio-dashboard.html`) — channel KPIs and the Ajust-linked vs
  standard-intake backlog comparison; **Cases** (`tio-pipeline.html`) — the
  TIO's Complaint Handling Procedures stages as a board, with Ajust-flagged
  cases moving through them beside a few dimmed manual cards.
- Arrow keys still page back/forward as a quiet presenter fallback.

Design & scope decisions (full detail in
[`docs/tio-platform-spec.md`](docs/tio-platform-spec.md)): the consumer side is
modelled on Ajust's current agent UI; the TIO side is Ajust's escalation
console *for* the ombudsman — a deliberately scoped slice (inbox → assessment →
referral, plus a channel dashboard and pipeline), not a full case-management
rebuild. The escalations inbox is channel-pure; ordinary intake appears only
where the contrast is the message.

## The automated assessment (Claude Skill)

Everything the TIO screens display is a rendering of the output of a real,
runnable **Claude Skill**: [`skills/tio-assessment/`](skills/tio-assessment/SKILL.md),
with two modes matching the pathway's architecture:

- **Mode A — pre-escalation readiness check** (powers the readiness card on the
  escalation-offer screen): jurisdiction pre-checked on the Ajust side *before*
  consent is sought, consumer-side gaps closed by the agent, urgency and
  vulnerability flagged.
- **Mode B — escalation assessment pack** (powers the inbox preview and the
  Case Assessment screen): jurisdiction trace framed for TIO verification,
  classification, evidence weights, likely outcome with confidence score and
  breakdown, remedy against caps, relevance-weighted cited basis, questions for
  the member (which only the TIO can put), and a recommended intake path.

Its reference material is distilled from the TIO's Terms of Reference,
Complaint Handling Procedures (2025) and billing guidance. Scope boundary: the
skill covers the moment of escalation only — it never drafts TIO notices or
decisions.

See [`skills/README.md`](skills/README.md) for how to run it in claude.ai in
about a minute — the demo case and its expected output are included.

## What the production version looks like

This POC takes deliberate shortcuts (static screens, pre-generated assessment,
mocked transmission). The real pathway would add:

- **Escalation channel:** an authenticated API agreed with each scheme
  (`POST /v1/escalations` in the screen-3 mock) with a shared case-file schema —
  the TIO's intake creates a case directly, no re-keying. A signed PDF pack via a
  dedicated inbox works as a v1 before any API exists.
- **Assessment service:** the `tio-assessment` skill running server-side via the
  Claude API at the moment of consent, with the scheme's own published guidance as
  its reference corpus — versioned, logged, and reviewable by the scheme.
- **Consent & privacy:** explicit scoped consent (captured in the payload),
  minimum-necessary data sharing, and an audit trail both sides can see.
- **Status flow-back:** the scheme pushes case-stage updates through the same
  channel, so the Ajust agent keeps the consumer informed automatically
  (screen 5's "I'll track every step").
- **Per-scheme templates:** the skill's reference folder is the only
  scheme-specific part — swap in AFCA or EWON guidance to open the same pathway to
  other ombudsman schemes.

## Repo map

```
prototype/            clickable demo (index.html + styles.css + app.js)
skills/
  README.md           how to run the skill in claude.ai
  tio-assessment/     the Claude Skill: SKILL.md, TIO references, demo case + expected output
```

## Caveats

- TIO reference files were distilled from public tio.com.au material in July 2026;
  the June 2025 billing PDF could not be fetched from the build environment —
  verify the distillations against the source documents before presenting to a
  TIO audience.
- The TIO case-management UI is invented for the demo (labelled "concept" on
  screen) — it makes no claim about the TIO's actual systems.
