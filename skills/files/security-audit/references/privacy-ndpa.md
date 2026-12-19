# Privacy & data protection checklist (Nigeria: NDPA 2023 + GAID 2025)

Use this when a project has users, visitors, or email recipients in Nigeria. Everything here was
read on 2026-11-05 from the Official Gazette copy of the **Nigeria Data Protection Act 2023**
("Act") and the NDPC's **General Application and Implementation Directive 2025** ("GAID", issued
20 March 2025, effective 19 September 2025).

**How to read this file**
- A citation like `[Act s.31]` means the text says it.
- **Interpretation** marks a reasonable reading that the text does not state outright. Report it
  as such, and never present it as settled law.
- This is an engineering checklist, not legal advice. Send **Needs your call** items to a
  qualified DPO or Nigerian data protection lawyer.
- NDPC issues new instruments. If a finding depends on a figure, fee, or the 13+ rules, check
  ndpc.gov.ng for anything newer before relying on it.

## 1. Does it apply?

Yes if the controller or processor is domiciled, resident, or operating in Nigeria, if processing
happens in Nigeria, **or** if a controller abroad processes data of a person in Nigeria
[Act s.2(2)]. "Operating in Nigeria" includes targeting people in Nigeria without any presence
there [GAID Art.8(2)].

Personal data includes anything identifying someone directly or indirectly through an identifier,
including "location data" and "an online identifier" [Act s.65]. IP addresses are not named.
**Interpretation:** treat them as personal data. A German court held this under GDPR for Google
Fonts (LG München I, 3 O 17493/20, 2022), but no NDPC ruling on it was found.

If there are also EU, UK, or California users, say those regimes need their own check. This file
doesn't cover them.

## 2. Scan

Run from the project root. These skip build folders, so if there's a build, also check the output
(`.next/`, `dist/`, `out/`) for the first two patterns. Long lines are cut with `cut`. Confirm each
hit is real and actually ships before reporting it.

```bash
X=(--exclude-dir=node_modules --exclude-dir=.git --exclude-dir=.claude --exclude-dir=.next --exclude-dir=dist --exclude-dir=out --exclude=package-lock.json --exclude=pnpm-lock.yaml --exclude=yarn.lock)

# Remote fonts and third-party embeds
grep -rnIE "fonts\.(googleapis|gstatic)\.com|use\.typekit\.net|use\.fontawesome\.com|youtube\.com/embed|google\.com/maps/embed|google\.com/recaptcha|connect\.facebook\.net" . "${X[@]}" | cut -c1-160

# Session replay, analytics, ad pixels
grep -rnIE "hotjar|clarity\.ms|fullstory|logrocket|mouseflow|smartlook|posthog|mixpanel|amplitude|heap(analytics)?\.|googletagmanager|gtag\(|react-ga|fbq\(|tiktok.*pixel|linkedin.*insight|@vercel/analytics|plausible|intercom|crisp\.chat|tawk\.to" . "${X[@]}" | cut -c1-160

# Replay settings when PostHog or similar is present
grep -rnIE "disable_session_recording|session_recording|maskAllInputs|opt_out_capturing|opt_in_capturing" . "${X[@]}" | cut -c1-160

# Consent UI
grep -rnIiE "cookie.?(consent|banner|notice)|consent.?(banner|manager)|onetrust|cookiebot|cookieyes" . "${X[@]}" | cut -c1-160

# Email senders, marketing lists, unsubscribe
grep -rnIiE "resend|sendgrid|mailchimp|postmark|nodemailer|mailerlite|brevo|sendinblue|convertkit|loops\.so|klaviyo|waitlist|newsletter|unsubscribe" . "${X[@]}" | cut -c1-160

# Age checks
grep -rnIiE "date.?of.?birth|[^a-z]dob[^a-z]|birthdate|age.?(gate|verif|check)|parent(al)?.?consent|guardian|18\+" . "${X[@]}" | cut -c1-160

# Personal data sent to AI providers
grep -rnIE "@anthropic-ai|anthropic\.|openai|@google/generative-ai|generativelanguage|groq-sdk|mistralai" . "${X[@]}" | cut -c1-160
```

