# Ajust case file — AJ-2026-04187 (escalation export)

> Fictional demonstration case. All names, businesses and details are invented.

```json
{
  "export": {
    "type": "ombudsman_escalation",
    "scheme": "TIO",
    "exported_at": "2026-07-08T09:42:00+10:00",
    "consumer_consent": {
      "granted": true,
      "timestamp": "2026-07-08T09:40:12+10:00",
      "scope": "Share case file, evidence and contact details with the Telecommunications Industry Ombudsman for dispute resolution"
    }
  },
  "consumer": {
    "name": "Mia Chen",
    "location": "Marrickville NSW 2204",
    "contact": "mia.chen.demo@example.com",
    "account_number": "TW-4471902",
    "vulnerability_indicators": "none disclosed"
  },
  "provider": {
    "name": "TelWave Broadband Pty Ltd (fictional)",
    "service": "NBN internet, 'Everyday 50' plan, $79/month, month-to-month",
    "tio_member": "assumed (eligible carriage service provider)"
  },
  "complaint": {
    "summary": "Charged by direct debit for two months after a confirmed service cancellation; provider refuses a refund, offering only an account credit conditional on reactivation, and has issued a payment reminder for a further month.",
    "amount_in_dispute": 237.00,
    "remedy_sought": [
      "Refund of $158 (2 x $79) to original payment method",
      "Withdrawal of the July invoice for $79 and any late fees",
      "Written confirmation the account is closed with a nil balance",
      "No credit management action or default listing"
    ]
  },
  "timeline": [
    { "date": "2026-04-14", "event": "Mia calls TelWave and requests cancellation effective 30 April (moving to a building with a different provider). Call reference CX-2214." },
    { "date": "2026-04-14", "event": "TelWave emails confirmation: 'Your Everyday 50 service will be cancelled effective 30 April 2026', reference C-88213." },
    { "date": "2026-04-30", "event": "Service disconnected. Modem returned per instructions (tracking 33801192207)." },
    { "date": "2026-05-05", "event": "Direct debit of $79 taken from Mia's bank account." },
    { "date": "2026-06-05", "event": "Second direct debit of $79 taken. Mia notices both charges." },
    { "date": "2026-06-06", "event": "Mia raises the issue via Ajust. Ajust agent lodges a complaint with TelWave (TelWave complaint ref CMP-40917)." },
    { "date": "2026-06-13", "event": "TelWave first response: 'no record of a cancellation request'. Ajust agent supplies the C-88213 confirmation email." },
    { "date": "2026-06-24", "event": "TelWave acknowledges the April call but says the cancellation 'was not processed due to a pending plan change on the account'. Offers $79 credit, applicable only if the account is reactivated. Declines refund." },
    { "date": "2026-07-02", "event": "TelWave issues invoice for July ($79) and an automated payment reminder, while complaint CMP-40917 remains open." },
    { "date": "2026-07-07", "event": "Final position from TelWave unchanged: account credit on reactivation only, no refund. Ajust agent marks the case deadlocked." },
    { "date": "2026-07-08", "event": "Ajust agent offers escalation to the TIO. Mia consents." }
  ],
  "evidence": [
    { "id": "E1", "item": "TelWave cancellation confirmation email, ref C-88213, dated 14 Apr 2026", "source": "consumer" },
    { "id": "E2", "item": "Bank statement lines: $79 debit on 5 May and 5 Jun 2026 to TelWave", "source": "consumer" },
    { "id": "E3", "item": "Modem return tracking record 33801192207, delivered 2 May 2026", "source": "consumer" },
    { "id": "E4", "item": "Ajust–TelWave correspondence log for complaint CMP-40917 (6 Jun – 7 Jul 2026), including TelWave's written positions of 13 Jun, 24 Jun and 7 Jul", "source": "agent_log" },
    { "id": "E5", "item": "TelWave July invoice and payment reminder dated 2 Jul 2026", "source": "consumer" }
  ],
  "resolution_attempts": {
    "contacts": 4,
    "duration_days": 32,
    "provider_final_position": "Account credit of $79 conditional on reactivation; no refund; July invoice stands.",
    "consumer_position": "Full refund of $158, July invoice withdrawn, account confirmed closed."
  }
}
```
