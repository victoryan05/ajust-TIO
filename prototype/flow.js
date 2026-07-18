/* Shared behaviours for the multi-page escalation demo.
   Navigation is via real links/buttons in each page; arrow keys remain a
   hidden presenter fallback driven by <body data-prev data-next>. */

/* consent button: spinner sequence, then navigate */
const consentBtn = document.getElementById('consent-btn');
if (consentBtn) {
  consentBtn.addEventListener('click', () => {
    const label = consentBtn.querySelector('.btn-label');
    const spin = consentBtn.querySelector('.btn-spin');
    const step = consentBtn.querySelector('.btn-step');
    label.hidden = true; spin.hidden = false; consentBtn.disabled = true;
    const steps = ['Packaging case file…', 'Generating assessment…', 'Sending to TIO…'];
    let i = 0;
    step.textContent = steps[0];
    const iv = setInterval(() => {
      i += 1;
      if (i < steps.length) step.textContent = steps[i];
      else { clearInterval(iv); location.href = consentBtn.dataset.href; }
    }, 700);
  });
}

/* transmission page: reveal stages, then the continue button */
const stages = [...document.querySelectorAll('.sys-stage')];
if (stages.length) {
  const cont = document.getElementById('sys-continue');
  stages.forEach((s, i) => setTimeout(() => s.classList.add('on'), 300 + i * 520));
  if (cont) setTimeout(() => cont.classList.add('show'), 300 + stages.length * 520 + 250);
}

/* assessor decision: approve flips the action panel to a confirmation */
const approvePanel = document.getElementById('actionpanel');
function doApprove() {
  if (!approvePanel) return;
  approvePanel.innerHTML = `
    <div class="t" style="display:flex;align-items:center;gap:8px">
      <span style="width:22px;height:22px;border-radius:50%;background:#12B76A;display:inline-flex;
        align-items:center;justify-content:center;font-size:12px">✓</span>
      Fast-track referral issued</div>
    <div class="d" style="margin-top:6px">TelWave Broadband to respond by 22 Jul 2026 ·
      expected outcome attached · consumer notified via Ajust.</div>
    <a class="btn btn-p" style="width:100%;justify-content:center" href="confirmation.html">
      See what the consumer sees →</a>`;
}
document.querySelectorAll('[data-approve]').forEach(b => b.addEventListener('click', doApprove));

/* hidden presenter fallback */
document.addEventListener('keydown', e => {
  const b = document.body.dataset;
  if (e.key === 'ArrowRight' && b.next) location.href = b.next;
  if (e.key === 'ArrowLeft' && b.prev) location.href = b.prev;
});

/* inert nav items */
document.querySelectorAll('a.inert').forEach(a =>
  a.addEventListener('click', e => e.preventDefault()));
