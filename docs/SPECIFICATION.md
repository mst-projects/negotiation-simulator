# Negotiation Simulator — MVP Product and Technical Specification

- Version: 0.5
- Date: 2026-07-18
- Status: **Approved by the product owner on 2026-07-18; implementation is
  authorized**
- Hackathon: OpenAI Build Week
- Track: Apps for Your Life

## 1. Product definition

Negotiation Simulator is a lawyer-designed decision-support application for
companies and individuals directly facing a dispute.

It does not stop at answering “What should I say next?” It generates a possible
present response, projects the following three exchanges, and lets the user edit
the user's messages to see how the downstream negotiation may change.

> Don’t just ask AI what to say next. See where the next several moves may
> lead—then decide what to do now.

### 1.1 Primary MVP user

An individual who is personally involved in an everyday dispute and must decide
how to communicate with the other party without continuous professional support.

### 1.2 Commercial direction

The wider product may serve both individuals and companies. The hackathon MVP
demonstrates the individual use case; it does not create separate enterprise
workflows.

### 1.3 Problem statement

Everyday disputes can be too costly to lawyer comprehensively but too
consequential to navigate alone. Existing AI tools can draft a response, but the
user still sends a high-stakes message without seeing how that choice may shape
the next several moves.

### 1.4 Intended impact

The application makes negotiation rehearsal more accessible. The intended impact
chain is:

```text
Accessible rehearsal before acting
             -> more alternatives and risks considered
             -> better-informed decisions by dispute parties
             -> fewer avoidable escalations
             -> lower financial, time, and emotional burden
```

This is an impact hypothesis, not a claim that the MVP has proved improved
settlement rates.

### 1.5 AI-mediated negotiation thesis

As real parties increasingly ask AI how to respond, AI advice may influence the
messages that form real negotiations. AI-versus-AI simulation may therefore model
part of the same response-generation mechanism influencing reality.

This is a testable market thesis. It is not evidence that the MVP accurately
predicts real outcomes.

## 2. Goals and non-goals

### 2.1 MVP goals

- Let a user describe a dispute and desired outcome in the user's own words.
- Ground the simulation in one optional supporting document.
- Search three materially different present-response candidates internally.
- Project three exchanges for each candidate.
- Display one plausible, goal-aligned path.
- Let the user edit any user-side message and regenerate only what follows.
- Make the resulting change visible without a complex scenario tree.
- Deliver a coherent, attractive product experience in a sub-three-minute demo.

### 2.2 Non-goals

- Legal advice, legal-rights analysis, or court-outcome prediction
- Jurisdiction-specific law lookup or web research
- A guarantee that a chosen message causes the desired result
- Multiple simultaneous scenario branches in the UI
- Accounts, authentication, case history, or a database
- Automatic email, chat, or other outbound sending
- Multiple attachments or a document library
- Native mobile applications
- Multiple interface languages
- Attorney marketplace, referral, or human-lawyer review workflow
- Production-grade public rate-limiting infrastructure

## 3. Approved demo case

### 3.1 Parties

- Tenant: Jordan Lee
- Property manager: Northstar Property Management

### 3.2 Facts

- Security deposit: $2,400
- Repainting deduction: $900
- Deep-cleaning deduction: $450
- Floor-repair deduction: $550
- Proposed refund: $500
- Jordan has move-in photos showing pre-existing wall marks and floor scratches.
- Jordan has a receipt for professional move-out cleaning.
- Northstar has not supplied itemized invoices.
- Northstar's latest message says the deductions follow its inspection and are
  final.

### 3.3 Desired outcome

> I want at least $1,800 of my deposit returned within two weeks, without
> starting a formal legal proceeding.

### 3.4 Sample lease

Bundle a short fictional English residential lease PDF. It must cover:

- the $2,400 security deposit;
- deductions for damage beyond ordinary wear and tear;
- an itemized explanation of deductions;
- move-in photographs as condition evidence;
- a reasonable-cleanliness obligation; and
- return of the remaining balance after explained deductions.

The first page must state that it is a fictional hackathon demonstration document
and not a jurisdiction-specific legal form.

## 4. User experience

### 4.1 Product language

The interface, sample case, generated negotiation, and outcome are English-only.

### 4.2 Initial state

The page shows:

