# Progress Log

## 2026-07-18

### Completed

- Confirmed the core concept with the project owner: simulate a negotiation over
  multiple AI turns using the lawyer's policy and the counterparty's message.
- Reviewed the published OpenAI Build Week overview, requirements, deadline, and
  judging criteria.
- Selected Work & Productivity as the target track.
- Created the product brief, hackathon checklist, decision log, and durable
  record-keeping instructions.
- Defined the safety boundary: scenario support, fictional demo data, and lawyer
  approval rather than autonomous legal advice or outcome prediction.

### Next

- Confirm the target negotiation scenario and primary demo user.
- Confirm the input, simulation, output, UI, and data-handling requirements one
  topic at a time.
- Write and obtain approval for a detailed MVP specification.
- Choose the implementation architecture only after specification approval.

### Verification

- Documentation files created and cross-linked from `README.md`.
- No application code existed before this entry.

### Process update

- Application implementation is paused by agreement until detailed requirements
  have been confirmed and the resulting specification has been approved.
- Began product discovery with explicit, unapproved hypotheses for the customer,
  underlying problem, impact chain, and candidate success measures.
- Corrected the customer definition after product-owner review: the target is
  companies and individuals directly facing disputes, not lawyers. Updated the
  working agreement, brief, README, hackathon fit, and discovery record.
- Recorded an apartment rental dispute as the leading, unapproved demo scenario;
  identified a move-out security-deposit dispute as the strongest concrete
  candidate and flagged the resulting hackathon-track question.
- Received approval for the demo scenario: an individual former tenant contests
  excessive move-out deductions and seeks return of a security deposit from a
  property manager.
- Confirmed a jurisdiction-neutral, fictional English-language setting. The MVP
  will compare negotiation paths without determining legal rights or court
  outcomes.
- Confirmed the core mechanism: simulate several moves before the user makes the
  present decision. Recorded the AI-mediated-negotiation thesis separately as a
  testable market hypothesis rather than a proven prediction claim.
- Confirmed interactive re-simulation when the user edits a proposed response.
  Recorded goal-directed response search as a desired capability pending the
  definition of an ideal outcome and an MVP feasibility decision.
- Confirmed a single free-text field for the desired outcome and a minimal UI;
  outcome criteria may be structured internally without adding visible controls.
- Confirmed two required initial inputs for the MVP: current situation and desired
  outcome. The generated user response becomes editable after simulation.
- Confirmed one primary negotiation path at a time, with alternatives explored
  by editing and a compact before/after outcome comparison.
- Confirmed a three-exchange, six-message simulation horizon followed by a
  concise projected-outcome summary.
- Confirmed that all three user-side messages are editable and that only the path
  after the edited turn is regenerated.
- Confirmed a concise qualitative outcome summary: projected outcome, fit with
  the user's goal, and an edit delta; no unsupported probability or score.
- Confirmed goal-directed internal search: generate three response candidates,
  simulate each, compare against the free-text goal, and show one best-fitting
  path.
- Confirmed an English-only MVP with no localization controls.
- Confirmed a centered, single-column, one-page layout with inline editing and no
  navigation, sidebar, charts, or case list.
- Confirmed a four-stage, text-first loading state that communicates the internal
  candidate search and simulation process.
- Received visual-direction feedback: move from a purely warm editorial style to
  a restrained futuristic aesthetic; exact palette remains to be approved.
- Approved a restrained futuristic dark visual system with midnight blue,
  translucent panels, cyan/soft-violet accents, and subtle motion cues.
- Confirmed no accounts, history, or database for the MVP; state remains only in
  the current page and the demo uses fictional data.
- Confirmed two concise, non-blocking safety notices at input and outcome; no
  disclaimer modal.
- Changed the selected OpenAI Build Week track from Work & Productivity to Apps
  for Your Life after the individual renter use case was approved.
- Confirmed Negotiation Simulator as the MVP and submission product name.
- Added a requested optional supporting-document upload and sample lease to
  discovery. Verified official Responses API support for PDF, DOCX, and text file
  inputs; exact MVP formats and size limit remain to be approved.
- Approved one optional PDF, DOCX, or TXT attachment up to 10 MB and a bundled
  fictional English lease PDF; artifact creation remains after specification
  approval.