Then, for anything with a UI, load the site in a **fresh browser profile** and read the network
requests **before touching the consent banner**. Repeat after clicking Reject. This is the real
test: code can look gated and still fire. If the built-in browser is available, use
`read_network_requests`. A request to a tracker before consent, or after rejection, is a finding.

## 3. Checks

### A. Children and age checks

- **The rule:** to rely on consent where the data subject is a child, the controller must get the
  parent's or legal guardian's consent [Act s.31(1)] and apply appropriate mechanisms to verify
  age and consent, considering available technology [Act s.31(2)]. Government-approved ID is named
  as an appropriate mechanism [Act s.31(3)]. Exceptions cover vital interests, education, medical,
  or social care by a professional under a duty of confidentiality, and court proceedings
  [Act s.31(4)]. Processing a child's data requires consent [GAID Art.18(1)(d)].
- **Who counts as a child: under 18.** The Act takes its meaning from the Child's Rights Act
  [Act s.65], which sets 18. A 16-year-old is a child here.
- **Not a free pass at 13:** s.31(5) only says NDPC *shall make regulations* for children 13 and
  above who request online services themselves. No such regulations were found as of 2026-11-05.
  Until they appear, don't build "13+ needs no parent" logic.
- **Check:** does signup ask for age or date of birth, and does it refuse or route under-18s
  server-side (not just in the UI)? If the product is for children or schools, is there a parental
  consent flow with a stored record?
- **Needs your call:** the text doesn't say whether a self-declared date of birth or an "I am 18+"
  box is enough for a general-audience product. **Interpretation:** it's a sensible minimum where
  the product isn't aimed at children. Use stronger checks when children are likely. Avoid
  collecting ID by default, since that creates a riskier data set; if you verify ID, keep the
  result rather than the document.

### B. Third-party requests and cross-border transfer

- **The rule:** no transfer out of Nigeria unless the recipient is under a law, binding corporate
  rules, contractual clauses, code of conduct, or certification giving adequate protection
  [Act s.41(1)(a)], or a s.43 condition applies: informed consent to the transfer, contract
  necessity, sole benefit of the data subject, public interest, legal claims, or vital interests.
  **Record the basis for every transfer** [Act s.41(2)]. The GAID describes the routes as an NDPC
  adequacy decision, an NDPC-approved transfer instrument, or the other lawful bases [GAID Sch.5],
  and also requires consent before transfer to a country without an adequacy decision
  [GAID Art.18(1)(e)], which sits awkwardly with the Act's wider s.43 list. The GAID gives the Act
  priority [GAID Art.3]. No published adequacy country list was found.
- **Remote Google Fonts:** self-hosting removes an avoidable transfer and is cheap, so do it. But
  the Act doesn't mention fonts and no NDPC action on them was found, so report this as **Medium**
  and an **Interpretation**, not a confirmed violation.
- **The bigger issue is the rest of the stack.** Fixing fonts doesn't make a site compliant:
  Vercel, Netlify, Supabase, AWS, Resend, PostHog, and AI APIs may all process Nigerian users' data
  abroad. List each with its country, what data it gets, and the transfer basis.
- **Fix fonts:**
  - Next.js: `next/font/google` or `next/font/local`. `next/font/google` downloads at build and
    serves from your own domain, so it's fine. Only a raw `<link>` or `@import` to Google is not.
  - Vite or static: `@fontsource-variable/<font>` from npm, or font files in `public/` with
    `@font-face`.
  - Lock it in: `font-src 'self'` in the CSP, and remove `fonts.googleapis.com` and
    `fonts.gstatic.com` from `style-src`, `font-src`, and any `preconnect`.
- **Other embeds:** load YouTube, Maps, and social embeds only on click.

### C. Cookies, analytics, and session replay

- **The rule:** cookies require consent except where the GAID provides otherwise [GAID Art.19(2)].
  Any tracking tool with a similar function gets the same rules [GAID Art.19(8)], so **"cookieless"
  doesn't automatically exempt a tool**. Only necessary cookies (security, network stability,
  accessibility) skip the choice. Everything else needs a specific yes or no [GAID Art.19(5)–(6)].