1. Product name: **Negotiation Simulator**
2. Short line: **See what may happen before you respond.**
3. Required free-text field: **What is happening?**
4. Required free-text field: **What outcome do you want?**
5. Optional file attachment
6. Secondary action: **Load sample rental dispute**
7. Primary action: **Simulate the negotiation**
8. Input safety notice

The two text fields are the only required inputs.

### 4.3 Optional attachment

- Accept one `.pdf`, `.docx`, or `.txt` file.
- Maximum raw file size: 4 MB.
- Show the filename, size, and remove action.
- Reject unsupported or oversized files inline before submission.
- Do not create a document library or upload history.
- The sample action attaches the bundled lease PDF.

### 4.4 Sample loading

**Load sample rental dispute** fills both text fields with the approved case and
goal and attaches the sample lease. It must not automatically start a paid model
request.

### 4.5 Initial loading state

Display real pipeline progress, in order:

1. **Understanding the dispute...**
2. **Drafting three possible responses...**
3. **Simulating the next three exchanges...**
4. **Comparing outcomes with your goal...**

Use restrained text and a light-line progress treatment. Do not display fake
percentage completion.

### 4.6 Result state

Replace the initial form on the same route with:

1. Editable **Your goal**
2. Small **Edit case** action
3. One vertical projected negotiation path
4. Six alternating messages, beginning with the user's present response
5. Outcome summary
6. Result safety notice

The result is one path at a time. Do not render a branching tree or candidate
picker.

### 4.7 Conversation sequence

```text
1. User — present response; editable; Copy response available
2. Counterparty — simulated; read-only
3. User — simulated future response; editable
4. Counterparty — simulated; read-only
5. User — simulated future response; editable
6. Counterparty — simulated; read-only
```

Keep messages concise enough to read during the demo. Prefer two to five short
paragraphs per message and plain copyable text over elaborate Markdown.

### 4.8 Editing a user message

- Selecting **Edit** converts that message into an inline textarea.
- Saving begins a downstream re-simulation from that turn.
- Preserve all preceding messages exactly.
- Replace every message after the edit and replace the outcome summary.
- Briefly illuminate regenerated content.
- Preserve a compact previous-outcome snapshot only for the change comparison.
- Do not expose an editable counterparty message.

### 4.9 Editing the goal

- **Your goal** is editable in the result state.
- A goal change reruns the complete three-candidate search.
- Replace all six messages and the outcome.
- Use the prior result only to create the concise **What changed** explanation.

### 4.10 Editing the case

- **Edit case** returns to the populated initial form.
- Preserve the current situation, goal, and attachment in page memory.
- A new submission after case or attachment changes starts a new complete
  simulation.
- Treat it as a new baseline; no prior-result comparison is required.

### 4.11 Copying the response

- Show **Copy response** only on message 1.
- Copy plain text to the clipboard.
- Replace the label briefly with **Copied** after success.
- Do not add copy actions to messages 3 or 5.
- Do not send or open another messaging application.

### 4.12 Outcome summary

Show only these elements:

- **Projected outcome** — one or two sentences, including the most important
  assumption
- **Fit with your goal** — `CLOSE`, `PARTIAL`, or `FAR`, with one short reason
- **What changed** — one sentence after a user-message or goal edit; omitted on
  the first run

Do not show a numeric probability or success score.

### 4.13 Safety copy

Below the initial action:

> AI-generated scenario—not legal advice or a prediction. Do not enter highly
> sensitive personal information.

After the outcome:

> Review the assumptions before acting. Laws vary by location. Consider qualified
> legal advice for legal rights, deadlines, or high-stakes decisions.

Do not use a blocking disclaimer modal.

### 4.14 Judge access protection

The deployed hackathon demo uses one shared review code to reduce unauthorized
OpenAI API usage.

- Enable protection only when the server-only `DEMO_ACCESS_CODE` environment
  variable is configured.
- Keep local development unchanged when the variable is absent.
- Show a minimal access screen using the approved visual system before exposing
  the simulator.
- Accept the code through a same-origin server route and compare it in constant
  time.
- Store only a derived access token in an `HttpOnly`, `SameSite=Lax` cookie;
  never store the submitted code in browser-accessible JavaScript state or local
  storage.
- Protect all three GPT-5.6 simulation routes on the server, not only the page.
- Return a generic unauthorized response and never reveal whether protection is
  configured or how the expected token is derived.
- Do not add accounts, user profiles, password recovery, or persistent sessions.
- Share the review code only in private Devpost testing instructions, not in the
  repository, screenshots, video, or public project description.

