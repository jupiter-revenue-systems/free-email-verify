/* Email Verify: free drop-in for any form (Ekai Stone, ekaistone.com/training?g=email-verify).
 * Checks the email while the visitor types and blocks submit if the inbox is fake or throwaway.
 * Backend: your own n8n workflow (n8n/email-verify-workflow.json in this kit) -> Kickbox.
 * Your Kickbox key lives in n8n only. Never put it on your website.
 *
 * Setup:
 * 1. Put your n8n webhook link in window.EMAIL_VERIFY_URL before this script, or replace the link below.
 * 2. Paste this file (or its contents in a <script>) on the page.
 * 3. Mark the form: <form data-email-verify="mybrand-optin"> ... <input type="email"> ... </form>
 *    Or call it yourself: EmailVerify.attach(formElement, { site: "mybrand-optin" })
 * If the service is down, slow or not set up, emails are let through (fails open, never loses a lead).
 */
(function () {
    var ENDPOINT = window.EMAIL_VERIFY_URL || "https://YOUR-N8N-LINK/webhook/email-verify"
    var READY = ENDPOINT.indexOf("YOUR-N8N-LINK") === -1
    var RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i
    var MSG_FAKE = "That email doesn't exist. Check it and try again."
    var MSG_TEMP = "Use your real email, not a temporary one."
    var MSG_FORMAT = "Enter a full email, like name@gmail.com."
    var cache = {}
    if (!READY && window.console) console.warn("Email Verify: set window.EMAIL_VERIFY_URL to your n8n webhook link. Until then, every email is let through.")

    function verify(email, site) {
        if (!READY) return Promise.resolve({ ok: true, msg: "" })
        if (cache[email]) return cache[email]
        var ctl = typeof AbortController !== "undefined" ? new AbortController() : null
        var timer = setTimeout(function () { ctl && ctl.abort() }, 3500)
        cache[email] = fetch(ENDPOINT, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ email: email, site: site || location.hostname }),
            signal: ctl ? ctl.signal : undefined,
        })
            .then(function (r) { return r.json() })
            .then(function (d) {
                if (d && d.ok === false) return { ok: false, msg: d.disposable ? MSG_TEMP : MSG_FAKE }
                return { ok: true, msg: "" }
            })
            .catch(function () { return { ok: true, msg: "" } })
            .then(function (v) { clearTimeout(timer); return v })
        return cache[email]
    }

    function attach(form, opts) {
        if (!form || form.__emailVerify) return
        form.__emailVerify = true
        opts = opts || {}
        var input = form.querySelector(opts.input || 'input[type="email"], input[name*="email" i]')
        if (!input) return
        var note = document.createElement("p")
        note.setAttribute("role", "alert")
        note.style.cssText = "margin:6px 2px 0;font-size:13px;line-height:1.35;color:#B4533A;display:none"
        input.insertAdjacentElement("afterend", note)
        var t = 0
        var passed = false

        function show(msg) {
            note.textContent = msg
            note.style.display = msg ? "block" : "none"
            input.setAttribute("aria-invalid", msg ? "true" : "false")
            input.style.borderColor = msg ? "#B4533A" : ""
        }
        function value() { return String(input.value || "").trim().toLowerCase() }
        function check() {
            var e = value()
            if (!RE.test(e)) return Promise.resolve(null)
            return verify(e, opts.site).then(function (v) { if (value() === e) show(v.ok ? "" : v.msg); return v })
        }
        input.addEventListener("input", function () {
            passed = false
            show("")
            clearTimeout(t)
            t = setTimeout(check, 450)
        })
        input.addEventListener("blur", check)

        form.addEventListener(
            "submit",
            function (ev) {
                if (passed) return
                var e = value()
                ev.preventDefault()
                ev.stopImmediatePropagation()
                if (!RE.test(e)) return show(MSG_FORMAT)
                var btn = form.querySelector('[type="submit"], button:not([type])')
                btn && (btn.disabled = true)
                verify(e, opts.site).then(function (v) {
                    btn && (btn.disabled = false)
                    if (!v.ok) return show(v.msg)
                    show("")
                    passed = true
                    if (form.requestSubmit) form.requestSubmit(btn || undefined)
                    else form.submit()
                    setTimeout(function () { passed = false }, 1500)
                })
            },
            true
        )
    }

    function scan() {
        var forms = document.querySelectorAll("form[data-email-verify]")
        for (var i = 0; i < forms.length; i++) attach(forms[i], { site: forms[i].getAttribute("data-email-verify") })
    }
    window.EmailVerify = { attach: attach, verify: verify, scan: scan }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan)
    else scan()
    if (typeof MutationObserver !== "undefined") new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true })
})()
