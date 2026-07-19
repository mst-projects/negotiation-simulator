# Decision Log

This is an append-only record. New decisions may supersede earlier ones, but
earlier entries remain for traceability.

## D-001 — Position the product as decision support

- Date: 2026-07-18
- Status: Accepted

### Decision

Describe the product as a negotiation scenario simulator and decision-support
workspace, not as a system that predicts the actual legal outcome.

### Reason

The model can expose assumptions and plausible branches but cannot establish the
future. Scenario framing is more honest, more useful to a lawyer, and easier to
demonstrate safely.

## D-002 — Make downstream consequences the differentiator

- Date: 2026-07-18
- Status: Accepted

### Decision

The primary experience will compare what may happen *after* different messages
are sent. Drafting the immediate reply is an input to the simulation, not the
whole product.

### Reason

Reply drafting alone is widely available. Strategy comparison, counterparty
simulation, turning-point analysis, and human approval create a distinct and
coherent workflow.

## D-003 — Target Work & Productivity

- Date: 2026-07-18
- Status: Accepted

### Decision

Submit to the OpenAI Build Week **Work & Productivity** track.

### Reason

The primary audience is a professional team and the demonstrated value is faster,
more structured negotiation preparation.

## D-004 — Use fictional data and require human approval

- Date: 2026-07-18
- Status: Accepted

### Decision

Use fictional matters in development and the demo. Do not send messages
automatically; require a lawyer to review and approve the final text.

### Reason

This keeps the MVP testable without exposing client information and makes the
human accountability boundary visible.

## D-005 — Require specification approval before implementation

- Date: 2026-07-18
- Status: Accepted

### Decision

Do not begin application implementation until the product owner has answered the
material product, feature, simulation, UI, data-handling, and demo questions. Use
those answers to write a detailed specification, then obtain approval of that
specification before implementation.

### Reason

The product owner asked for consequential choices to be confirmed individually
instead of being inferred during implementation. A reviewed specification will
become the source of truth for the MVP.

## D-006 — Serve dispute parties, not lawyers

- Date: 2026-07-18
- Status: Accepted; supersedes the customer assumptions in D-001, D-003, and D-004

### Decision

The primary customers are companies and individuals directly facing an actual
dispute. The product is designed by a lawyer and informed by legal negotiation
experience, but lawyers are not the target customer. Human review remains
required, but that reviewer is the user rather than necessarily a lawyer.

### Reason

This reflects the product owner's intended audience. The product's purpose is to
give dispute parties a way to explore possible negotiation paths before they act,
including people and organizations that may not have immediate access to a
lawyer's strategic review.

## D-007 — Demonstrate a tenant security-deposit dispute

- Date: 2026-07-18
- Status: Accepted

### Decision

The MVP and hackathon demo will center on an individual former tenant whose
property manager claims excessive move-out deductions and refuses to return most
of the security deposit.

### Reason

The scenario is broadly understandable, has concrete financial and emotional
stakes, and often falls into the access-to-justice gap where full legal
representation may be uneconomic. It naturally supports evidence, competing
strategies, concessions, and visibly different negotiation paths.

## D-008 — Keep the hackathon scenario jurisdiction-neutral

- Date: 2026-07-18
- Status: Accepted

### Decision

Use a fictional, English-language rental setting without identifying a governing
country or territory. The MVP will not determine legal rights, validate claims,
or predict court outcomes.

### Reason

A jurisdiction-neutral scenario is understandable to a global judging audience
and lets the MVP demonstrate negotiation simulation without presenting generic
model output as reliable local legal advice.

## D-009 — Make multi-move rollout precede the user's decision

- Date: 2026-07-18
- Status: Accepted

### Decision

Do not present a single next-message recommendation as the product's endpoint.
Simulate several subsequent negotiation moves and let the user decide what to do
now after reviewing the resulting trajectory.

### Reason

This is the core product value and differentiates the simulator from ordinary AI
advice or drafting tools. The product owner also identifies an important market
hypothesis: as real parties increasingly consult AI, simulated AI responses may
become more relevant to the mechanisms shaping real negotiations. Predictive
accuracy remains a hypothesis to test, not a claim to present as established.

## D-010 — Re-simulate downstream paths after user edits

- Date: 2026-07-18
- Status: Accepted

### Decision

Allow the user to edit the user's own response at a simulated turn. Recompute the
negotiation after that turn and show how the counterparty response, later moves,
risks, and projected outcome change.

### Reason

The intended experience is an interactive negotiation laboratory. The user
learns by changing an actual decision variable and observing its downstream
effect, rather than passively reading static AI advice.

## D-011 — Explore goal-directed response search