- **Banner requirements** (stricter than most templates):
  - Accept and decline are both clearly offered [GAID Art.7(l), Art.17(9)].
  - It must significantly obstruct the middle, left, or right of the home page. A bottom banner
    "is tantamount to lack of transparency" [GAID Art.7(l)]. **A standard bottom bar fails this.**
  - No scrolling to reach it, and trackers are disclosed in the first section of the page
    [GAID Art.19(7)(a)].
  - States what the cookies are for, who is responsible, and how to withdraw [GAID Art.19(7)(b)–(e)].
  - Silence or inactivity isn't consent, and nothing is pre-selected [Act s.26(3), s.26(7)].
  - Refusal isn't punished [GAID Art.17(7)(c)], and withdrawing is as easy as consenting
    [Act s.35(2)]. Keep a "Cookie settings" link in the footer.
- **Session replay (Hotjar, Clarity, FullStory, LogRocket, PostHog replay):** treat as a non-necessary
  tracking tool, off until opt-in. Systematic monitoring also triggers a mandatory DPIA
  [GAID Art.28(3)(c)].
  - Don't assume replay records passwords, and don't assume it can't. Defaults differ by vendor and
    version. Check the vendor's current docs and **test with dummy data**: type into each field, then
    watch the recording.
  - Mask all inputs, and exclude login, payment, health, and account pages entirely.
- **Check the gate actually gates.** The script must not load until consent:

```js
// Load trackers only after an explicit Accept. Rejecting or ignoring loads nothing.
function applyConsent(choice) {
  localStorage.setItem('consent', JSON.stringify({ choice, at: Date.now(), version: 1 }));
  if (choice === 'accept') loadAnalytics(); // Inject the script tag here, not in <head>
}
```

  For PostHog specifically, confirm against its current docs: `opt_out_capturing_by_default: true`,
  `disable_session_recording: true` until opt-in, and `session_recording: { maskAllInputs: true }`.
- **Nuance:** closing a central notice can count as implied consent, but only for data necessary
  to a site's basic functionality [GAID Art.17(8)(b)], which the GAID defines to include responding
  to and analysing interactions. **Needs your call:** whether first-party, aggregate analytics fits
  this. Replay and ad pixels don't. Default to opt-in.

### D. Marketing email

- **The rule:** consent is required for *any* direct marketing [GAID Art.18(1)(a)]. Someone can
  object at any time, and processing for marketing must then stop [Act s.36(3)–(4)]. The controller
  must prove consent [Act s.26(1)] and keep a record of it [GAID Art.17(6)].
- **Check signup:** unticked marketing checkbox, separate from terms acceptance. A signup can't be
  conditional on marketing consent where that isn't needed for the service [Act s.26(2)].
- **Check storage:** `marketing_consent`, `consented_at`, `consent_source`, `consent_text_version`,
  `unsubscribed_at`. No record means you can't prove consent.
- **Check every marketing send:** a working unsubscribe that doesn't need login, applied before the
  next send, across every tool and list, with a suppression list that survives re-imports.
- **Check existing lists:** what did the waitlist form actually say? **Interpretation:** "tell me
  when you launch" supports one launch email, not an ongoing newsletter. Don't import contacts from
  other products, events, or scraped sources into marketing.
- **What the law doesn't say:** neither "unsubscribe" nor "physical address" appears in the Act or
  GAID. Unsubscribe is how you meet s.35(2) and s.36(3), so it's still required in practice. The
  postal address comes from US CAN-SPAM and applies when emailing US recipients. Nigerian law
  requires your identity, place of business, and contact details in the privacy notice
  [Act s.27(1)(a)]. Including them in the footer is cheap and good practice.
- **Separate transactional email** (receipts, password resets) from marketing. Those don't belong
  behind marketing consent, and marketing shouldn't be slipped into them.

### E. Privacy policy

Must exist before collecting data, be published on your platforms, and be linked from the homepage
and at collection points [Act s.27(3), GAID Art.7(k)–(m)]. Check it actually covers:

