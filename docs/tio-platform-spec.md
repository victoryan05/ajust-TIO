# TIO Platform — Plan & Specification (v1)

Specification for the ombudsman-side (Ajust-for-ombudsmen) screens of the Ajust → TIO
escalation POC, based on Victor's five concept screens, refined against Tom's
brief and the TIO's published processes.

---

## 1 · Scope decision: full case-management platform, or just Ajust cases?

**Decision: neither extreme — build the slice of the TIO's platform that the
escalation pathway touches, rendered inside a shell that *implies* the full
platform.**

Reasoning from Tom's brief:

- Tom asked to show "the flow from Ajust's platform → sending the information →
  **into the ombudsman's platform**". The TIO side is in scope — but its job is
  to show *what the TIO receives and why that helps them*, not to redesign the
  TIO's operations.
- The pitch to a TIO audience is **a channel + an assessment**, not "we rebuilt
  your case management system". A full platform rebuild would (a) dilute the
  message, (b) multiply the creative-liberty risk in front of people who use the
  real system daily, and (c) be presumptuous — the seeds Tom wants to plant are
  about integration, not replacement.
- A POC also needs an honest engineering boundary: demo depth only where the
  pathway touches.

**In scope (live in the demo):**
1. Channel dashboard — the value story (leadership/conference audience)
2. Escalations inbox — intake triage (assessment-officer audience)
3. Case assessment view — the deep review of one case (the core screen)
4. Case pipeline — Ajust cases moving through the TIO's *existing* stages
5. Pathway overview — the one-page conference explainer

**Out of scope (present in nav, inert):** Members, Reports, Settings, Search,
notifications. They exist so the shell reads as a real platform; clicking them
does nothing (or shows a subtle "not part of this concept" toast). No consumer
CRM, no correspondence composer, no document viewer beyond stubs.

**Framing rules (non-negotiable, they protect the pitch):**
- The shell is labelled **"concept"** in the chrome (as the current prototype
  does) — it makes no claim about the TIO's actual systems.
