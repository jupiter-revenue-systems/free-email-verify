# Add Email Verification to Your Forms

**You'll have:** A check on your lead forms that stops fake and throwaway emails in under a second, and lets every real lead through.

**Time:** One sitting, then it runs on its own

**You need:**

- A free Kickbox account (100 free checks)
- n8n, cloud or your own
- A form you can add a small script to: HTML, GoHighLevel, Kajabi, WordPress or Webflow
- The free kit from this page

**For the technical:** The form posts the email to an n8n webhook. n8n rejects bad formats and dead domains for free (a DNS lookup), serves repeats from a 30-day cache, then calls Kickbox's real-time verify API with the key held in an n8n Query Auth credential. The form blocks only undeliverable or disposable results and fails open on any error or timeout.

## The problem

You run an ad. 40 new leads come in. You open the list and find asdf@gmail.com, test@test.com and 3 addresses from a site that hands out throwaway inboxes. Your welcome emails bounce. And Meta counts every one of them as a lead.

A fake email costs you 3 times. You paid for the click. Your emails bounce, and enough bounces hurt your sending domain, so your real emails start landing in spam. And Meta learns from the wrong people, then goes and finds more of them.

Here's what I set up on lead forms now. Someone types their email. In about a second the form knows if that inbox is real. If it isn't, they see one calm red line and fix it. Real leads never notice a thing.

It's live on a client's guide pop-up right now. Type a made-up Gmail and you get: That email doesn't exist. Check it and try again. Type a real one and the guide downloads. This guide sets up the same check on your form.

## How it works

Your form → your n8n automation → Kickbox → an answer in under 1 second → block or let it through. That's the whole thing.

1. The visitor types their email. 2. Your form sends it to your n8n automation. 3. n8n asks Kickbox if that inbox is real. 4. The answer comes back in about 0.4 to 1 second, usually before they click the button. 5. Fake or throwaway, the form shows a red line. Real, the form sends like normal.

The key that pays for checks lives only in n8n. It's never on your website, where anyone could copy it and spend your credits.

And it never costs you a real lead. If Kickbox or n8n is ever down or slow, the email goes through like normal.

Kickbox gives you 100 free checks. After that it's $5 for 500 checks, under a penny per check.

## Part 1. Open a free Kickbox account

Kickbox is the service that checks if an inbox is real. Sign up once, and you can make a key for every brand you run.

**Step 1. Sign up and answer 4 questions.** Go to kickbox.com and sign up. It asks 4 questions. Your company name and industry (pick the closest). What you want to use: pick Both, so you can check forms now and clean a list later. How many emails: pick 0 to 100,000. Your email provider: type the tool you send from, or leave it blank.

![Kickbox sign-up question 2 of 4, What service would you like to use, with the Both button](images/01-pick-both.webp)

**Step 2. Find your 100 free checks.** You land on the dashboard. Verification Balance shows 100. That's 100 free checks to set up and test with.

![Kickbox dashboard with a Verification Balance of 100](images/02-free-checks.webp)

## Part 2. Make one key per brand

A key is a password that lets your automation ask Kickbox for answers. Make one per brand or client, so you can watch and stop each one on its own.

**Step 3. Open API Keys.** Click Settings at the top, then API Keys, then the blue + button.

![Kickbox Settings, API Keys page with the blue plus button](images/03-api-keys.webp)

**Step 4. Set it up like this.** Name it for your brand. Pick Production Mode. Under Permissions, tick only Verify single email address. Leave Authorized IPs blank, because n8n Cloud doesn't run from one fixed address. Click Create.

![Create API Key window with Production Mode picked and only Verify single email address ticked](images/04-create-key.webp)

_Why it works: A key that can only check one email at a time can't do much harm if it ever leaks._

**Step 5. Copy the key, once.** Your new key shows in the list and starts with live_. Click the eye, copy it, and go straight to n8n. Don't paste it in a doc, an email or your website. A key that starts with test_ is a sandbox key. It gives fake answers, so use one only to try things without spending credits.

![The new API key in Kickbox, starting with live_, permission Verify single email address](images/05-key-created.webp)

_Why it works: Anyone who has your key can spend your credits. Kept only in n8n, it never shows on your site._

## Part 3. Build the check in n8n

n8n is the middle piece. It holds your key, asks Kickbox, and answers your form. The free kit has the whole workflow, ready to import.

**Step 6. Save the key in n8n.** In n8n, open Credentials and create a new one. Pick Query Auth. Call it Kickbox and your brand name. In the Name field type apikey, exactly like that. Paste your key in Value. Save.

![n8n Query Auth credential with Name apikey and the key hidden in Value](images/06-n8n-credential.webp)

_Why it works: Kickbox reads the key from a field called apikey. n8n adds it to every check for you, so the key never leaves n8n._

**Step 7. Import the workflow.** Make a new workflow in n8n. Open the menu at the top right and pick Import from File. Choose n8n/email-verify-workflow.json from the kit. Open the Kickbox Verify node and pick the credential you just saved. Save the workflow and turn it on.

**Step 8. Copy your webhook link.** Open the first node, Verify Request, and copy the Production URL. It ends in /webhook/email-verify. That's the link your form will send emails to.

## Part 4. Add the check to your form

The rule is simple. Block only what's clearly bad: an inbox that doesn't exist, or a throwaway address. Let everything else through.

