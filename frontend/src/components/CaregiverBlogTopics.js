import React, { useEffect, useRef } from "react";
import styles from "./CaregiverBlogTopics.module.css";

/** Verbatim body from the caregiver blog topics source. Do not reword. */
export const CAREGIVER_TOPICS_HTML = `
  <header class="hero">
    <div class="hero-top">
      <span class="pill teal">For remiminderai.com/blog</span>
      <span class="pill">Research · 9 Dec 2026</span>
      <span class="pill">Audience: caregivers in the first weeks</span>
    </div>
    <h1>Don't write another checklist. Write the <em>hour after</em> the visit.</h1>
    <p class="lede">Your next 10 posts, ranked by gap and founder fit — each one mapped to what RemiMinderAI <strong>actually does</strong>, and where it honestly doesn't help. Built for the moment caregiving starts: discharge, a new diagnosis, a first specialist visit, a move into assisted living. Not for settled routines.</p>
    <p class="lede" style="font-size:15px">Already published — don't repeat: <strong>“The Missing Piece in Family Caregiving: Building Trust Before Technology”</strong> (8 Dec 2026).</p>

    <div class="answer">
      <h2>The territory to own</h2>
      <p>The strongest, least-crowded ground isn't discharge checklists or “new caregiver 101.” It's what happens when spoken instructions have to become a written plan the whole family can follow — what was actually said, what changed, what happens next, and who else knows it. Established sites cover the checklist. Almost none cover capturing the visit itself, an empty portal summary, or one sibling update that quotes the doctor instead of memory.</p>
    </div>

    <div class="stats">
      <div class="stat"><b>40–80%</b><span>of medical information is forgotten immediately, and almost half of what is remembered is incorrect — Kessels (2003), <i>Journal of the Royal Society of Medicine</i>. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC539473/">Source</a></span></div>
      <div class="stat"><b>63 million</b><span>Americans — nearly 1 in 4 adults — provided ongoing care in the past year. AARP / National Alliance for Caregiving, <i>Caregiving in the U.S. 2025</i>, released 24 Jul 2025. <a href="https://www.aarp.org/press/releases/2025-07-24-new-report-reveals-crisis-point-for-americas-63-million-family-caregivers.html">Source</a></span></div>
      <div class="stat"><b>5 families</b><span>in your six-week pilot. Their feedback themes — reminders at the right moment, understandable summaries, simple sharing — shape topics 1, 3 and 6. <i>Founder-provided in the brief; not independently web-verified.</i></span></div>
    </div>
  </header>

  <section>
    <div class="sec-head"><h2>What's saturated — and where the opening is</h2><p>Why the ranking below avoids the obvious posts.</p></div>
    <div class="two">
      <div class="panel"><h3>Heavily covered — don't lead with a me-too version</h3><ul>
        <li><strong>Generic discharge checklists</strong> — DailyCaring, AARP, Medicare checklists and dozens of home-care agency guides repeat meds / follow-ups / home safety / warning signs.</li>
        <li><strong>Generic new-caregiver 101</strong> — Caregiver Action Network, Family Caregiver Alliance and Daughterhood already own “learn the condition, organise records, self-care.”</li>
        <li><strong>Generic sibling advice</strong> — “Hold a family meeting, divide by strengths” (NIA, Brookdale, Home Instead) with no shared-update format.</li>
        <li><strong>Domestic long-distance advice</strong> — NIA / FCA frame it as an hour or more away, as a notebook-and-calendar problem.</li>
      </ul></div>
      <div class="panel"><h3>Thin or generic — the opening</h3><ul>
        <li>Capturing the visit itself — recording, replaying, summarising — instead of just “take notes.”</li>
        <li>What to do when the official summary / portal fails or is empty.</li>
        <li>A sibling update that quotes the doctor, in a fixed format, after every visit.</li>
        <li>Cross-border caregiving US → India — covered by NRI blogs, not the big caregiver brands.</li>
        <li>The first specialist visit when you don't yet know the diagnosis.</li>
      </ul><p class="note">Wellthy and Cariloop position as human coaching / navigation sold as employer benefits — not a visit record the family keeps. No public blog centred on first-visit capture was found for either.</p></div>
    </div>

    <div style="height:14px"></div>
    <div class="bridge-box">
      <div class="does"><h3>✓ What RemiMinderAI does — the only bridges used below</h3><ul>
        <li>Records doctor visits <strong>with consent</strong> → plain-language summaries</li>
        <li>Scans lab &amp; prescription documents so they sit in one place</li>
        <li>RemiVox (Vox): voice reminders for appointments &amp; medications; reads summaries aloud</li>
        <li>Shares care information with family members</li>
        <li>Records visits in 10 languages: English, Spanish, French, German, Portuguese, Hindi, Bangla, Tamil, Gujarati, Punjabi</li>
      </ul></div>
      <div class="doesnt"><h3>✕ What it does not do — stated in every post where it bites</h3><ul>
        <li>No outbound phone calls</li>
        <li>No EHR / portal integration</li>
        <li>No diagnosis or medical advice</li>
        <li>Voice commands understand English only</li>
      </ul><p style="font-size:13.5px;margin:10px 0 0;color:var(--muted)">Site disclaimer to echo: “RemiMinderAI is not a medical device and does not provide medical advice, diagnosis, or treatment.” — <a href="https://www.remiminderai.com/">remiminderai.com</a>, verified live 9 Dec 2026.</p></div>
    </div>
  </section>

  <section id="topics">
    <div class="sec-head"><h2>The ranked 10</h2><p>Ranked by gap + how directly you — from lived experience, not clinical advice — can write it. Use the filters to plan a month at a time.</p></div>
    <div class="filters" role="group" aria-label="Filter topics">
      <button aria-pressed="true" data-filter="all">All 10</button>
      <button aria-pressed="false" data-filter="urgent">Urgent — publish first</button>
      <button aria-pressed="false" data-filter="evergreen">Evergreen</button>
      <button aria-pressed="false" data-filter="direct">Direct bridge only</button>
    </div>

    <!-- 1 -->
    <article class="topic" data-cat="urgent direct"><div class="topic-head"><div class="num">1</div><div><h3>The Car Ride Home: What Did the Doctor Actually Say?</h3><div class="tags"><span class="tag urgent">Urgent · Publish #1</span><span class="tag direct">Direct bridge</span></div></div></div>
      <div class="q"><b>Exact caregiver question</b>“We just left the appointment — what did the doctor actually say, what changed, and what do I do first?”</div>
      <div class="grid2"><div><h4>Why it's a gap</h4><p>Blogs say “take notes.” None of the big sites owns the replay-the-visit workflow. Families remember phrases — “watch for falls,” “follow up in six months” — not decisions, reasons, or next steps (MySageBeam).</p></div><div><h4>Your angle</h4><p>Your core story: a plan that made sense in the exam room turning fuzzy by the time it has to be acted on at home. Pilot theme: summaries being understandable.</p></div></div>
      <div class="bridge"><h4>How RemiMinderAI bridges it — directly</h4><p>Record the visit (with consent) → plain-language summary to re-read. Vox reads it aloud — useful in the car, or for a parent who won't read a screen. Share it with family the same day.</p></div>
      <p class="limit"><strong>Limit to state:</strong> It does not interpret what the advice means medically. That question still goes to the clinician.</p>
      <p class="src">Evidence: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC539473/">Kessels (2003)</a> · <a href="https://www.mysagebeam.com/resources/doctor-visit-summary-template-for-aging-parents">MySageBeam template</a> · <a href="https://www.pharelo.com/blog/how-to-remember-what-the-doctor-said">Pharelo — “It's not a memory problem. It's a situation problem.”</a></p>
    </article>

    <!-- 2 -->
    <article class="topic" data-cat="urgent"><div class="topic-head"><div class="num">2</div><div><h3>The First Two Weeks After Discharge: A Day-by-Day Information Checklist</h3><div class="tags"><span class="tag urgent">Urgent · Publish #2</span><span class="tag">Partial bridge</span></div></div></div>
      <div class="q"><b>Exact caregiver question</b>“Mum just came home — what do I need to get right in the first 48 hours, and what changes in week two?”</div>
      <div class="grid2"><div><h4>Why it's a gap</h4><p>The checklist is saturated. The <em>information</em> version isn't: re-reading discharge papers at the kitchen table, reconciling the new med list against bottles at home, knowing who to call. “Almost no one warns you” how hard the first two weeks are (Seniors Safety Advice).</p></div><div><h4>Your angle</h4><p>Your mother's two knee replacements — discharged with a few papers and a portal with almost nothing. Write the <em>papers</em> story, not the wound story.</p></div></div>
      <div class="bridge"><h4>How RemiMinderAI bridges it — partially</h4><p>Scan discharge papers / prescriptions into one place; one written summary as the shared plan; voice reminders for follow-up and new medication times; share so whoever is on duty works from the same plan.</p></div>
      <p class="limit"><strong>Plainly not bridged:</strong> It does not call the doctor/hospital, monitor warning signs, triage symptoms, or integrate with an EHR. Tell readers to call the number on the discharge papers / 911 for anything urgent — not the app.</p>
      <p class="src">Evidence: <a href="https://seniorsafetyadvice.com/caring-for-parent-after-hospital-discharge/">Seniors Safety Advice</a> · <a href="https://dailycaring.com/4-essential-hospital-discharge-facts-that-caregivers-must-know/">DailyCaring discharge facts</a> · Secondary only: Stacker/QMedic reports ~35.6% have a PCP follow-up within two weeks — <a href="https://stacker.com/stories/medical-care/first-30-days-home-day-day-guide-families-caring-parent-after-hospital">verify against primary source before quoting</a>.</p>
    </article>

    <!-- 3 -->
    <article class="topic" data-cat="urgent direct"><div class="topic-head"><div class="num">3</div><div><h3>The Doctor Changed a Medication. Now What? (Before the Next Dose)</h3><div class="tags"><span class="tag urgent">Urgent</span><span class="tag direct">Direct for capture + routine</span></div></div></div>
      <div class="q"><b>Exact caregiver question</b>“Which pills started, stopped, or changed dose at this visit — and which bottle in the house is now wrong?”</div>
      <div class="grid2"><div><h4>Why it's a gap</h4><p>Every guide says “keep one list.” The night-one reconciliation — new list vs. old bottles vs. discharge list — is where it breaks. VNS Health: don't leave without an updated list; “it is easy to forget such changes by the time you get home.”</p></div><div><h4>Your angle</h4><p>Your mother saying “I remember everything” yet not recalling a medication change (your 12 Sep 2026 post). Pilot theme: reminders at the right moment.</p></div></div>
      <div class="bridge"><h4>How RemiMinderAI bridges it — directly</h4><p>The recording/summary captures exactly what changed and who changed it. Scan the new prescription to check the old bottle against it. Set the new dose time by voice so the routine starts that evening. Share the updated list.</p></div>
      <p class="limit"><strong>Limit to state:</strong> It cannot say whether a change is safe, whether drugs interact, or whether to skip a dose — those go to the doctor/pharmacist.</p>
      <p class="src">Evidence: <a href="https://frontline.vnshealth.org/wp-content/uploads/2018/03/New-York-Amsterdam-News_Medication-Management_3.22.2018.pdf">VNS Health checklist (2018)</a> · <a href="https://quietharborcare.com/medication-management/">Quiet Harbor — date, instructions, who made the change</a></p>
    </article>

    <!-- 4 -->
    <article class="topic" data-cat="evergreen"><div class="topic-head"><div class="num">4</div><div><h3>What to Ask the Doctor When You Don't Yet Know What's Wrong</h3><div class="tags"><span class="tag">Evergreen · Urgent on the day</span><span class="tag">Partial bridge</span></div></div></div>
      <div class="q"><b>Exact caregiver question</b>“It's our first specialist appointment and I don't even know the diagnosis yet — what three questions must I not leave without asking?”</div>
      <div class="grid2"><div><h4>Why it's a gap</h4><p>Question lists assume you know the condition. Pharelo is the rare source for the unknowing first visit: start with “Can you explain, in plain language, what you're evaluating my parent for today?” Fallbacks: most important thing to understand / what to watch for at home / who to call if something changes.</p></div><div><h4>Your angle</h4><p>The person in the room who learned to ask for plain language — and to capture the answers before leaving.</p></div></div>
      <div class="bridge"><h4>How RemiMinderAI bridges it — partially</h4><p>The post supplies the questions; the product preserves the answers. Record (with consent) so the answers sit in a plain-language summary to re-read and share, not reconstructed from memory.</p></div>
      <p class="limit"><strong>Plainly not bridged:</strong> The app does not draft questions, prompt you in the room, or call the clinic afterwards. Also cover recording consent itself — Rev reports 63% of providers in one study hesitated over legal liability; attribute it as Rev's reported study, not settled prevalence, and advise asking first with a script.</p>
      <p class="src">Evidence: <a href="https://www.pharelo.com/blog/questions-to-ask-at-aging-parent-specialist-appointment">Pharelo specialist questions</a> · <a href="https://www.rev.com/blog/how-to-record-and-transcribe-doctor-visits-with-an-app">Rev on recording consent</a> · <a href="https://www.presentcare.app/can-i-record-my-doctor-visit/">PresentCare / NIA</a></p>
    </article>

    <!-- 5 -->
    <article class="topic" data-cat="evergreen direct"><div class="topic-head"><div class="num">5</div><div><h3>The Portal Is Empty: What to Do When There's No After-Visit Summary</h3><div class="tags"><span class="tag">Evergreen</span><span class="tag direct">Direct bridge</span></div></div></div>
      <div class="q"><b>Exact caregiver question</b>“The portal shows the visit but no summary, no notes, almost nothing — where is the information, and what do I ask for?”</div>
      <div class="grid2"><div><h4>Why it's a gap</h4><p>No big caregiver blog owns this standalone. A missing portal document doesn't mean it wasn't created — names vary (visit / clinical / encounter summary) by system (CareDoctor). At home it often doesn't line up: a test with no explanation, a “2–4 week” follow-up nobody recalls hearing (Dr Fierson).</p></div><div><h4>Your angle</h4><p>Your strongest founder fit after #1 — you lived the empty portal with your mother's knee care and your father's care in India. A “find it / get it / clarify it” post.</p></div></div>
      <div class="bridge"><h4>How RemiMinderAI bridges it — directly</h4><p>Because it does <strong>not</strong> integrate with any EHR, it doesn't depend on the portal at all: the family creates its own record by recording the visit (with consent) and scanning paper summaries/prescriptions the same day.</p></div>
      <p class="limit"><strong>Limit to state:</strong> It cannot pull anything from the portal automatically or retrieve a summary the clinic never posted. Still tell readers to ask the clinic for the written summary and name the exact missing item.</p>
      <p class="src">Evidence: <a href="https://www.caredoctor.com/locate-missing-after-visit-summary-patient-portal/">CareDoctor</a> · <a href="https://drfierson.com/an-after-visit-summary-is-missing-something-how-to-ask-for-clarification/">Dr Fierson</a></p>
    </article>

    <!-- 6 -->
    <article class="topic" data-cat="evergreen direct"><div class="topic-head"><div class="num">6</div><div><h3>The Sibling Update: One Message, After Every Visit, That Everyone Trusts</h3><div class="tags"><span class="tag">Evergreen · Publish early</span><span class="tag direct">Direct for facts</span></div></div></div>
      <div class="q"><b>Exact caregiver question</b>“How do I tell my siblings what changed so we all work from the same facts — without five different versions?”</div>
      <div class="grid2"><div><h4>Why it's a gap</h4><p>Generic advice stops at “keep everyone informed.” Thine (Dec 2026) is the exception: one channel, one sender, fixed format — what happened / what changed / what's next / what help is needed — and notes parents tell different children different things. Daughterhood calls sibling conflict the most painful part of caregiving.</p></div><div><h4>Your angle</h4><p>The sibling coordinating across distance. Give the exact 4-line format and a script for the first family call. Pilot theme: sharing feeling simple.</p></div></div>
      <div class="bridge"><h4>How RemiMinderAI bridges it — directly for facts</h4><p>Share the visit's plain-language summary (and scanned documents) so every sibling reads the same account — quoting the doctor, not one sibling's memory — instead of group-chat fragments.</p></div>
      <p class="limit"><strong>Plainly not bridged:</strong> No outbound calls, no task assignment, no mediation. Separate “shared facts” (product) from “shared decisions” (family conversation).</p>
      <p class="src">Evidence: <a href="https://www.thine.com/guides/share-care-updates-siblings">Thine sibling updates</a> · <a href="https://daughterhood.org/blog/6-must-know-tips-for-making-hard-decisions/">Daughterhood on hard decisions</a> · <a href="https://keepmd.org/caring-for-aging-parents/">KeepMD handoff routine</a></p>
    </article>

    <!-- 7 -->
    <article class="topic" data-cat="evergreen direct"><div class="topic-head"><div class="num">7</div><div><h3>Caring for Dad in India from the US: What I Do When I Can't Be in the Room</h3><div class="tags"><span class="tag">Evergreen · Most differentiating</span><span class="tag direct">Direct · Cross-border</span></div></div></div>
      <div class="q"><b>Exact caregiver question</b>“My father is in India and I'm in the US — how do I know what actually happened at his visit, and what do I do at 2 a.m. when the phone rings?”</div>
      <div class="grid2"><div><h4>Why it's a gap</h4><p>Big US brands frame long-distance domestically. The India/US version — 9.5–13.5-hour time gap, 17-hour minimum flights, parents who “consistently underestimate or underreport” (IndiaRoots), the “fine phone call phenomenon” (Grace Counselling) — lives only on NRI/clinical blogs.</p></div><div><h4>Your angle</h4><p>The post only you can write: coordinating your father's Parkinson's and cognitive-decline care in India from the US, while caring for your mother in California. Reaches the Indian-diaspora caregiver audience directly.</p></div></div>
      <div class="bridge"><h4>How RemiMinderAI bridges it — directly</h4><p>A family member in India can record the visit (with consent) in Hindi, Bangla, Tamil, Gujarati or Punjabi (plus the other 5 languages) and share the plain-language summary with you in the US — no reconstructing from a late-night call. Vox reads summaries aloud; voice reminders cover meds/appointments.</p></div>
      <p class="limit"><strong>Limits to state plainly:</strong> Voice commands are English only. No outbound calls to doctor/hospital/local caregiver. No Indian or US EHR integration. It cannot solve time-zone emergencies, travel, or the need for a trusted person on the ground.</p>
      <p class="src">Evidence: <a href="https://cms.indiaroots.org/managing-elderly-parents-in-india-from-the-usa/">IndiaRoots NRI guide</a> · <a href="https://www.gracecounsellingandtherapy.in/blog/remote-caregiving-aging-parents-india-nri/">Grace Counselling</a> · <a href="https://themovingmountains.com/2026/01/23/she-was-raising-kids-while-traveling-non-stop-to-care-for-her-parents-its-not-uncommon/">Moving Mountains (23 Jan 2026)</a> · <a href="https://www.saaplyglobal.com/founderjourneys-paramita-malakar-remiminderai">Saaply founder profile</a></p>
    </article>

    <!-- 8 -->
    <article class="topic" data-cat="evergreen"><div class="topic-head"><div class="num">8</div><div><h3>After a Parkinson's / Cognitive-Decline Diagnosis: What to Write Down in the First Weeks</h3><div class="tags"><span class="tag">Evergreen · Sensitive</span><span class="tag">Partial bridge</span></div></div></div>
      <div class="q"><b>Exact caregiver question</b>“Dad has Parkinson's and his thinking is changing — what should we track, what should we ask at the next visit, and what do we do first?”</div>
      <div class="grid2"><div><h4>Why it's a gap</h4><p>Parkinson's Foundation: mild cognitive changes may be present at diagnosis, and “the doctor is often as hesitant to address this subject as the person with PD is to ask about it” — families often have to initiate it, with dated examples. No founder-voice post exists on tracking change over weeks as a family job.</p></div><div><h4>Your angle</h4><p>Your father's Parkinson's + cognitive decline, coordinated from abroad. Write about noticing, dating and reporting change — never diagnosing it.</p></div></div>
      <div class="bridge"><h4>How RemiMinderAI bridges it — partially</h4><p>Record each visit (with consent) so dated examples and the clinician's answers accumulate as plain-language summaries in one place; scan prescriptions/labs; share with family; voice reminders for follow-ups and medication times.</p></div>
      <p class="limit"><strong>Plainly not bridged:</strong> No diagnosis/medical advice, no cognition assessment, no judgement on whether a change is Parkinson's-related or something else (infection, drug effect, sleep). Every “what does this change mean?” goes to the care team. HelpDementia's 50–80% Parkinson's-dementia figure is that source's estimate citing Alzheimer's Association — attribute it, don't use it as medical advice.</p>
      <p class="src">Evidence: <a href="https://www.parkinson.org/understanding-parkinsons/non-movement-symptoms/cognitive">Parkinson's Foundation — Cognitive Changes</a> · <a href="https://helpdementia.com/parkinsons-disease-dementia-support-questions-to-ask-after-a-new-diagnosis/">HelpDementia post-diagnosis questions</a></p>
    </article>

    <!-- 9 -->
    <article class="topic" data-cat="evergreen"><div class="topic-head"><div class="num">9</div><div><h3>The Lab Result Just Landed in the Portal. What Do I Ask Before I Worry?</h3><div class="tags"><span class="tag">Evergreen</span><span class="tag">Partial — organisation only</span></div></div></div>
      <div class="q"><b>Exact caregiver question</b>“A lab result is flagged / a prescription is hard to read — what does this paper actually say I should do, and who do I ask?”</div>
      <div class="grid2"><div><h4>Why it's a gap</h4><p>OSF HealthCare's guidance is essentially “wait for the doctor and don't Google it.” No major caregiver blog gives a what-to-ask-about-this-flag workflow for the caregiver holding the paper.</p></div><div><h4>Your angle</h4><p>The “few papers” problem inverted — now too many papers in too many places. Founder as organiser, not interpreter. Core of the post: three questions for the ordering clinician/pharmacist — which line answers my question? what was this test ordered to find? who will contact me, and when?</p></div></div>
      <div class="bridge"><h4>How RemiMinderAI bridges it — partially</h4><p>Scan lab and prescription documents so they sit in one place alongside the visit summary that gives them context — what the test was for, what the clinician said to do next. Vox can read the summary aloud.</p></div>
      <p class="limit"><strong>Plainly not bridged:</strong> Scanning is not explaining. No diagnosis/medical advice; it cannot say whether a flagged value matters or what to do next.</p>
      <p class="src">Evidence: <a href="https://newsroom.osfhealthcare.org/understanding-your-medical-results/">OSF HealthCare</a> · <a href="https://www.questality.com/learn/how-to-read-lab-results">Questality lab decoder</a> · <a href="https://drfierson.com/test-results-and-medicine-questions/">Dr Fierson — test results &amp; medicine questions</a></p>
    </article>

    <!-- 10 -->
    <article class="topic" data-cat="evergreen"><div class="topic-head"><div class="num">10</div><div><h3>The First Month in Assisted Living: Handing the New Team the Right Information</h3><div class="tags"><span class="tag">Evergreen</span><span class="tag">Weakest bridge — say so</span></div></div></div>
      <div class="q"><b>Exact caregiver question</b>“Mum just moved into assisted living — what does the new care team actually need from us in the first two weeks, and how do we stay in the loop?”</div>
      <div class="grid2"><div><h4>Why it's a gap</h4><p>Guides cover emotional adjustment well (distress is normal, usually improving in 2–4 weeks — Arbor, HelloDanny). Thin on the information handoff: the care-plan meeting (in California, required before admission or within two weeks — Title 22 §87467, via Hamssallc), the medication list handed over in person, what to share when a parent can't report reliably.</p></div><div><h4>Your angle</h4><p>The daughter handing over — not a facility expert. Don't give legal/facility advice beyond “ask for a copy of the written care record.” A natural sequel to #2 and #6.</p></div></div>
      <div class="bridge"><h4>How RemiMinderAI bridges it — weakest in the list</h4><p>Share one plain-language summary + scanned medication list/prescriptions with family, so whoever attends the care-plan meeting brings the same record; voice reminders for the meeting and follow-ups.</p></div>
      <p class="limit"><strong>What it cannot do:</strong> No outbound calls to the facility, no EHR/facility-system integration, no automatic record transfer, no monitoring in the facility. Publish this for positioning completeness — its value is the handoff checklist and family-update rhythm, not the product.</p>
      <p class="src">Evidence: <a href="https://www.arborcompany.com/locations/illinois/highland-park/blog/what-to-expect-in-your-parents-first-30-days-at-assisted-living">Arbor — first 30 days</a> · <a href="https://hellodanny.co/guides/care-placement-decisions/moving-parent-into-care-transition/">HelloDanny</a> · <a href="https://www.hamssallc.com/guides/first-month-in-assisted-living/">Hamssallc — first month</a></p>
    </article>
  </section>

  <section>
    <div class="sec-head"><h2>Publishing order</h2><p>Lead with the visit-recap + discharge pair that match “the moment caregiving starts.” Put the differentiating India post third. End with the weakest product bridge.</p></div>
    <div class="order">
      <span>1 · Car ride home</span><i>→</i><span>2 · First 2 weeks</span><i>→</i><span>7 · Dad in India</span><i>→</i><span>3 · Medication change</span><i>→</i><span>6 · Sibling update</span><i>→</i><span>5 · Empty portal</span><i>→</i><span>4 · What to ask</span><i>→</i><span>9 · Lab result</span><i>→</i><span>8 · Parkinson's</span><i>→</i><span>10 · Assisted living</span>
    </div>
    <p class="note">Your positioning line for the series, from your live homepage (verified 9 Dec 2026): “For the week caregiving starts. When a parent comes home from the hospital or gets a diagnosis, RemiMinderAI records the doctor visit, writes down what was said in plain language, and lets you share the summary and reminders with your family.” — <a href="https://www.remiminderai.com/">remiminderai.com</a></p>
  </section>

  <section>
    <div class="two">
      <div class="avoid"><h3 style="font-size:19px;margin-bottom:8px">Deliberately not recommended</h3><ul>
        <li>Another generic discharge checklist</li>
        <li>Another “10 tips for new caregivers” / burnout / self-care list — CAN, FCA, Daughterhood and DailyCaring already own these</li>
        <li>Any post giving medical advice, interpreting labs, or judging safety (driving, living alone, wound care)</li>
        <li>A repeat of the trust-before-technology post</li>
      </ul><p style="font-size:14px;color:var(--muted)">Keep every post in the safe lane: lived, non-clinical, information-work. Clinical questions appear only as questions to put to the clinician/pharmacist.</p></div>
      <div class="panel"><h3>Best founder-fit, in one line</h3><p style="font-size:15px;margin:0">What you did when the papers were few and the portal was empty; what you wish you'd recorded at the visit; how you coordinate your father's care from the US; what your mother forgetting a medication change taught you. Also useful context: Family Caregiver Alliance's <a href="https://www.caregiver.org/resource/caregiving-101-being-caregiver/">Caregiving 101</a> notes “the first stages of caregiving are the most challenging… when you are least informed about what's needed” — exactly the reader these 10 posts are for.</p></div>
    </div>
  </section>

  <section>
    <div class="sec-head"><h2>Open questions — read before you quote anything</h2></div>
    <ul class="caveats">
      <li><strong>No search-volume claim:</strong> No Google Trends / keyword-volume data was found in this research. Ranking is by gap + founder fit, not measured search demand. Don't claim any topic is “most searched.”</li>
      <li><strong>Reddit wording is second-hand:</strong> r/CaregiverSupport could not be read directly on 9 Dec 2026 (blocked by a “Prove your humanity” / reCAPTCHA challenge, not solved). Community phrasing here comes from indexed secondary sources.</li>
      <li><strong>Pilot numbers:</strong> “Five families, six-week pilot” comes from your brief only — no independent source verified it.</li>
      <li><strong>Secondary figures:</strong> The ~35.6% two-week follow-up figure (Stacker/QMedic) and Rev's 63% provider-hesitancy figure (single study, via Rev) must be attributed as above and checked against primary sources before quoting in a post.</li>
      <li><strong>Wellthy / Cariloop blogs:</strong> “No blog found” means not found in search on 9 Dec 2026 — not proven not to exist.</li>
      <li><strong>Pricing in secondary profiles</strong> (e.g. Saaply) was not independently verified and is not used here.</li>
    </ul>
  </section>

  <footer>
    <h3 style="font-size:16px;color:var(--ink);margin-bottom:10px">Key sources</h3>
    <ul class="sources">
      <li><a href="https://www.remiminderai.com/">RemiMinderAI homepage</a> — positioning, capabilities, disclaimer (verified live)</li>
      <li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC539473/">Kessels (2003), J R Soc Med</a></li>
      <li><a href="https://www.aarp.org/press/releases/2025-07-24-new-report-reveals-crisis-point-for-americas-63-million-family-caregivers.html">AARP/NAC Caregiving in the U.S. 2025</a></li>
      <li><a href="https://www.caregiver.org/resource/caregiving-101-being-caregiver/">Family Caregiver Alliance — Caregiving 101</a></li>
      <li><a href="https://www.caregiveraction.org/new-caregiver-tips/">Caregiver Action Network — New caregiver tips</a></li>
      <li><a href="https://dailycaring.com/">DailyCaring</a> (verified live) &amp; <a href="https://dailycaring.com/4-essential-hospital-discharge-facts-that-caregivers-must-know/">discharge facts</a></li>
      <li><a href="https://www.aarp.org/content/dam/aarp/ppi/2021/07/planning-for-discharge.pdf">AARP discharge guide (PDF)</a></li>
      <li><a href="https://www.govinfo.gov/content/pkg/GOVPUB-HE20_3850-PURL-gpo85686/pdf/GOVPUB-HE20_3850-PURL-gpo85686.pdf">NIA Long-Distance Caregiving (PDF)</a></li>
      <li><a href="https://seniorthrive.com/blog/why-eaps-fall-short-elder-care-caregiver-benefits-compared">SeniorThrive — Wellthy/Cariloop comparison</a></li>
      <li><a href="https://prostatecancer.net/living/understanding-doctor-jargon">ProstateCancer.net — doctor jargon / journal</a></li>
    </ul>
    <p style="margin-top:16px">Research date: 9 Dec 2026. All sources above were read that day; “verified live” means fetched directly, others via search index. Product bridges use only the capabilities and limits listed in the “What RemiMinderAI does / does not do” box.</p>
  </footer>
`;

export default function CaregiverBlogTopics() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;

    const onClick = (event) => {
      const button = event.target.closest(".filters button");
      if (!button || !root.contains(button)) return;
      const buttons = root.querySelectorAll(".filters button");
      const topics = root.querySelectorAll(".topic");
      buttons.forEach((item) => item.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");
      const filter = button.getAttribute("data-filter");
      topics.forEach((topic) => {
        if (filter === "all") {
          topic.classList.remove("hidden");
          return;
        }
        const cats = (topic.getAttribute("data-cat") || "").split(" ");
        topic.classList.toggle("hidden", cats.indexOf(filter) === -1);
      });
    };

    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }, []);

  return (
    <div
      ref={ref}
      className={styles.root}
      data-testid="caregiver-topics"
      dangerouslySetInnerHTML={{ __html: CAREGIVER_TOPICS_HTML }}
    />
  );
}