- Approved the complete fictional demo facts for Jordan Lee versus Northstar
  Property Management, including amounts, evidence, lease concepts, and goal.
- Approved a secondary sample-loading action that fills both inputs and attaches
  the sample lease PDF.
- Confirmed that the free-text goal remains editable in results and that changing
  it reruns the complete candidate search and projected path.
- Confirmed an Edit case action that returns to the populated initial form and
  fully regenerates after situation or attachment changes.
- Confirmed Copy response on the present reply only, with no copy actions on
  future simulated replies and no automatic sending.
- Confirmed a responsive web application: desktop-optimized for the demo and
  usable on mobile without a separate native experience.
- Confirmed Next.js and Vercel. Official Vercel documentation revealed a 4.5 MB
  function-body limit that conflicts with the previously approved 10 MB file
  limit; a 4 MB MVP limit is awaiting approval.
- Approved a 4 MB attachment limit, resolving the Vercel Functions request-body
  constraint without adding storage infrastructure.
- Created version 0.1 of the detailed product and technical specification for
  product-owner review. No application implementation has begun.
- Updated the specification to version 0.2 after approving Tailwind CSS v4.3,
  with the official Next.js PostCSS integration and reproducible lockfile policy.
  No application implementation has begun.
- Received final product-owner approval for the detailed specification and
  authorized implementation. Updated the specification to version 0.3 and
  recorded pnpm 10 as the package manager before creating application code.
- Created the Next.js 16.2.10 application with TypeScript strict mode, pnpm, and
  Tailwind CSS 4.3.3 using the official v4 PostCSS integration.
- Implemented the server-only Responses API pipeline: neutral case analysis,
  three goal-conditioned reply candidates, three parallel goal-blind future
  simulations, and plausibility-first path selection. All model output is
  validated with Zod and every model request uses `store: false`.
- Implemented separate downstream re-simulation and desired-goal reframing
  routes with streaming NDJSON progress events tied to real pipeline stages.
- Implemented the approved one-column English interface, sample-case loader,
  4 MB PDF/DOCX/TXT upload, four-stage loading view, six-message result path,
  editable user turns, goal editing, current-response copy, outcome fit, and
  safety notices.
- Generated a polished, fictional two-page residential lease PDF and bundled it
  with the sample loader. Rendered both pages to PNG and visually verified that
  text, tables, signatures, warnings, headers, and footers have no clipping or
  overlap; text extraction also confirmed the expected case terms.
- Added automated validation, streaming, pipeline-boundary, and UI tests. Final
  verification: TypeScript passed, ESLint passed with no warnings, 10 tests
  passed, and the Next.js production build completed successfully.
- Verified local HTTP responses for the home page and bundled PDF. Verified that
  an API request without `OPENAI_API_KEY` emits a real `understand` progress
  event followed by a safe `configuration_error`; no fabricated result is used.
- The in-app browser was unavailable in this session, so interactive browser
  screenshot review could not be completed. Result-screen behavior was instead
  exercised with component-level streamed-response tests. A live OpenAI model
  call remains pending API-key configuration, and deployment remains pending
  explicit product-owner authorization.
- After the product owner configured `OPENAI_API_KEY`, restarted the development
  server with `.env.local` loaded and completed a live, PDF-backed simulation
  using the fictional rental case. The response emitted `understand`, `draft`,
  `simulate`, and `compare` in order, returned no error event, produced exactly
  six correctly alternating messages with editable user turns 1/3/5, identified
  three candidates tested, and reported `gpt-5.6` as the model. Vercel deployment
  remains pending explicit authorization.
- Completed live verification of the two edit flows. Turn-1 re-simulation
  emitted only `simulate` and `compare`, preserved the edited reply exactly,
  returned six messages, one candidate tested, and a non-empty `whatChanged` in
  35.9 seconds. Goal reframing emitted `draft`, `simulate`, and `compare`,
  preserved the new goal, extracted five criteria, tested three candidates, and
  returned a non-empty `whatChanged` in 95 seconds. Neither run returned an
  error event.
- Recorded D-039 and changed GPT-5.6 reasoning effort from moderate to low after
  the three live workflows exceeded the MVP latency targets. Added concise
  message-length guidance without changing the goal-blind simulation boundary.