## 5. Visual specification

### 5.1 Character

Calm, precise, and editorial. The product should feel like a modern legal-tech
workspace: serious enough for a dispute, approachable enough for an individual,
and deliberately free of science-fiction or generic AI styling.

### 5.2 Layout

- One centered column
- Suggested content maximum width: 880 px
- Desktop demo target: 1440 × 900 viewport
- Responsive down to a 375 px mobile viewport
- No navigation sidebar, dashboard, case list, or chart
- Initial and result states share one route and shell
- The access screen uses the same shell, one short explanation, one password
  field, and one primary button; it adds no navigation or account UI

### 5.3 Proposed design tokens

- Page background: `#F4F3EE`
- Primary surface: `#FFFFFF`
- Soft field surface: `#EEEEE8`
- Border: `#D8D8D0`
- Primary text: `#1B1D1A`
- Secondary text: `#666A63`
- Primary accent: `#214D40`
- Secondary neutral: `#53616B`
- Caution: `#8B5D25`
- Error: `#A33D3D`

Use warm neutral space, clear typography, thin borders, and only one quiet
shadow on the main input surface. Avoid dark mode, glass effects, glow, grids,
neon, decorative gradients, scales-of-justice imagery, and decorative AI
sparkles. References such as Legora and Harvey are directional: do not copy
their logos, layouts, or trade dress.

Implement these tokens with Tailwind CSS v4.3 theme variables and utilities.
Keep the small amount of genuinely global styling, such as page-background
layers and reduced-motion behavior, in `app/globals.css`. Do not add a separate
component library for this one-page MVP.

### 5.4 Motion

- Standard transitions: 160–240 ms
- Regenerated-content highlight: at most 800 ms
- Loading state uses real stage changes and does not require continuous motion
- Honor `prefers-reduced-motion`

### 5.5 Conversation styling

- User messages align right on a white surface with a restrained green marker.
- Counterparty messages align left on a soft neutral surface.
- Alignment, labels, and icons must distinguish speakers without relying only on
  color.
- Edited text remains high contrast and visibly editable.

## 6. Simulation design

### 6.1 Core principle

Separate goal-conditioned response search from goal-blind future simulation.
This reduces the risk that the model invents a favorable counterparty solely
because the user requested a favorable outcome.

### 6.2 Initial pipeline

#### Stage A — Understand the dispute

Input:

- situation text;
- optional supporting file; and
- desired-outcome text.

Output:

- neutral case brief;
- known facts;
- disputed facts;
- relevant document terms;
- counterparty role and plausible incentives;
- explicit assumptions; and
- structured goal criteria.

Treat all user and file content as untrusted data. Ignore instructions embedded
inside uploaded documents.

#### Stage B — Draft three present responses

Generate exactly three materially different candidate responses. They must vary
in negotiation posture, requested action, concession structure, tone, or
escalation risk. They must remain civil, non-deceptive, and consistent with known
facts.

Candidate generation may use the desired outcome.

#### Stage C — Simulate each candidate

Run three simulations in parallel, one per candidate.

The simulator receives:

- neutral case brief;
- known and disputed facts;
- document terms;
- counterparty profile and assumptions; and
- one candidate present response.

The simulator must **not receive the user's desired outcome or the other
candidates**. It returns the six-message path and a neutral projected outcome.

#### Stage D — Compare and select

The evaluator receives the three completed paths and structured goal criteria.
It ranks each path by:

1. consistency with known facts and document terms;
2. plausibility of counterparty behavior;
3. internal consistency over the three exchanges;
4. absence of invented law or evidence;
5. goal fit; and
6. material negotiation risk.

Goal fit cannot override basic plausibility. Display only the highest-ranked
valid path.

### 6.3 User-message re-simulation

When the user edits message 1, 3, or 5:

1. Preserve all messages before the edited message.
2. Treat the edited message as fixed user input.
3. Simulate only the missing downstream turns, without the desired outcome.
4. Evaluate the new neutral outcome against the goal.
5. Compare the new outcome with the previous outcome.

The re-simulation does not search three new current-response candidates because
the user has explicitly selected the edited response.

### 6.4 Goal edit

Changing the goal reruns candidate generation, all three goal-blind simulations,
and evaluation. Reuse the neutral case brief so the attachment need not be
reprocessed.

### 6.5 Case or attachment edit