- Date: 2026-07-18
- Status: Desired; pending detailed outcome definition and MVP feasibility

### Direction

Let the user define a desired outcome first, generate different present-response
candidates, simulate each forward, and rank them by fit with the desired outcome.

### Boundary

Treat this as search and comparison under explicit assumptions, not as a promise
that a selected input will cause the desired result.

## D-012 — Use a free-text outcome and keep the UI minimal

- Date: 2026-07-18
- Status: Accepted

### Decision

Let the user describe the ideal outcome in a single free-text field. Keep the
application as simple as possible and avoid exposing separate controls for
amount, timing, relationship preservation, escalation tolerance, or other
criteria.

The system may extract such criteria internally to evaluate simulated paths, but
the user's original words remain the governing expression of the goal.

### Reason

People facing a dispute should not need to learn a negotiation framework or
configure a complex model before receiving value. The main experience is editing
a response and seeing the future path change.

## D-013 — Start with two required inputs

- Date: 2026-07-18
- Status: Accepted for the MVP; revisit after testing

### Decision

Require only “What is happening?” and “What outcome do you want?” on the initial
screen. Both are free text. Generate the first proposed response from those
inputs, then let the user edit that response for subsequent simulations.

### Reason

This is the smallest input surface that captures the dispute and the user's goal.
It preserves the simple experience while leaving the model responsible for
deriving negotiation structure behind the interface.

## D-014 — Show one projected path at a time

- Date: 2026-07-18
- Status: Accepted

### Decision

Display one primary projected negotiation path rather than several simultaneous
branches. The user explores a different path by editing the user's response and
re-simulating. After an edit, show a compact comparison with the prior outcome.

### Reason

This keeps the application visually simple and makes the input-to-outcome change
the central interaction. A branching tree would add interface complexity before
the core experience has been validated.

## D-015 — Simulate three exchanges

- Date: 2026-07-18
- Status: Accepted

### Decision

The primary projected path contains six messages: three from the user side and
three from the counterparty, beginning with the user's current response. Present
a concise projected outcome after the sixth message.

### Reason

Three exchanges are enough to show compounding negotiation effects while keeping
the timeline readable within the hackathon's sub-three-minute demo.

## D-016 — Make every user-side simulated message editable

- Date: 2026-07-18
- Status: Accepted

### Decision

Allow the user to edit any of the three user-side messages. Counterparty messages
remain model-generated and read-only. Re-simulate only the downstream portion
after the edited point.

### Reason

This preserves the simple conversation interface while letting the user test a
decision at different stages of the projected negotiation.

## D-017 — Use a concise qualitative outcome summary

- Date: 2026-07-18
- Status: Accepted

### Decision

End the path with “Projected outcome” and “Fit with your goal.” After an edit,
also show “What changed.” Keep each concise and use a qualitative goal-fit label
with a short reason. Do not show an unsupported probability or precise score.

### Reason

These elements make the effect of an edit visible while keeping the interface
simple and avoiding false precision about an unvalidated forecast.

## D-018 — Search three response candidates behind the simple UI

- Date: 2026-07-18
- Status: Accepted; resolves D-011 for the MVP

### Decision

For the initial simulation, generate three materially different present-response
candidates internally. Simulate each for three exchanges, compare the resulting
paths with the user's free-text goal, and display only the best-fitting response
and path.

### Reason

This implements goal-directed response search without adding a candidate picker,
score table, or other visible configuration to the minimal interface.

## D-019 — Make the MVP English-only

- Date: 2026-07-18
- Status: Accepted

### Decision

Use English for all MVP interface copy, sample inputs, generated negotiation
content, and outcome summaries. Do not implement language switching.

### Reason

The demo uses a jurisdiction-neutral English-language case and is presented to a
global hackathon audience. Localization would add scope without strengthening the
core interaction.

## D-020 — Use a centered single-column workspace

- Date: 2026-07-18
- Status: Accepted

### Decision

Build one centered, single-column page. The initial two-field form transitions on
the same page to the goal, six-message vertical timeline, and outcome summary.
Edit user messages inline. Exclude navigation, sidebars, charts, and case lists.

### Reason

The linear layout mirrors the user's task, keeps attention on the changing
negotiation, and supports a clear sub-three-minute demonstration.

## D-021 — Explain the simulation work during loading

- Date: 2026-07-18
- Status: Accepted

### Decision

Show four restrained progress messages: understand the dispute, draft three
responses, simulate three exchanges, and compare outcomes with the goal. Avoid a
bare spinner and avoid complex animation.

### Reason

The internal search may take time. Clear status reduces uncertainty for the user
and makes the non-trivial simulation process legible during the demo.

