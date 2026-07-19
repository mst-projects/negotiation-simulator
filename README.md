# Negotiation Simulator

> Most AI tools help people write the next message. This lawyer-designed product
> helps them understand what may happen after they send it.

Negotiation Simulator is an OpenAI Build Week project for individuals and
companies directly facing a dispute. It drafts three possible present replies,
simulates each reply three exchanges ahead, and displays one plausible path for
the user to inspect and change before deciding what to send.

The hackathon demo uses a fictional security-deposit dispute between former
tenant Jordan Lee and Northstar Property Management.

## Current status

The approved MVP is implemented with Next.js 16, Tailwind CSS 4.3.3, the OpenAI
Responses API, and `gpt-5.6`. Type checks, lint, unit/component tests, the
production build, and live PDF-backed model simulations pass. The protected
judge demo is deployed at
[negotiation-simulator-sable.vercel.app](https://negotiation-simulator-sable.vercel.app).

## Why this is different

The desired outcome is used to generate three materially different replies, but
it is hidden from the model that simulates the counterparty. Only after each
goal-blind path is complete does an evaluator compare it with the user's goal.
This separation is designed to reduce simulations that become favorable merely
because the user requested a favorable result.

Users can edit turns 1, 3, or 5. The app keeps that edit fixed and regenerates
only the downstream messages. Editing the desired outcome performs a fresh
three-candidate search.

## Run locally

Requirements:

- Node.js 20.9 or later
- pnpm 10
- An OpenAI API key with access to `gpt-5.6`

```bash
pnpm install --frozen-lockfile
cp .env.example .env.local
```

Set `OPENAI_API_KEY` in `.env.local`, then start the app:

```bash
pnpm dev
```

Open <http://localhost:3000>. Select **Load sample rental dispute** to populate
both required fields and attach the bundled fictional lease.

`DEMO_ACCESS_CODE` is optional and should normally remain empty locally. When it
is configured, the page and all GPT-5.6 routes require the shared review code.

## Verification

```bash
pnpm typecheck
pnpm lint
pnpm test:run
pnpm build
```

The automated suite checks input and file validation, the NDJSON progress
protocol, the six-turn sequence, result-screen editing constraints, and the
critical requirement that the user's goal is absent from future-simulation
requests.

## Architecture

- `POST /api/simulate`: understand the case, draft three replies, simulate the
  three paths in parallel, and select one path.
- `POST /api/resimulate`: preserve an edited user turn and regenerate only later
  turns without exposing the goal to the simulator.
- `POST /api/reframe-goal`: reuse the neutral case context and rerun the
  three-candidate search for a changed goal.
- Every model request uses Structured Outputs validated with Zod and sets
  `store: false`.
- Simulation routes use a 180-second maximum duration and require Vercel Fluid
  Compute when deployed.
- The API key stays server-side. There is no account system, database, case
  history, or application file storage.
- The deployed judge demo uses a server-only shared review code. Only a derived
  token is stored in an `HttpOnly` cookie, and unauthenticated model routes return
  `401` before starting GPT-5.6 work.

The optional attachment accepts one PDF, DOCX, or TXT file up to 4 MB. It is
sent directly to the Responses API during case understanding and is not written
to application storage.

## How Codex and GPT-5.6 were used

Codex was the development collaborator throughout the Build Week submission
period. It helped turn the initial negotiation-simulator concept into a reviewed
product specification, maintain the decision and progress records, scaffold the
Next.js application, implement the structured multi-stage pipeline, generate the
fictional lease, build automated tests, run live API checks, and visually inspect
the responsive interface in a real browser.

The product owner made the consequential product and legal-safety decisions,
including:

- serving individuals and companies facing disputes rather than lawyers;
- demonstrating a fictional rental-deposit dispute;
- presenting scenarios instead of legal advice or predictions;
- keeping the desired outcome out of counterparty simulation prompts;
- showing one simple path while searching three candidates internally;
- using no accounts, history, database, or automatic message sending; and
- replacing the initial futuristic interface with a restrained legal-tech
  design after visual review.

GPT-5.6 powers the running product. It extracts a neutral case model from the
user's description and optional document, drafts three materially different
present responses, simulates future exchanges without access to the user's
desired outcome, and evaluates the completed paths afterward. Separate GPT-5.6
flows handle downstream regeneration after a message edit and a complete search
after a goal edit. Every stage uses Structured Outputs, server-side validation,
and `store: false`.

Codex also helped test multiple reasoning-effort configurations against the live
PDF-backed case. The final uniform `low` setting was retained because lower
settings repeatedly failed structured validation, while the selected setting
completed the full workflow reliably. The dated rationale is preserved in
[`docs/DECISIONS.md`](docs/DECISIONS.md).

## Sample document

- [Fictional residential lease](output/pdf/sample-residential-lease.pdf)
- Generator: `scripts/generate_sample_lease.py`

The lease is jurisdiction-neutral, has no legal force, and is only for the
product demonstration.

## Submission assets

- [Sample-filled input screen](output/submission/input-sample.png)
- [Result screen — 1440 × 900](output/submission/result-top.png)
- [Complete six-message result](output/submission/result-full.png)
- [Devpost thumbnail — 1200 × 630](output/submission/thumbnail-1200x630.png)

## Safety and data scope

Outputs are generated scenarios, not legal advice, statistical predictions, or
automatic outbound messages. The user must review every response. Laws vary by
location, and qualified advice may be appropriate for rights, deadlines, or
high-stakes decisions.

This application does not persist case content. Inputs are sent to the OpenAI
API. OpenAI states that API data is not used for training unless the customer
opts in; default abuse-monitoring retention remains separate from this app's
`store: false` setting. See the [OpenAI data controls
documentation](https://developers.openai.com/api/docs/guides/your-data).

## License

This project is available under the [MIT License](LICENSE).

## Project record

- [Product brief](docs/PROJECT_BRIEF.md)
- [Product discovery record](docs/DISCOVERY.md)
- [Approved MVP specification](docs/SPECIFICATION.md)
- [Hackathon requirements](docs/HACKATHON.md)
- [Decision log](docs/DECISIONS.md)
- [Progress log](docs/PROGRESS.md)
- [Devpost submission draft](docs/SUBMISSION.md)
- [Demo video script](docs/DEMO_SCRIPT.md)