- Who you are, your place of business, and contact details [Act s.27(1)(a)]
- The **specific lawful basis** for each purpose [Act s.27(1)(b)]
- Types of data, means of processing, third parties, and why they have access [GAID Art.27(3)]
- **Retention period** [Act s.27(1)(e)]
- Data subject rights, with a way to reach you for internal remediation [Act s.27(1)(d), GAID Art.27(3)(i)]
- The right to complain to the NDPC [Act s.27(1)(f)], and the complaints process [GAID Art.7(w)]
- Any automated decision-making or profiling, including the right to object [Act s.27(1)(g)]

The notice isn't a consent request. Consent has to be requested separately [GAID Art.27(4)]. The
policy should also describe what the code actually does, so compare it with the scan results.
**Mobile apps:** provide the policy inside the app and a privacy statement before install, with the
items in [GAID Art.31(2)(d)–(e)].

### F. Lawful basis record

Keep a table in the repo (`docs/DATA_MAP.md`) with one row per activity: data, purpose, lawful basis
[Act s.25(1)], retention, recipients, country, transfer basis. Offer to generate a first draft from
the scan, marked `(inferred)`. The controller determines the basis, so the user must confirm it.
Bases other than consent get strict scrutiny in audits and proceedings [GAID Art.17(5)]. Legitimate
interests fails if the person wouldn't reasonably expect the processing [Act s.25(2)(c)], and it
can't be used for direct marketing or children's data, because those need consent [GAID Art.18(1)].

### G. Data subject rights

Check there's a working route, in product or by a monitored address, for access [Act s.34], correction
[GAID Art.36], portability [GAID Art.37], erasure [GAID Art.38], consent withdrawal [Act s.35],
objection [Act s.36], and human review of automated decisions [Act s.37]. Systems should make these
easy [GAID Art.7(s)–(u)]. Check erasure reaches backups policy, analytics, email tools, and processors.
People can also serve a standard grievance notice (SNAG) on you, and NDPC may track it
[GAID Art.40], so someone needs to be monitoring the contact address.

### H. Processors

Every third party handling personal data needs an agreement [Act s.29, GAID Art.34] and must meet the
same obligations [Act s.29]. Keep the list, and check each vendor's DPA is accepted. It should state
the location of processing [GAID Art.34(2)(f)].

### I. AI features

If user data reaches an AI API, that's a processor, usually a cross-border transfer, and an emerging
technology use [GAID Art.43]. Check: is personal data removed or minimised before the call, does the
policy disclose it, is provider training off, and are solely automated decisions with significant
effects avoided or consented to with a human route [Act s.37, GAID Art.18(1)(f)]?

### J. Breach readiness

Notify NDPC within **72 hours** of becoming aware of a breach likely to risk people's rights and
freedoms [Act s.40(2)]. Tell affected people **immediately** where the risk is high [Act s.40(3),
GAID Art.33(3)]. Processors must tell the controller on becoming aware [Act s.40(1)]. Required content
is in [GAID Art.33(5)]. Check the logs can answer what, when, and how many, and that a named person
owns the response.

### K. Major importance status

**This is the item builders most often miss.** The threshold is low. A controller with a filing
system is designated if it processes more than **200 data subjects in six months**, or operates in a
listed sector including communication, education, financial, health, hospitality, tourism, and
e-commerce [GAID Sch.7 para 1]. A 500-person waitlist built within six months passes the number.

| Tier | Who | Registration fee | Ongoing |
|---|---|---|---|
| Ordinary-High | 200–999 in six months; primary and secondary schools, labs, small hotels | ₦10,000 | Renew yearly, no CAR |
| Extra-High | 1,000–4,999 in six months; microfinance banks, higher institutions, hospitals | ₦100,000 | Annual CAR through a licensed DPCO |
| Ultra-High | Over 5,000 in six months; **fintechs**, payment gateways, banks, telcos, public social media and email apps, multinationals | ₦250,000 | Annual CAR through a licensed DPCO |