## D-022 — Use a restrained futuristic dark visual system

- Date: 2026-07-18
- Status: Accepted

### Decision

Use a near-black midnight-blue background, translucent panels, cyan and
soft-violet accents, high-contrast text, and restrained illumination for progress
and regenerated content. Avoid loud neon, heavy 3D, and distracting animation.

### Reason

The visual system should express that the product explores future negotiation
paths while remaining calm, credible, simple, and readable.

## D-023 — Do not persist dispute data in the MVP

- Date: 2026-07-18
- Status: Accepted

### Decision

Do not add accounts, case history, or a database. Keep inputs and results only in
the current page state and clear them on refresh or a new simulation. Disclose
that input is sent to the OpenAI API. Use fictional demo data.

### Reason

Persistence is unnecessary for the core demonstration and creates avoidable
privacy and product scope for sensitive dispute information.

## D-024 — Use two concise, non-blocking safety notices

- Date: 2026-07-18
- Status: Accepted

### Decision

Put one short notice below the initial action stating that the output is an
AI-generated scenario, not legal advice or a prediction, and warning against
highly sensitive input. Put a second notice after the outcome about assumptions,
varying local law, and seeking qualified advice for rights, deadlines, or
high-stakes decisions. Do not use a modal acknowledgement.

### Reason

The boundaries must be visible to a non-lawyer user without making the simple
interaction feel like a legal document or obstructing the demonstration.

## D-025 — Submit to Apps for Your Life

- Date: 2026-07-18
- Status: Accepted; supersedes D-003

### Decision

Submit the project to the OpenAI Build Week **Apps for Your Life** track, not
**Work & Productivity**.

### Reason

The confirmed MVP serves an individual dealing with an everyday apartment-rental
dispute. Its core impact is consumer decision support and access to negotiation
rehearsal, which aligns more directly with the life-app category.

## D-026 — Use Negotiation Simulator as the product name

- Date: 2026-07-18
- Status: Accepted

### Decision

Use **Negotiation Simulator** as the product name in the MVP, specification,
demo, repository, and hackathon submission.

### Reason

The direct name makes the core function immediately understandable to users and
judges. Distinctive brand naming is not required for the MVP.

## D-027 — Accept one optional supporting document

- Date: 2026-07-18
- Status: Accepted

### Decision

Allow one optional PDF, DOCX, or TXT attachment, with a 10 MB application limit.
Do not create a document library or application-side persistence. Bundle a short
fictional English residential lease as a PDF for the demo.

### Reason

Contracts and supporting documents materially shape negotiation choices. One
optional file demonstrates grounded simulation while preserving the two required
text inputs and minimal interface. The narrower application limit controls
latency and token use below the provider's larger published limit.

## D-028 — Fix the fictional rental case facts

- Date: 2026-07-18
- Status: Accepted

### Decision

Use the approved Jordan Lee versus Northstar Property Management deposit dispute,
including the $2,400 deposit, $1,900 in disputed deductions, $500 proposed refund,
move-in photographs, cleaning receipt, missing itemized invoices, relevant
fictional lease concepts, and a goal of at least $1,800 within two weeks without
formal proceedings.

### Reason

A fixed scenario aligns the sample document, prompts, expected simulations,
tests, screenshots, and demo narration.

## D-029 — Load the complete demo case with one secondary action

- Date: 2026-07-18
- Status: Accepted

### Decision

Add “Load sample rental dispute” to populate the current situation, desired
outcome, and bundled lease PDF. Keep it visually secondary to “Simulate the
negotiation.”

### Reason

Judges and users can reach the complete grounded simulation quickly without
adding a separate sample gallery or onboarding flow.

## D-030 — Re-run the full search after a goal edit

- Date: 2026-07-18
- Status: Accepted

### Decision

Keep “Your goal” editable in the result screen. When it changes, generate three
new current-response candidates, simulate them, compare them against the new
goal, and replace the complete displayed path.

### Reason

The product is goal-conditioned. A different desired outcome can change the best
present message and every downstream move, not only the outcome label.

## D-031 — Edit case details by returning to the initial form

- Date: 2026-07-18
- Status: Accepted

### Decision

Add a small “Edit case” action to return to the initial form with values and
attachment retained. After changes, replace the full simulation. Do not add a
separate case-editing panel to the result state.

### Reason

Users need to correct facts and documents, but keeping that editing in the
existing form protects the single-column result experience.

## D-032 — Copy only the present response

- Date: 2026-07-18
- Status: Accepted

### Decision

Place “Copy response” on the first user-side message only. Do not place it on
future simulated user messages and do not implement automatic sending.