- The AI assessment is **decision support**: every screen that shows it also
  shows the officer decision point ("Agree & issue referral / Adjust / Register
  as enquiry") and the disclaimer. The demo's story is *"assessment assists —
  the TIO decides"* (already right on the pathway screen; keep it everywhere).
- Nothing in the UI implies Ajust sees inside the TIO platform. Data flows one
  way (plus status flow-back as a labelled future feature).

## 2 · Mixing decision: ordinary TIO intake alongside Ajust cases?

**Decision: mix only where the contrast IS the message; keep the working
surfaces channel-pure.**

| Screen | Ordinary intake shown? | Why |
|---|---|---|
| Channel dashboard | **Yes — as a comparison series** ("Ajust-linked vs standard intake" resolution chart, avg time-to-triage vs manual) | The backlog/fast-track contrast is Tom's core argument; a chart makes it in one glance without inventing fake TIO cases in detail |
| Escalations inbox | **No — Ajust-channel only** | This is literally the channel console — the wedge product Ajust could actually ship. Filling it with invented "ordinary" TIO complaints reads as rebuilding their intake, and TIO staff would spot wrong details immediately |
| Case assessment | No (single Ajust case) | — |
| Case pipeline | **Yes — sparse, dimmed manual cards (2–3)** | The board depicts the TIO's *whole* process by stage; a couple of `TIO-xxxx · Manual` cards beside `AJ-xxxx` cards shows channel cases flowing through the same stages, faster — realistic (officers work one pipeline) without overreaching |
| Pathway overview | No | — |

Rule of thumb baked into the design: **purple things came from Ajust; everything
else is the TIO's world.** (See §3.)

---

## 3 · Design system

Keep Victor's visual language — it is the right quality bar. Codify it:

**Tokens** (single shared `styles.css`, CSS variables):
- Ink `#161629` · ink-2 `#3A3A52` · muted `#7E7E9A` · muted-2 `#A6A6BE`
- Border `#ECECF4` · bg `#F7F7FB` · card `#FFFFFF` · shadow-sm/shadow as in mocks
- **Ajust accent (reserved):** purple `#6C4CF1` / purple-d `#5A3AE0` / purple-l
  `#EFEBFF` / purple-ll `#F7F5FF` — used ONLY for Ajust-sourced objects: the
  `A` chip, assessment blocks, AJ-refs, basis bars, confidence fills,
  Ajust-linked chart series
- **TIO accent:** teal `#0FA79A` / navy-ink for the sidebar brand — used for
  platform chrome, stage colors, TIO actions. *(Recommendation, low effort: the
  mocks currently use purple for platform chrome too; swapping chrome accents to
  teal makes "what Ajust brought" instantly legible and avoids the impression
  that Ajust owns the TIO's platform. Layouts unchanged.)*
- Status: green `#12B76A`/`#0B7B49` · amber `#F59E0B` · red `#F04438`/`#C0362C`
  · blue `#3E7BFA` — always with a text label, never color alone
- Type: Inter, weights 400–800 — **self-hosted or system-stack fallback
  (`Inter, -apple-system, "Segoe UI", …`); no Google Fonts CDN** (conference
  rooms have no reliable network; the current mocks would fall back silently
  anyway)
- Radii 10–16px · icons: inline stroke SVGs as in mocks (no icon font)

**Shell (all TIO screens):** left sidebar — brand ("•) Ajust /
TELECOMMUNICATIONS INDUSTRY OMBUDSMAN · concept"), nav (Dashboard, Escalations
Inbox `12`, Cases, Assessments, Members, Reports; System → Settings), the
**"Ajust API · Connected"** integration card (nice storytelling detail — keep),
user bar (assessment-lead persona). Top bar — page title, search (inert),
notifications (inert), page-level actions.

## 4 · Personas & the job each screen does

- **Priya Anand — Assessment Lead** (primary demo persona): triages incoming
  escalations, reviews AI assessments, issues referrals. Screens 2–3.
- **Case managers**: work cases through stages. Screen 4.
- **TIO leadership / conference audience**: cares about backlog, time-to-triage,
  SLA performance. Screens 1 and 5.

## 5 · Screen-by-screen specification

### T1 · Channel dashboard — "how the Ajust escalation channel is performing"
*Base: Victor's screen1. Reframe from org-wide dashboard → channel dashboard.*

- **KPI row (4):** Escalations from Ajust (148, ▲ vs last month) · Avg time to
  triage (4.2 hrs, ▼ from 3.1 days manual — the hero stat, highlighted card) ·
  Fast-tracked & resolved within referral SLA (61%) · Assessment agreement rate
  (92% — officer accepted the AI view; this is the *trust* stat)
- **Backlog & resolution chart:** two series — Ajust-linked (purple, falling)
  vs standard intake (grey dashed, flat). One axis, direct labels, legend.
- **Triage outcome mix donut:** in-jurisdiction referral / fast-tracked to case
  mgmt / registered as enquiry — shows the channel *also* filters out-of-scope
  matters (a real benefit to the TIO, worth saying out loud in the demo).
- **"Incoming now" feed** (2 rows) + **"Recently escalated" table** (5 rows:
  reference, consumer, member, category, AI confidence chip, recommended path,
  SLA). One row shows `Out of scope → Register as enquiry` — the channel being
  honest about jurisdiction is a credibility feature.

### T2 · Escalations inbox — channel intake triage
*Base: Victor's screen2. Strongest screen; keep structure.*

- **Tabs:** All incoming · Urgent · Fast-track · Needs review · Enquiry (counts).
- **List rows:** avatar, title, consumer · member · AJ-ref, chips (category ·
  AI confidence · recommended path), right rail (received time, SLA chip).
  Row variety is deliberate process literacy — keep Victor's five case types:
  billing/credit (hero), **urgent financial-hardship with vulnerability flag →
  "Bypass → Case mgmt"** (shows the assessment respects TIO prioritisation),
  service fault, privacy, **out-of-jurisdiction pricing complaint → enquiry**,
  occupier-stream damage case (shows stream awareness).
- **Preview pane (selected row):** header (consumer, member, ref, "via Ajust"
  chip, stream/jurisdiction/referral chips) → assessment block (confidence ring,
  likely outcome) → "why the agent recommends this" facts (3 bullets) → KV rows
  (jurisdiction triage passed n/n, prior member contact, evidence count,
  recommended SLA) → actions: **Open full assessment** (→ T3) · **Accept &
  fast-track**.
- **Hero case = Mia Chen v TelWave** (see §7) — the preview pane shows *her*
  case so the demo thread is continuous from the consumer side.

### T3 · Case assessment view — the core screen
*Base: Victor's screen3, with content-accuracy corrections (§8).*

- **Case header:** title, consumer · member · AJ-ref · "received via Ajust N min
  ago", chips (Ajust escalation · Consumer stream · In jurisdiction · Standard
  referral · 10d), header actions (Register as enquiry / Accept & fast-track).
- **Main column:**
  1. **Assessment hero** (purple-tinted card): confidence ring (88% · High),
     "MOST LIKELY OUTCOME" statement, "Assessed against: fair & reasonable
     standard" pill; stat strip — est. remedy value · predicted path · est. time
     saved · guidance matches.
  2. **Basis for the proposed decision** — cards: source name, quoted
     principle, relevance-weight bar. Sources come from the skill's reference
     corpus only (§8).
  3. **Jurisdiction & triage trace** — stepper: exclusion triage n/n cleared →
     category/stream mapping → urgency & vulnerability screen (amber when
     flagged) → referral tier selected + SLA. This mirrors the skill's §2
     jurisdiction output and the TIO's published intake logic.
  4. **Remedy calculation & caps** — financial / non-financial loss cards with
     cap bars against the $100,000 binding-decision limit; green "within caps"
     strip.
- **Right rail:** **Assessor decision panel** (dark card, top: Agree & issue
  referral · Adjust assessment · Register as enquiry) → confidence breakdown
  (jurisdiction fit / guidance match / evidence completeness — see §8 on
  precedent) → parties → evidence bundle (doc stubs) → referral SLA card.
- **Approve behaviour (demo):** "Agree & issue referral" flips the panel to a
  confirmation ("Referral issued to [member] · response due [date] · consumer
  notified via Ajust") with **"See what the consumer sees →"** → consumer
  confirmation screen. This preserves the closed loop from the current repo demo.
- **Disclaimer strip** at the bottom of the main column (decision support, not
  a decision of the Ombudsman).

### T4 · Case pipeline — the TIO's stages, accelerated
*Base: Victor's screen4. Optional-depth screen in the demo flow.*

- **Columns = the TIO's 2025 complaint stages.** Pin to the authoritative names
  from the Complaint Handling Procedures 2025: **Referral → Case Management
  (Issues Notice) → Dispute Resolution → Preliminary View → Decision →
  Resolved.** (The mock's "Conciliation/Assessment" columns should be renamed;
  verify the final labels against the CHP PDF Victor holds — §10.)
- **Cards:** ref, title, member, assignee avatar, confidence/status mini-chip,
  `A · Ajust` badge, SLA line (red when at risk). 2–3 dimmed `TIO-xxxx` manual
  cards total (§2). Stat row above: active cases · from Ajust · SLA at risk.
- Resolved column shows the payoff: Ajust-linked cases closing in 4–6 days vs a
  22-day manual example.

### T5 · Pathway overview — the conference one-pager
*Base: Victor's screen5. Keep as-is structurally.*

- Two lanes (Ajust platform steps 1–4 · Ajust-for-ombudsmen steps 5–6), the **secure
  API bridge with the payload manifest** (complaint record ✓ · evidence 6 ·
  auto-assessment 88% · basis & citations · consumer consent ✓), "arrives
  pre-assessed" chip cluster, and the three value cards — *Hours not weeks ·
  Lower backlog · Independence kept ("assessment assists — TIO decides")*.
- Use as the **finale** of the click-through (or Tom's standalone slide). Add a
  "↺ Restart walkthrough" button.

## 6 · Demo flow (button-driven, end-to-end)

Existing Ajust consumer screens stay. Replace the current two TIO screens
(simple queue + workspace) with T1–T5:

1. Ajust case view → "See my options →"
2. Escalation offer → "Yes — escalate my case" (packaging/assessing/sending
   spinner)
3. Transmission screen → "Enter the TIO platform →"
4. **T2 Escalations inbox** (lands here — the officer's reality) → preview pane
   → "Open full assessment →"
5. **T3 Case assessment** → "Agree & issue referral" → confirmation → "See what
   the consumer sees →"
6. Ajust confirmation screen → "How it all fits together →"
7. **T5 Pathway overview** → restart.

**T1 dashboard and T4 pipeline are side rooms**, reached from the (live) sidebar
on any TIO screen — shown when the audience is leadership/ops rather than in the
main click path. Keeps the core story to ~90 seconds while the depth exists on
demand. Arrow keys remain the hidden presenter fallback across the main path.

## 7 · Data specification

**One hero case everywhere: Mia Chen v TelWave Broadband** (billing — charges
after a confirmed cancellation; AJ-2026-04187; $237; 88% High). It already
threads the consumer screens, the payload, and the `tio-assessment` skill's
sample case/output — the inbox preview and T3 must show *this* case, not a
second hero. Victor's "Michael Okafor / Skyline Broadband disconnection" case
becomes inbox row #2-style supporting data.

**Supporting inbox/pipeline cases** (fictional members only — never real telcos
like Telstra/Optus/Vodafone in TIO-side data, to avoid implying real complaint
volumes against real brands on a conference screen; the mocks' "Skyline
Broadband / TelNet Mobile / OneConnect / AirWave NBN / Vello Telco" set is
perfect):

| Ref | Case | Purpose in demo |
|---|---|---|
| AJ-2026-04187 | Mia Chen · TelWave · billing after cancellation · 88% | Hero |
| AJ-2026-04186 | Financial hardship · urgent · vulnerability flag · 74% → bypass to case mgmt | Shows prioritisation & that confidence can be Medium |
| AJ-2026-04185 | 14-day service fault · 91% → first-contact referral | Referral-tier variety |
| AJ-2026-04184 | Privacy disclosure · 69% → standard referral | Medium confidence |
| AJ-2026-04183 | Plan-pricing complaint · out of jurisdiction → enquiry | Channel filters honestly |
| AJ-2026-04182 | Occupier stream · driveway damage · 83% | Stream awareness |

**Assessment data shape** (mirrors the skill's output template — the UI is a
rendering of the pack, which is the story): case snapshot · jurisdiction trace
(criterion, finding, pass/flag) · classification (stream + category) · evidence
register (id, title, source, weight) · likely outcome + confidence (≤95) +
"why not higher" · remedy items vs caps · basis items (source, quote, weight,
citation) · information gaps · recommended path + SLA · consent record.

## 8 · Content-accuracy rules (protect credibility with a TIO audience)

1. **Citations only from the skill's reference corpus** (`skills/tio-assessment/
   references/`) or the case file. No invented clause numbers: cite "TCP Code —
   credit management obligations", not "C628:2019 cl 8.1" (there is a 2025 TCP
   Code; a wrong clause in front of TIO staff costs more than the specificity
   earns).
2. **No invented time limits.** The mock's "✓ Within 6 years" becomes
   "✓ Within time limits (Terms of Reference)" unless the exact limit is
   verified from the ToR Victor holds.
3. **Precedent framing.** The TIO decides each case on its merits and is not
   bound by precedent. Replace "312 comparable cases · 84% resulted in…" with
   guidance-first framing: "Consistent with published TIO decisions and the
   Billing Guidance approach" (optionally "12 published decisions matched").
   Rename the confidence-breakdown row "Precedent strength" → "Published
   decision consistency".
4. **Confidence cap 95%**, with the "provider has not yet put its full case"
   note wherever the score headlines.
5. **Disclaimer** on every surface where the assessment appears (inbox preview
   footer, T3, pipeline card tooltip is exempt).
6. **"Temporary Ruling" / "Stop-Handling" mentions**: keep only if verified
   against the ToR/CHP documents; otherwise use plain language ("recommend
   urgent handling", "no monetary-limit trigger").
7. Fictional consumers, fictional members, "concept" label in the chrome.

## 9 · Build notes

- Vanilla HTML/CSS/JS, zero install, fully offline (self-hosted/system fonts,
  inline SVG icons). One shared `prototype/styles.css` design system; per-screen
  markup in `prototype/index.html` sections (same SPA pattern as now) — the five
  uploaded mocks reference an external `styles.css` that wasn't uploaded, so the
  shared sheet is rebuilt from the inline patterns + tokens in §3.
- Keep: existing Ajust consumer screens, transmission screen, spinner sequence,
  pathway dots (hidden on TIO screens), arrow-key fallback, restart loop.
- Sidebar nav is live for Dashboard / Inbox / Cases (pipeline); other items
  inert. State: selected inbox row drives the preview pane (static is fine —
  only the hero row needs to be selectable).
- Playwright click-through of the full journey incl. the two side rooms; zero
  console errors; screenshots per screen; commit/push per milestone.

## 10 · Verification & open questions

**Verify against documents Victor holds (before the Tom walkthrough):**
- [ ] Stage names for T4 columns vs Complaint Handling Procedures 2025
- [ ] Referral-tier names & SLA day-counts (standard/first-contact; 10d/14d/2d)
- [ ] Time-limit wording (ToR) · "Temporary Ruling"/"Stop-Handling" terminology
- [ ] Monetary caps: $100k binding limit (confirmed); non-financial-loss cap
  figure ($1,500 in mock — verify) or drop the number

**Open questions:**
1. Confirm demo flow lands on Inbox (T2) after transmission, with Dashboard (T1)
   as a side room — or should leadership see T1 first in the main path?
2. Keep purple platform chrome as in the mocks, or apply the teal-chrome /
   purple-equals-Ajust rule (§3)? (Recommended; ~30 min of CSS.)
3. Retire the current simple TIO queue + workspace screens entirely, or keep the
   workspace's evidence-left/assessment-right layout as part of T3's main
   column? (Spec assumes T3 replaces it, with the evidence bundle in the rail.)
