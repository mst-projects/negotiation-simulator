# Devpost Submission Draft

- Project: **Negotiation Simulator**
- Category: **Apps for Your Life**
- Submission language: English
- Status: Copy-ready draft; URLs, licence choice, and Codex `/feedback` Session
  ID remain to be supplied

## Tagline

See where the next message may lead before deciding what to send.

## Short description

Negotiation Simulator helps people facing everyday disputes look beyond the next
message. It uses GPT-5.6 to test three possible replies, simulate each path three
exchanges ahead, and show one plausible outcome that the user can inspect and
change before acting.

## Inspiration

People increasingly ask AI, “What should I say next?” during consequential
disputes. A well-written answer may still be a poor decision if it triggers an
avoidable escalation two messages later. Professional help is often too costly
for an everyday rental, consumer, or small-business disagreement, but the stakes
are too high to communicate blindly.

We wanted to make negotiation rehearsal accessible: not an AI that sends a
message for you, but a simulator that helps you see several possible moves before
you decide.

## What it does

The user describes a dispute, states the outcome they want, and may attach one
supporting PDF, DOCX, or text file. Negotiation Simulator then:

1. builds a neutral structured understanding of the dispute;
2. drafts three materially different replies that account for the user's goal;
3. simulates three future exchanges for each reply without revealing that goal
   to the counterparty simulator;
4. compares the completed paths with the goal; and
5. displays one plausible six-message path and a concise outcome assessment.

The user can edit any user-side message. The app keeps the edit fixed and
regenerates only the later turns, making the effect of a different choice visible.
Changing the desired outcome runs a fresh three-candidate search.

The demonstration uses a fictional dispute in which former tenant Jordan Lee
challenges deductions from a $2,400 security deposit. A bundled fictional lease
grounds the simulation in a document without exposing real client information.

## How we built it

The application is a responsive Next.js 16 and React 19 web app styled with
Tailwind CSS 4.3 and designed for Vercel. Its server-only OpenAI Responses API
pipeline uses GPT-5.6 and Structured Outputs validated with Zod.

The central technical choice is context separation. The desired outcome helps
generate the three present-response candidates, but it is deliberately omitted
from the prompts that simulate the counterparty and future conversation. Only
after each path is complete does a separate evaluator compare the results with
the user's goal. This reduces the risk of manufacturing a favorable future
merely because the user asked for one.

Three simulations run in parallel. Real pipeline stages stream to the interface
as NDJSON progress events. Every model request uses `store: false`; the API key
stays on the server; and the MVP has no account, database, history, application
file storage, or automatic outbound messaging.

## How we used Codex

Codex collaborated across the complete Build Week workflow. It helped structure
product discovery, turn successive decisions into a detailed specification,
scaffold and implement the Next.js application, create the multi-stage GPT-5.6
pipeline and Zod schemas, generate the fictional lease, build automated tests,
run live API experiments, and inspect the responsive interface in a browser.

The human product owner made the key choices: direct dispute parties rather than
lawyers as customers, a rental-deposit demonstration, a scenario-not-advice
safety boundary, goal-blind future simulation, one visible path, no persistence,
and the final restrained legal-tech design. These decisions and changes are
preserved in dated specification, decision, and progress records in the
repository.

Codex was especially useful during model tuning. It ran representative
PDF-backed workflows at different reasoning settings, recorded validation
failures, and helped select the lowest setting that reliably completed every
structured stage rather than optimizing only for latency.

## How we used GPT-5.6

GPT-5.6 is not a decorative chatbot layer; it performs the product's core
reasoning workflow. It interprets free-form dispute facts and a supporting
document, produces exactly three response strategies, simulates future
negotiation paths with controlled context, evaluates goal fit, and regenerates
downstream turns after a user edit. Structured schemas and explicit pipeline
boundaries make those roles testable and keep invalid partial results away from
the user.

## Challenges we ran into

The most difficult problem was preventing the desired result from contaminating
the simulated future. A single prompt could easily invent a cooperative
counterparty because the user wanted a settlement. Separating candidate search,
goal-blind simulation, and final evaluation made the system more honest and
technically interesting.

Latency was the second challenge. A complete run includes document
interpretation, three response candidates, three parallel paths, and final
selection. Live tests showed that overly aggressive reasoning reductions caused
structured-output failures at several different stages. We kept a uniform low
reasoning setting and transparent stage-by-stage progress, prioritizing reliable
completion over a misleadingly fast partial experience.

We also constrained uploads to 4 MB so direct Vercel function requests remain
within platform limits without introducing persistent document storage.

## Accomplishments that we're proud of

- A working, end-to-end multi-agent-style simulation rather than a next-message
  wrapper
- A testable boundary proving that the user's goal is absent from future
  simulation requests
- Editable user turns with downstream-only regeneration
- A complete goal-reframing flow that reruns the three-candidate search
- Structured validation and safe failure behavior at every model boundary
- A polished fictional lease and one-click sample case
- A calm, accessible interface that keeps a complex internal search visually
  simple

## What we learned

Simulation quality depends as much on information boundaries as on prompt
wording. Giving every model every piece of context can make an answer sound
helpful while undermining the credibility of the scenario.

We also learned that lower reasoning effort is not automatically faster in a
useful sense: if a structured stage fails and must retry—or cannot return a
complete path—the apparent saving disappears. Representative end-to-end tests
were more informative than isolated prompt experiments.

## What's next

The next phase would show a small number of meaningfully different paths, add
jurisdiction-aware legal-information boundaries with qualified review, and
evaluate simulations against real anonymized negotiation outcomes. The product
could then learn when its assumptions are reliable and when it should recommend
professional help instead of projecting further.

## Safety and responsible use

The product labels every result as an AI-generated scenario, not legal advice or
a prediction. It does not determine legal rights, estimate court probabilities,
or send messages automatically. Users remain responsible for reviewing every
response, and the interface recommends qualified advice for legal rights,
deadlines, or high-stakes decisions.

## Testing instructions

1. Open
   **[https://negotiation-simulator-sable.vercel.app](https://negotiation-simulator-sable.vercel.app)**.
2. Enter the shared review code supplied in the private testing instructions.
3. Select **Load sample rental dispute**.
4. Confirm that the situation, desired outcome, and fictional lease appear.
5. Select **Simulate the negotiation** and wait for the four real progress
   stages to complete.
6. Review the six-message path and projected outcome.
7. Edit the first user reply, select **Update path**, and verify that only the
   later turns change.
8. Optionally change the desired outcome and select **Rerun toward this goal**.

The initial complete run can take approximately 60–110 seconds. No account is
required; the shared code only protects API usage. Use only the fictional
bundled sample matter.

## Submission fields still required

- Deployed application URL:
  **[https://negotiation-simulator-sable.vercel.app](https://negotiation-simulator-sable.vercel.app)**
- Repository URL:
  **[https://github.com/mst-projects/negotiation-simulator](https://github.com/mst-projects/negotiation-simulator)**
- Public YouTube video URL: **[YOUTUBE URL]**
- Codex `/feedback` Session ID: **[SESSION ID]**
- Private testing instructions: include the current shared review code; never
  place it in public description fields, screenshots, video, or repository files
- Repository choice: public with an appropriate licence, or private and shared
  with `testing@devpost.com` and `build-week-event@openai.com`