[GAID Sch.7 para 3, Art.9, Art.10]. CAR filing fees run ₦100,000–₦1,000,000 [GAID Sch.10], with a 50%
penalty if late [GAID Art.10(9)]. CAR is due by 31 March, or within 15 months of establishment for
entities established after 12 June 2023 [GAID Art.10(7)–(8)]. All major importance entities need a DPO,
employed or contracted [Act s.32], with contact details published and sent to NDPC [GAID Art.11].
Report significant changes within 60 days [Act s.44(3)].

**Needs your call:** exclusions exist for some traders and artisans, including traders under 15
employees [GAID Sch.7 para 4], but the wording is unclear for software products. **Interpretation:**
count signups at minimum. Whether anonymous visitors count is unresolved. Ask a DPO, and report the
current user count against the thresholds.

### L. DPIA

A DPIA is mandatory **and filed with NDPC** for: profiling, significant automated decisions, systematic
monitoring, sensitive data, vulnerable people, financial services on digital devices, health, e-commerce,
education, hospitality, and **cross-border transfer** [GAID Art.28(3)]. It comes before processing starts
[GAID Art.28(9)] and must be signed by an accredited DPO [GAID Art.28(12)]. Taken literally, the
cross-border item catches most apps on foreign hosting. Flag it, don't draft around it: this is a
user-side task with a DPO.

## 4. Penalties

Use these numbers, and always say "up to":

- **Major importance:** up to the greater of ₦10,000,000 and 2% of annual gross revenue [Act s.48(4)].
- **Not major importance:** up to the greater of ₦2,000,000 and 2% of annual gross revenue [Act s.48(5)].
- NDPC can also order remediation, compensation, and accounting for profits [Act s.48(2)].
- Ignoring a compliance order is a criminal offence: a fine up to the same amounts, up to one year in
  prison, or both [Act s.49(1)].
- NDPC weighs nature and duration, purpose, number of people, damage, intent or negligence, cooperation,
  and data types [Act s.48(6)].

**Enforcement is real but aimed high:** press reports describe ₦766.2M against MultiChoice Nigeria
(July 2025) and ₦555.8M against Fidelity Bank. No enforcement against a small app, or over fonts, was
found. Don't use fear to rank findings.

## 5. Common claims to correct

If these come up, including in the user's own notes or social posts, correct them:

| Claim | What the text says |
|---|---|
| "Liability starts at ₦2M" | ₦2M is part of a **cap**, not a minimum [s.48(3), (5)] |
| "A child is under 13" | Child means **under 18**. 13+ only awaits regulations [s.31(5), s.65] |
| "₦10M applies to you" | Only if major importance, though that bar is low [s.48(3)] |
| "Fines stack per complaint or visitor" | Not in the text. The number of people is a factor in one sanction [s.48(6)(c)] |
| "Every email without a physical address is unlawful" | No such rule in the Act or GAID |
| "Google Fonts is a confirmed s.41 violation" | Interpretation; no Nigerian ruling found |
| "Replay records passwords" | Depends on the vendor and settings. Test it |
| "Consent is the only option" | Six bases exist [s.25(1)], but some activities do need consent [GAID Art.18] |

## 6. Reporting

Add a **Privacy & data protection** section to the audit report, sorted as:

- **Fix in code now:** font self-hosting, consent gating, masking, signup checkboxes, unsubscribe,
  policy links. Ask before changing signup behaviour, user-facing legal copy, or adding dependencies.
  Never write final legal text without marking it as a draft for review.
- **Needs your call:** the items marked above.
- **You need to do this yourself:** NDPC registration, DPO appointment, DPIA, CAR, vendor DPAs, legal
  review of the policy. Give the tier and fee that seem to apply and the user count behind it.

Severity guide:

- **High:** children's data with no check on a product likely to attract them; replay capturing
  credentials or payment data; marketing sent with no consent record or unsubscribe; no privacy policy
  while collecting data; ignored major importance status with clear numbers.
- **Medium:** trackers firing before consent; bottom-only or accept-only banner; incomplete policy;
  no transfer record; remote fonts.
- **Low:** missing `DATA_MAP.md` on a low-data site; footer settings link.

A static site with no forms, cookies, or trackers gets one line saying so. Quote the citation with each
finding, and label any **Interpretation** as such.