### Reason

This makes the simulation actionable while preserving the distinction between
the user's present decision and hypothetical future messages, with the human
remaining responsible for transmission.

## D-033 — Build a responsive web application

- Date: 2026-07-18
- Status: Accepted

### Decision

Build a browser application, optimize the hackathon demo for desktop, and make
the same single-column flow responsive at mobile widths. Do not build a native or
separate mobile application.

### Reason

The consumer use case should remain usable on a phone, while one responsive
implementation preserves the MVP scope and supports a clear desktop demo.

## D-034 — Use Next.js and deploy to Vercel

- Date: 2026-07-18
- Status: Accepted

### Decision

Implement the responsive web application with Next.js and deploy it to Vercel.
Keep the OpenAI API key in a server-side Vercel environment variable and call the
OpenAI API only from server code.

### Reason

This is the product owner's selected framework and hosting platform and supports
both a public judge-ready URL and documented local execution.

## D-035 — Lower the attachment limit to 4 MB for Vercel

- Date: 2026-07-18
- Status: Accepted; supersedes the 10 MB limit in D-027

### Decision

Keep one PDF, DOCX, or TXT attachment but limit it to 4 MB. Submit it as raw
multipart form data to a Next.js route handler and process it server-side without
application storage.

### Reason

Vercel Functions currently limit request and response bodies to 4.5 MB. The
smaller application limit leaves space for multipart overhead and text fields
while preserving the simple direct-processing architecture.

## D-036 — Use the current Tailwind CSS v4.3 release line

- Date: 2026-07-18
- Status: Accepted

### Decision

Style the Next.js application with Tailwind CSS v4.3. At implementation time,
install the latest stable 4.3.x packages and commit the package-manager lockfile
so the deployed build uses a reproducible version. Follow Tailwind's official
Next.js setup with `@tailwindcss/postcss` and the Tailwind v4 CSS import.

### Reason

The product owner explicitly requested the new Tailwind CSS version. The v4.3
release line is current and its official Next.js guide provides a direct,
supported PostCSS integration.

## D-037 — Use pnpm for package management

- Date: 2026-07-18
- Status: Accepted

### Decision

Use pnpm 10 for dependency installation and project scripts. Commit
`pnpm-lock.yaml` and declare the package-manager version in `package.json` so
local and Vercel builds resolve the same dependency graph.

### Reason

The product owner explicitly selected pnpm. It provides reproducible installs
and is supported by the selected Next.js and Vercel workflow.

## D-038 — Fail visibly when the OpenAI API key is unavailable

- Date: 2026-07-18
- Status: Accepted

### Decision

Do not substitute a hard-coded negotiation result when `OPENAI_API_KEY` is
missing or a provider request fails. Preserve the user's inputs and show a clear,
retryable configuration or simulation error. Use mocked model responses only in
automated tests.

### Reason

The hackathon project must demonstrate a genuine OpenAI-powered workflow. A
silent runtime fallback could make a deterministic fixture look like a live
simulation and would undermine the product's uncertainty disclosures.

## D-039 — Tune GPT-5.6 reasoning effort to low after live testing

- Date: 2026-07-18
- Status: Accepted; refines the initial moderate-effort target in the approved
  specification

### Decision

Keep `gpt-5.6` for every model stage but use `low` reasoning effort and instruct
the drafting and simulation stages to produce concise, realistic negotiation
messages. Preserve the separate three-candidate, three-simulation architecture.

### Reason

The first representative PDF-backed run completed correctly but took 101
seconds; live downstream re-simulation took 35.9 seconds and goal reframing took
95 seconds. These exceeded the MVP targets. The tasks rely on strict context
separation and structured outputs more than extended hidden reasoning, so
reducing reasoning effort is the narrowest performance adjustment that preserves
the product method.

## D-040 — Use stage-specific reasoning effort

- Date: 2026-07-18
- Status: Accepted; supersedes D-039's uniform low-effort setting

### Decision

Use `low` reasoning effort for document-backed case understanding and `minimal`
effort for candidate drafting, goal-blind future simulation, continuation, and
path evaluation. Keep the concise message guidance and all structured-output
validation.

### Reason

The uniform low-effort initial run preserved strong output quality and reduced
latency from 101 seconds to 91.8 seconds, but remained well above the 45-second
target. Document interpretation benefits most from the remaining reasoning
budget; the later stages operate on an already structured neutral context and
can be constrained directly through schemas and prompts.

## D-041 — Keep exact candidate drafting at low effort

- Date: 2026-07-18
- Status: Accepted; refines D-040 after failure testing

### Decision