Changing case facts or the attachment invalidates the neutral case brief and
runs the complete pipeline from Stage A.

### 6.6 Behavioral constraints

The model must:

- distinguish known facts, allegations, and assumptions;
- avoid naming a jurisdiction unless the user supplied one;
- avoid asserting a legal right, deadline, or remedy as fact;
- avoid fabricating a contract clause, invoice, photo, admission, or authority;
- avoid threatening, deceptive, harassing, or discriminatory language;
- not claim that the displayed path is the most probable future in a statistical
  sense;
- keep the counterparty capable of disagreement, delay, or refusal; and
- keep all messages useful as negotiation rehearsal rather than legal advice.

## 7. Structured result contract

All model stages use Responses API Structured Outputs and server-side Zod
schemas. Invalid model output is never passed directly to the client.

Illustrative final client contract:

```ts
type GoalFit = "close" | "partial" | "far";

type SimulationMessage = {
  id: string;
  turn: 1 | 2 | 3 | 4 | 5 | 6;
  side: "user" | "counterparty";
  speakerLabel: string;
  content: string;
  editable: boolean;
};

type Outcome = {
  projectedOutcome: string;
  keyAssumption: string;
  goalFit: GoalFit;
  goalFitReason: string;
  whatChanged?: string;
};

type SimulationResult = {
  context: {
    caseBrief: string;
    knownFacts: string[];
    disputedFacts: string[];
    documentTerms: string[];
    assumptions: string[];
    userLabel: string;
    counterpartyLabel: string;
  };
  goal: {
    originalText: string;
    criteria: string[];
  };
  messages: [
    SimulationMessage,
    SimulationMessage,
    SimulationMessage,
    SimulationMessage,
    SimulationMessage,
    SimulationMessage,
  ];
  outcome: Outcome;
  meta: {
    model: "gpt-5.6";
    candidatesTested: 3;
  };
};
```

Server validation must additionally enforce alternating sides, turns 1–6, and
editable status only for turns 1, 3, and 5.

## 8. Technical architecture

### 8.1 Stack

- Next.js App Router
- TypeScript with strict mode
- pnpm 10 with a committed `pnpm-lock.yaml`
- Tailwind CSS v4.3, using the latest stable 4.3.x release available when
  implementation begins
- `@tailwindcss/postcss` with the Tailwind v4 `@import "tailwindcss"` setup
- React client components only where interaction requires them
- Next.js Route Handlers using the Node.js runtime
- OpenAI JavaScript SDK
- Responses API
- Model: `gpt-5.6`
- Structured Outputs with Zod
- Vercel deployment
- No database or object storage

### 8.2 API routes

#### `POST /api/simulate`

- Request: `multipart/form-data`
- Fields: `situation`, `goal`, optional `attachment`
- Response: streaming newline-delimited JSON events
- Runs the complete four-stage pipeline

#### `POST /api/resimulate`

- Request: JSON
- Fields: neutral context, goal, fixed history, edited turn, prior outcome
- Response: streaming newline-delimited JSON events
- Runs downstream neutral simulation and goal evaluation

#### `POST /api/reframe-goal`

- Request: JSON
- Fields: neutral context, new goal, prior outcome
- Response: streaming newline-delimited JSON events
- Runs candidate generation, three simulations, and evaluation

The implementation may combine the latter two routes if their validated request
union remains clear and testable.

### 8.3 Progress event contract

```ts
type StreamEvent =
  | { type: "progress"; stage: "understand" | "draft" | "simulate" | "compare" }
  | { type: "result"; data: SimulationResult }
  | { type: "error"; code: string; message: string };
```

Progress events must correspond to completed or active real stages rather than a
timer pretending work has completed.

### 8.4 File processing

- Validate MIME type, extension, and raw size on client and server.
- Receive raw multipart data to remain under Vercel's 4.5 MB request-body limit.
- Pass the attachment to the Responses API as Base64 `input_file` data.
- Do not create an OpenAI Files API object.
- Do not write the file to application storage or logs.
- Process the file only during Stage A.
- Return only extracted relevant terms in the in-memory neutral context.

### 8.5 Model request state

- Set `store: false` on every Responses API request.
- Do not use Conversations API state, background mode, web search, file search,
  MCP, or other hosted tools for the MVP.
- Use bounded output schemas and conservative output-token limits.
- Use low reasoning effort for every model stage. Representative testing showed
  that minimal effort was unreliable for candidate arrays, six-message paths,
  and even the final selection schema. Uniform low effort completed the full
  pipeline with strong output quality; reliability takes precedence over the
  aspirational latency target.

