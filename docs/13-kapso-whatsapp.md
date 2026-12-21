# 13 - Kapso: quote form to WhatsApp

[Kapso](https://github.com/gokapso) gives access to the official WhatsApp Cloud API. The quote form (ES and EN) posts to
`app/api/quote/route.js`, which sends the request to the team as a WhatsApp template message.

If Kapso is not configured, is down, or the hourly cap (20) is reached, the visitor sees two buttons that open WhatsApp or
email with the request already written. A request is never shown as sent when it was not.

## Activation
1. Create the account at app.kapso.ai and connect a **sender** number.
2. Create the template in `docs/kapso/template-nuevo-presupuesto.json` and wait for Meta's approval.
3. Set the server variables (runtime, no build arg needed):
   - `KAPSO_API_KEY`
   - `KAPSO_PHONE_NUMBER_ID`: Meta id of the sender number, not the phone number itself
   - `KAPSO_LEADS_TO`: number that receives the requests, digits only with country code. Must differ from the sender.
4. Send one test request from `/presupuesto/` and check that it arrives. An accepted message is not proof of delivery.

Kapso and Meta receive personal data: they are listed in the privacy policy, and a data processing agreement is needed.