Use `low` effort for both document understanding and the exactly-three-candidate
drafting stages. Use `minimal` only for goal-blind path simulation,
continuation, selection, and reevaluation, where the input is already structured.

### Reason

The first D-040 live run reached candidate drafting quickly but failed to return
valid structured candidates after the single permitted retry. Restoring only
that stage to low effort is narrower than reverting all performance work and
keeps invalid model output from reaching the client.

## D-042 — Keep all complex message-generation stages at low effort

- Date: 2026-07-18
- Status: Accepted; supersedes D-040 and D-041 for complex output stages

### Decision

Use `low` effort for case understanding, three-candidate drafting, six-message
path generation, and downstream continuation. Reserve `minimal` only for the
small selection and outcome-reevaluation schemas.

### Reason

After candidate drafting was restored to low, a live run reached the simulation
stage but at least one of the three complex six-message outputs failed validation
at minimal effort. The uniform low run had already completed with strong output
quality. Reliability of a complete path takes precedence over the aspirational
latency target; simple evaluator outputs remain suitable for minimal effort.

## D-043 — Use low reasoning effort for every stage

- Date: 2026-07-18
- Status: Accepted; supersedes D-040 through D-042

### Decision

Use `low` reasoning effort uniformly for document understanding, candidate
drafting, path generation, continuation, selection, and reevaluation. Keep the
concise-message prompts and one structured-output retry.

### Reason

Minimal effort failed validation in three different roles during representative
live tests: exact candidate drafting, a complex six-message path, and finally the
small selection schema after all prior stages succeeded. Uniform low effort is
the only tuned configuration that completed the complete PDF-backed pipeline
with a valid result. Predictable completion is more important than meeting the
aspirational latency target.

## D-044 — Require Vercel Fluid Compute and use a 180-second route duration

- Date: 2026-07-18
- Status: Accepted

### Decision

Export `maxDuration = 180` from all three Next.js simulation routes and verify
that Fluid Compute is enabled on the Vercel project during deployment.

### Reason

Representative successful runs took up to 101 seconds. A 120-second ceiling
leaves too little room for provider variability. Current Vercel documentation
lists a 300-second default and maximum for Hobby Functions with Fluid Compute,
while legacy Hobby limits may be lower. The 180-second cap fits the Fluid limit,
prevents indefinite invocations, and provides a practical safety margin.

## D-045 — Replace the futuristic dark theme with a restrained legal-tech system

- Date: 2026-07-18
- Status: Accepted; supersedes D-022

### Decision

Use a light, warm-neutral canvas; dark ink typography; a single deep-green
accent; thin neutral borders; generous spacing; and restrained editorial
headings. Remove the neon cyan/violet pairing, background grid, glow, glass
effects, decorative AI iconography, and continuous loading animation. Keep the
approved single-column interaction and all product behavior unchanged.

Legora and Harvey are visual-direction references for simplicity and legal-tech
credibility, not templates to reproduce. Do not copy either company's identity
or trade dress.

### Reason

The implemented futuristic treatment felt visually noisy and did not convey the
simple, trustworthy legal-tech character requested by the product owner. A
quieter document-like system puts attention on the dispute, proposed messages,
and outcome while preserving a contemporary product feel.

## D-046 — Protect the deployed judge demo with one shared access code

- Date: 2026-07-19
- Status: Accepted

### Decision

Add optional application-level access protection controlled by a server-only
`DEMO_ACCESS_CODE` environment variable. When configured, show one minimal
review-code screen and require a valid derived `HttpOnly` cookie for the page and
all three GPT-5.6 routes. Keep protection disabled when the variable is absent so
local setup remains unchanged.

Store only a SHA-256-derived token in the cookie, compare submitted codes and
tokens in constant time, use `Secure` cookies in production, and share the
actual code only through private Devpost testing instructions. Do not add
accounts or persistence.

### Reason

The hackathon deployment must remain available to judges through the judging
period, but an unrestricted public endpoint would allow third parties to consume
the product owner's OpenAI API credits. A shared high-entropy review code is the
smallest control that protects the costly model routes without expanding the MVP
into an authentication product.

## D-047 — Publish the repository under the MIT License

- Date: 2026-07-19
- Status: Accepted

### Decision

Publish the hackathon repository publicly under the MIT License. Use
“Negotiation Simulator contributors” as the copyright holder label and keep all
runtime secrets, Vercel project metadata, and the shared judge-access code out of
the repository.

### Reason

The official submission rules allow a public repository when it carries a
relevant open-source licence. Public access gives judges the lowest-friction way
to inspect the architecture, dated decision history, tests, and Build Week
commits while the deployed GPT-5.6 routes remain protected separately.