- Re-ran the complete PDF-backed pipeline at uniform low effort. It returned all
  four stages, three candidates, six valid messages, no error, and concise
  107-132 word messages in 91.8 seconds, compared with 101 seconds at moderate
  effort. Recorded D-040 and moved the already-structured downstream stages to
  minimal effort while retaining low effort for document understanding.
- The first D-040 run used minimal effort for candidate drafting and returned a
  safe `simulation_failed` event at that stage after the structured output could
  not be validated. No partial path reached the client. Recorded D-041 and
  restored exact-three-candidate drafting to low effort while retaining minimal
  effort only for the already-structured simulation and comparison stages.
- The D-041 live run restored drafting and reached `simulate`, but a minimal-
  effort complex path failed validation and the app again returned only a safe
  error. Recorded D-042: all complex message-array stages now use low effort;
  only the small selection and reevaluation schemas use minimal effort.
- The D-042 live run completed understanding, drafting, and all simulations but
  failed validation at the minimal-effort selection stage after 70.6 seconds.
  Recorded D-043 and restored uniform low reasoning effort, matching the only
  tuned configuration that completed the full live PDF-backed workflow. The
  uniform-low reference run completed in 91.8 seconds with valid, concise output.
- Verified current Vercel duration documentation after live timing tests.
  Recorded D-044 and raised all simulation routes from 120 to 180 seconds, with
  Vercel Fluid Compute now an explicit deployment prerequisite.
- Replaced the dark futuristic interface after product-owner review. The new
  system uses a warm light canvas, ink typography, a restrained deep-green
  accent, a single consolidated form surface, simpler progress treatment, and
  quieter result cards. Removed the background grid, glows, glass effects,
  cyan/violet styling, and decorative AI spark icon without changing the user
  flow or simulation behavior. Recorded the superseding decision as D-045 and
  updated the approved specification to version 0.4.
- Re-verified the official Devpost submission rules on 2026-07-19. Confirmed the
  July 21 at 5:00 PM Pacific deadline, public sub-three-minute YouTube demo with
  English audio covering both Codex and GPT-5.6, repository and README
  requirements, `/feedback` Session ID, English-material requirement, and free
  judge access through August 5 at 5:00 PM Pacific.
- Added a copy-ready English Devpost submission draft and a timed 2:45 demo
  script. Expanded the README with the required Codex collaboration, human
  decision, GPT-5.6 architecture, and live model-tuning explanation. The
  remaining submission dependencies are deployment/repository/video URLs,
  screenshots, licence or private-sharing choice, and the `/feedback` Session
  ID.
- Ran a fresh production-mode GPT-5.6 simulation using only the bundled
  fictional dispute and lease. Verified the completed six-message path and
  outcome visually, then captured clean submission assets without development
  tooling: a sample-filled input screen, 1440 × 900 result view, full-path
  result, and 1200 × 630 thumbnail. The remaining submission dependencies are
  deployment/repository/video URLs, licence or private-sharing choice, and the
  `/feedback` Session ID.
- Added the approved shared judge-access gate and updated the specification to
  version 0.5. Protection is enabled only when `DEMO_ACCESS_CODE` is configured;
  the submitted code is checked through a same-origin server route, only a
  derived token is stored in an `HttpOnly` cookie, and all three GPT-5.6 routes
  reject unauthenticated requests before model work. Added unit and component
  coverage, bringing the suite to 17 passing tests.
- Created and linked the Vercel project
  `mstprojects-projects/negotiation-simulator`, registered encrypted production
  values for `OPENAI_API_KEY` and `DEMO_ACCESS_CODE`, and deployed the protected
  production alias at <https://negotiation-simulator-sable.vercel.app>.
- Verified the public deployment end to end: page and lease returned `200`, an
  unauthenticated direct simulation request returned `401`, the review code
  opened the app, the one-click sample attached the fictional lease, and a live
  GPT-5.6 run completed all four stages with six messages and a projected
  outcome in approximately 63 seconds. The review code is intentionally absent
  from repository files and must be shared only in private testing instructions.
- Approved public repository distribution under the MIT License and recorded the
  choice as D-047. Added the standard MIT text, package metadata, and README
  notice, then reauthenticated GitHub CLI as `mst-projects`. Created and pushed
  the public repository at
  <https://github.com/mst-projects/negotiation-simulator>; GitHub reports it as
  public and recognises the repository licence as MIT.
