# Add Email Verification to Your Forms

A check on your lead forms that stops fake and throwaway emails in under a second, and lets every real lead through.

![A test form blocking a made-up Gmail](images/08-form-blocked.webp)

## Who it's for

Coaches, owners and agencies with lead forms who are tired of paying for leads like asdf@gmail.com, watching welcome emails bounce, and teaching Meta to find more people who never buy.

## What's inside

- `GUIDE.md`: the full guide, step by step, with screenshots.
- `email-verify.js`: the drop-in script for any form. HTML, GoHighLevel, Kajabi, WordPress or Webflow.
- `n8n/email-verify-workflow.json`: the n8n workflow that holds your key, protects your credits and asks Kickbox.
- `demo.html`: a test form. Put your webhook link in it, open it in your browser, and try a fake email.
- `images/`: the setup screenshots.

## How to use it

1. Open a free Kickbox account (100 free checks) and make one key: Production Mode, only "Verify single email address".
2. In n8n, save the key as a Query Auth credential with the Name `apikey`.
3. Import `n8n/email-verify-workflow.json`, pick your credential in the Kickbox Verify node, save and turn it on.
4. Copy the Production URL from the Verify Request node.
5. Put that link in `window.EMAIL_VERIFY_URL`, paste `email-verify.js` on your page, and add `data-email-verify="your-form-name"` to your form tag.
6. Test it: a made-up Gmail is blocked, a mailinator address is blocked, your real email goes through. Then do it again on your phone.

## What it blocks, and what it doesn't

- Blocked: inboxes that don't exist, and throwaway addresses.
- Let through on purpose: risky and unknown inboxes (some providers never confirm an inbox), and every email when Kickbox or n8n is down or slow. It never costs you a real lead.
- Your Kickbox key stays in n8n. It's never on your website.

## What it doesn't do

- A real person with a real email who never buys still gets through.
- It doesn't clean leads already in your CRM. Kickbox's list upload does that.
- Some form builders send with their own code. Test that the block holds on yours.

## Next

- More free trainings: https://ekaistone.com/training
- Want a Strategy Session on your forms, follow-up and ad numbers: https://ekaistone.com/strategy-session
- Want it set up for you? Builds start with the Discovery Call: https://ekaistone.com/discovery-call

Free to use. (c) Jupiter Revenue Systems. Don't resell.