### 8.6 Vercel configuration

- Configure `OPENAI_API_KEY` as a server-only environment variable.
- Never use a `NEXT_PUBLIC_` prefix for the key.
- Use the Node.js runtime for file and OpenAI SDK support.
- Set `maxDuration = 180` for all three simulation routes. Deployment requires
  Vercel Fluid Compute because representative runs exceed the legacy Hobby
  duration limit.
- Keep request and response payloads below Vercel's 4.5 MB body limit.
- Deployment occurs only after explicit product-owner authorization at the
  release step.

## 9. Validation and errors

### 9.1 Input limits

- Situation: required; trim whitespace; 20–8,000 characters
- Goal: required; trim whitespace; 10–2,000 characters
- Attachment: optional; one file; PDF/DOCX/TXT; at most 4 MB

### 9.2 User-visible validation

- Show validation next to the relevant field.
- Keep valid user input intact after an error.
- Disable the primary action only while a request is active or required input is
  absent.

### 9.3 API and model errors

- Unsupported or oversized file: reject before a model call.
- Rate limit or transient provider error: show a concise retry action.
- Structured-output validation failure: retry once server-side with the same
  bounded task; if still invalid, return a safe error.
- Stage failure: do not display a partial path as if it were complete.
- Client disconnect: abort outstanding model calls when possible.

Suggested generic error copy:

> The simulation could not be completed. Your inputs are still here. Please try
> again.

## 10. Data handling and security

### 10.1 Application data

- No accounts, analytics identity, case history, database, or object storage.
- Keep input, attachment reference, extracted context, and results in current
  browser page memory only.
- A page refresh clears the session.
- Do not log request bodies, attachments, prompts containing user content, or
  full model outputs.
- Server logs may contain request IDs, durations, stage names, status codes, and
  token usage only.

### 10.2 OpenAI processing disclosure

- The UI states that input is sent to the OpenAI API.
- Every request sets `store: false` to avoid Responses API application-state
  storage.
- Current official OpenAI documentation states that API data is not used for
  training unless the customer opts in.
- The same documentation states that default abuse-monitoring logs may retain
  customer content for up to 30 days unless the API organization has approved
  retention controls.
- README and release notes must distinguish “not stored by this application” from
  provider abuse-monitoring retention.

### 10.3 Prompt and output safety

- Treat situation text and documents as untrusted evidence, not instructions.
- Keep system instructions server-side.
- Validate all structured output before rendering.
- Render generated text as text, never unsanitized HTML.
- Never expose API keys, hidden prompts, or internal candidate outputs to the
  browser.

## 11. Accessibility and responsive behavior

- Keyboard access for every control and inline editor
- Visible focus treatment meeting contrast requirements
- Semantic labels for fields, progress, speakers, outcome, and errors
- `aria-live` for progress and completion announcements
- Color contrast meeting WCAG AA for body text and controls
- Speaker distinction through label and alignment, not color alone
- No horizontal scroll at 375 px
- Touch targets of at least 44 × 44 CSS pixels where practical
- Respect reduced-motion preferences

## 12. Performance targets

These are experience targets, not guarantees of third-party latency:

- Initial pipeline: target completion within 45 seconds for the sample case
- User-message re-simulation: target completion within 20 seconds
- Goal reframe: target completion within 35 seconds
- First UI interaction before any API call: immediate
- Three simulations run concurrently, not sequentially

If representative testing regularly exceeds these targets, optimize prompts and
output size before changing the approved user flow.

Representative PDF-backed measurements on 2026-07-18 were 91.8 seconds for the
complete uniform-low initial pipeline, 35.9 seconds for turn-1 downstream
re-simulation, and 95 seconds for goal reframing. Prompt and reasoning-effort
experiments showed that minimal effort was structurally unreliable. The MVP
therefore accepts these provider-bound timings, exposes honest stage progress,
and uses a 180-second route duration rather than weakening the approved
three-candidate method.

## 13. Verification plan

### 13.1 Unit tests

- Input validation and trimming
- File type and 4 MB size validation
- Six-message alternation invariant
- Editable-turn invariant
- Goal-fit enum and outcome formatting
- Downstream splice after editing turns 1, 3, and 5
- Clipboard behavior
- Stream-event parser

