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
production build, and a live PDF-backed model simulation pass. Vercel deployment
is intentionally pending product-owner authorization.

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

The optional attachment accepts one PDF, DOCX, or TXT file up to 4 MB. It is
sent directly to the Responses API during case understanding and is not written
to application storage.

## Sample document

- [Fictional residential lease](output/pdf/sample-residential-lease.pdf)
- Generator: `scripts/generate_sample_lease.py`

The lease is jurisdiction-neutral, has no legal force, and is only for the
product demonstration.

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

## Project record

- [Product brief](docs/PROJECT_BRIEF.md)
- [Product discovery record](docs/DISCOVERY.md)
- [Approved MVP specification](docs/SPECIFICATION.md)
- [Hackathon requirements](docs/HACKATHON.md)
- [Decision log](docs/DECISIONS.md)
- [Progress log](docs/PROGRESS.md)