**Step 9. Paste the script on your page.** Open email-verify.js from the kit. Put your webhook link in the first line below, then paste the whole file where it says so. In GoHighLevel, Kajabi, WordPress or Webflow, this goes in the page's custom code or footer code box.

```html
<script>window.EMAIL_VERIFY_URL = "PASTE-YOUR-WEBHOOK-LINK-HERE"</script>
<script>
  // paste everything from email-verify.js here
</script>
```

**Step 10. Mark your form.** Add data-email-verify to your form tag, with a short name for the form. Can't edit the form tag? Use the second line instead, after the script.

```html
<form data-email-verify="mybrand-optin">

<script>EmailVerify.attach(document.querySelector("form"), { site: "mybrand-optin" })</script>
```

_Why it works: The name shows up in n8n, so you know which form sent each check._

**Step 11. Keep the 3 messages.** The script already has them. Fake inbox: That email doesn't exist. Check it and try again. Throwaway: Use your real email, not a temporary one. Bad format: Enter a full email, like name@gmail.com.

_Why it works: One calm line under the field. No pop-up, no blame. A real person fixes the typo and keeps going._

**Step 12. Know what gets through on purpose.** Kickbox answers deliverable, undeliverable, risky or unknown. The check blocks only undeliverable and throwaway. Risky and unknown go through, because some mail providers, like Yahoo, never confirm an inbox, so no service can prove those. And if Kickbox or n8n is down or slow, the email goes through too.

_Why it works: A lost real lead costs you more than a fake one. When in doubt, let it in._

## Part 5. Protect your credits

Bots and repeat visitors can burn checks. The workflow already does 4 things before it spends one.

1. A bad format is rejected for free. 2. A domain that doesn't exist is rejected for free. 3. Every real answer is saved for 30 days, so the same email never costs twice. 4. Each visitor gets at most 10 paid checks an hour. After that, their emails pass without a check.

**Step 13. Turn on auto-recharge with a small pack.** In Kickbox, open Settings, then Billing, and find Auto-Recharge. Add your card there yourself. Pick 500 verifications ($5) when the balance drops below 125, tick Enable auto-recharge, and save. It fires at most 3 times a day, so a bad day costs $15 at most. Without credits, the check stops quietly: your form keeps working, but nothing gets blocked.

![Kickbox Auto-Recharge box: buy 500 verifications for $5.00 when the balance drops below 125](images/07-auto-recharge.webp)

_Why it works: Credits refill before they run out, so fake emails keep getting stopped, and the daily cap keeps the cost small._

**Step 14. Ask for spike alerts.** In Kickbox, open Settings, then Alerts, and ask for Spike Detection. You get an email when a key gets more checks in an hour than the limit you set.

_Why it works: That's how you spot a bot hammering your form before it eats your credits._

## Part 6. Test it like a stranger

Test on the live page, not in your head. 3 checks on your computer, then the same 3 on your phone.

**Step 15. Try a made-up Gmail.** Type something like rogerfake7741@gmail.com and wait a second. You should see: That email doesn't exist. Check it and try again.

![A test form showing a made-up Gmail with the red line That email doesn't exist. Check it and try again.](images/08-form-blocked.webp)

**Step 16. Try a throwaway address.** Type anything@mailinator.com. You should see: Use your real email, not a temporary one.

**Step 17. Try your real email.** Type yours and submit. It should go through like normal and land in your CRM. Tag it as a test so it doesn't count as a lead.

**Step 18. Run all 3 on your phone.** Open the page on your phone and do the same 3 checks. Make sure the red line fits under the field.

_Why it works: Most of your leads fill in forms on a phone._

## Bonus: 3 more ways to use it

Clean an old list before a launch. Upload it in Kickbox under Lists. It keeps the good ones, flags the risky ones and drops the dead ones. Fewer bounces on launch day.

Count only real leads as leads. Send your Lead event to Meta after the check passes, so Meta learns from real people.

Use a threat score on forms that matter most, like intake, booking or checkout. Kickbox can score an email from 0 to 5 for abuse history, so you can stop fake bookings. It's early access, so ask Kickbox to turn it on.

## The one thing to remember

Check the email before it becomes a lead, not after it bounces.

## You're done when

- A made-up Gmail is blocked with one calm red line
- A mailinator address is blocked
- Your real email goes through and lands in your CRM
- It works the same on your phone
- Your Kickbox key lives only in n8n, never on your site

## What this doesn't do

- It checks emails only. A real person with a real email who never buys still gets through.
- Some inboxes can't be proven either way. Those go through on purpose.
- Some form builders, like GoHighLevel's own forms, send with their own code. Test that the block holds. If it doesn't, you'll need a custom form.
- It doesn't clean leads already in your CRM. Kickbox's list upload does that.

## 3 ways forward

- **Do it yourself:** your leads are real now. Next, check that your ad numbers are too. The free guide "Is Your Pixel Lying to You?" is the 10-minute check: https://ekaistone.com/training?g=pixel-lying
- **With me:** on a $750 Strategy Session we use 60 minutes on your forms, your follow-up and your ad numbers, and pick what to fix first: https://ekaistone.com/strategy-session
- **Done for you:** want it set up on your forms for you? That's a build, and builds start with the $150 Discovery Call: https://ekaistone.com/discovery-call

Free to use. (c) Jupiter Revenue Systems. Don't resell.