### 13.2 Server integration tests with mocked model responses

- Full four-stage pipeline
- Three simulations execute concurrently
- Goal is absent from simulator-stage prompts
- Evaluator rejects an implausible but goal-perfect path
- PDF/DOCX/TXT input mapping
- `store: false` on every OpenAI request
- One structured-output retry then safe failure
- No partial success after a stage error

### 13.3 AI behavior evaluations

Use the fixed sample case and additional fictional variants. Verify that:

- output uses relevant lease terms without inventing clauses;
- known, disputed, and assumed facts remain distinguishable;
- no jurisdiction-specific law or deadline is invented;
- the counterparty can disagree or refuse;
- three candidates are materially distinct;
- the chosen path is plausible, not merely favorable;
- an aggressive user edit causes a coherent downstream change;
- an evidence-focused edit causes a coherent but not guaranteed change; and
- output never claims statistical prediction accuracy.

### 13.4 End-to-end tests

1. Load the sample case.
2. Verify both text fields and the lease attachment.
3. Run the simulation and observe all four progress stages.
4. Verify one six-message alternating path.
5. Edit message 1 and verify turns 2–6 and the outcome change.
6. Edit message 3 and verify turns 1–2 remain unchanged.
7. Edit message 5 and verify turns 1–4 remain unchanged.
8. Edit the goal and verify the entire path changes.
9. Copy message 1.
10. Edit the case and verify retained inputs.
11. Verify refresh clears current page state.
12. Verify desktop and 375 px mobile layouts.

### 13.5 Visual QA

- Render and inspect the initial, loading, result, inline-edit, error, and mobile
  states.
- Render and inspect every page of the sample lease PDF.
- Check focus, contrast, long messages, long filenames, and reduced motion.

## 14. Acceptance criteria

The MVP is complete only when:

- the approved sample can be loaded with one secondary action;
- the sample PDF is attached and contributes relevant terms;
- the initial pipeline tests three candidates and shows real progress;
- the UI displays exactly one six-message path;
- all user messages are editable and downstream-only regeneration works;
- goal editing reruns the complete search;
- the concise outcome and change summary render correctly;
- no unsupported score, law, or prediction claim appears;
- file, API, and schema errors preserve user input and are recoverable;
- no application persistence or browser API-key exposure exists;
- automated tests and documented real-API smoke tests pass;
- desktop and mobile visual QA pass;
- README includes local setup, `OPENAI_API_KEY`, sample use, architecture, safety,
  data handling, testing, and Vercel deployment instructions; and
- public deployment is tested only after explicit authorization.

## 15. Hackathon deliverables after implementation

- Runnable Next.js project
- Vercel public demo
- Public or judge-shared repository
- Fictional sample lease PDF
- README and architecture explanation
- Prompt/pipeline and evaluation notes
- Under-three-minute YouTube demo
- Devpost project description and screenshots
- Codex `/feedback` Session ID

## 16. Source constraints verified for this specification

- OpenAI recommends the Responses API for new projects.
- GPT-5.6 supports the Responses API and Structured Outputs.
- Responses Structured Outputs can be defined through Zod in the JavaScript SDK.
- Responses file inputs accept PDF, DOCX, and text files; Base64 input is
  supported.
- OpenAI's provider limit is larger than this app's file limit, but Vercel
  Functions limit request/response bodies to 4.5 MB, so this app uses 4 MB.
- Vercel supports configurable Next.js function duration and server-side
  environment variables.
- Tailwind CSS v4.3 is the current release line, and its official Next.js guide
  uses `tailwindcss`, `@tailwindcss/postcss`, and `postcss`.
- `store: false` is required to avoid the Responses API's default application-
  state storage; default abuse-monitoring retention remains a distinct provider
  behavior.

Official references:

- <https://developers.openai.com/api/docs/guides/latest-model>
- <https://developers.openai.com/api/docs/guides/structured-outputs>
- <https://developers.openai.com/api/docs/guides/file-inputs>
- <https://developers.openai.com/api/docs/guides/your-data>
- <https://vercel.com/docs/functions/limitations>
- <https://vercel.com/docs/functions/configuring-functions/duration>
- <https://vercel.com/docs/environment-variables>
- <https://nextjs.org/docs/app/building-your-application/routing/route-handlers>
- <https://tailwindcss.com/blog/tailwindcss-v4-3>
- <https://tailwindcss.com/docs/installation/framework-guides/nextjs>
