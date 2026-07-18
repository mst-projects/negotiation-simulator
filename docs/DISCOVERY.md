# Product Discovery Record

This file records hypotheses and open questions before they become approved
requirements. Items marked **Hypothesis** are not yet product decisions.

## 2026-07-18 — Customer, problem, and impact

### Superseded customer hypothesis

**Rejected on 2026-07-18:** The primary user is a lawyer handling settlement or other
high-stakes written negotiations, especially in a small or mid-sized practice
where continuous review by a senior negotiation specialist is not available.

The commercial customer may be the law firm, while the daily user may be an
associate or individual practitioner. The client and the opposing party are
indirect beneficiaries rather than the initial user.

### Confirmed customer direction

The primary customers are **companies and individuals directly facing an actual
dispute**. Lawyers are not the intended customer. The product is designed by a
lawyer and draws on legal negotiation expertise, but it serves the dispute party
who must decide how to respond and what to do next.

The relative priority, distinct workflows, and buyer/user roles for the company
and individual segments remain open questions.

### Problem hypothesis

The difficult task is not producing professional prose. Before sending a
message, a lawyer must anticipate how different formulations and concessions may
change the counterparty's behavior and the path of the dispute. That work:

- depends heavily on tacit experience;
- is time-intensive and cognitively demanding;
- is difficult to review systematically under deadline pressure;
- often lacks an affordable, repeatable way to rehearse multiple strategies; and
- is not solved by a drafting assistant that produces only one next response.

### Impact hypothesis

The intended causal chain is:

```text
More accessible strategy rehearsal
              |
              v
More alternatives and hidden risks considered before sending
              |
              v
Better-informed decisions by the people directly affected
              |
              v
Fewer avoidable escalations, less wasted time and cost,
and more opportunities for earlier, durable resolution
```

This is a direction of impact, not yet a proven outcome. The MVP should avoid
claiming that AI improves settlement rates until that has been evaluated.

### Candidate measures

- Time required to prepare and review a negotiation response
- Number and diversity of strategies meaningfully compared
- Material risks or assumptions identified before sending
- User-rated usefulness, trust, and decision confidence
- In later pilots: negotiation cycle time and avoidable escalation rate

### Open questions

- Which of the two confirmed customer groups—companies or individuals—should be
  the lead segment for the MVP and hackathon story?
- Within a company, which role is the daily user and which role authorizes the
  purchase?
- What role, if any, should an independent lawyer play in the user journey?
- What is the strongest initial pain for a dispute party?
- Which negotiation setting provides the most credible first demonstration?

## 2026-07-18 — Leading demo scenario

### Approved scenario direction

**Approved on 2026-07-18:** Use an apartment rental dispute as the MVP and
hackathon demo scenario. The demo user is an individual former tenant disputing
excessive move-out deductions and seeking the return of a security deposit from
a property manager.

### Why it may fit

- It is immediately understandable across many audiences.
- The user is directly affected financially and emotionally.
- The amount at stake may be too small to justify full legal representation but
  too large to ignore.
- The interaction naturally contains messages, evidence, demands, concessions,
  deadlines, and multiple possible paths.
- It supports a credible access-to-justice impact story without making a claim
  that the product replaces a lawyer.

### Candidate focal dispute

The approved focal dispute is a security-deposit dispute after move-out:
the landlord or property manager proposes deductions that the former tenant
believes are excessive. It has clear monetary stakes and supports visibly
different strategies such as cooperative clarification, evidence-based
challenge, and settlement proposal.

Other rental disputes remain possible, but arrears, eviction, habitability, and
rent-control issues may depend more heavily on jurisdiction-specific law and can
carry higher safety stakes.

### Implication to revisit

Resolved on 2026-07-18: submit to OpenAI Build Week “Apps for Your Life” rather
than “Work & Productivity.” The individual renter and everyday dispute story are
a direct fit for a consumer life application.

### Approved jurisdiction approach

The MVP will use a fictional, English-language setting that does not depend on
the law of any identified country or territory. It will not determine legal
rights or predict a court result. The demo will focus on communication,
negotiation choices, assumptions, and plausible reactions.

### Approved demo facts

Use Jordan Lee versus Northstar Property Management. The $2,400 deposit is
reduced by proposed deductions of $900 for repainting, $450 for deep cleaning,
and $550 for floor repair, leaving $500. Jordan has move-in photographs and a
professional cleaning receipt; the manager has not supplied itemized invoices.
Jordan's goal is at least $1,800 within two weeks without formal proceedings.

### Approved sample loading

Provide a small “Load sample rental dispute” action on the initial screen. It
populates the current situation and desired outcome and attaches the sample lease
PDF. It remains visually secondary to the simulation action.

## 2026-07-18 — Core mechanism and AI-mediated negotiation thesis

### Confirmed product mechanism

The product must not stop after answering “What should I say?” It must simulate
several subsequent moves between the parties and let the dispute party make the
current decision after reviewing the resulting trajectory.

### Market hypothesis

Parties in modern disputes increasingly consult generative AI about how to
respond. If their real responses remain materially influenced by that advice,
then an AI-versus-AI simulation may model part of the same response-generation
mechanism that will shape the real negotiation. This could make simulated paths
more relevant as negotiations become more AI-mediated.

### Evidence boundary

This is a compelling and testable thesis, not yet evidence that the simulator
predicts real outcomes accurately. Human users may reject AI advice, use different
models or context, or act for reasons absent from the simulation. The product
should expose assumptions and plausible branches until predictive validity has
been evaluated against real or controlled negotiation sequences.

### Future validation concept

For a set of consented or fictional controlled matters, record the information
available before each real human choice, run the simulation without seeing that
choice, and compare simulated counterparty moves, turning points, and outcomes
with the subsequent sequence. Define evaluation criteria before viewing results.

## 2026-07-18 — Interactive simulation and reverse planning

### Confirmed interaction direction

The user can edit any proposed message on the user's side. The system then
re-simulates the downstream negotiation from that point so the user can see how
the counterparty response and projected result change. The UI should make the
before/after effect visible rather than returning an isolated replacement draft.

### Desired capability to specify

Approved for the MVP: the user first defines an ideal outcome. The system works
backward by searching for candidate present responses that appear more consistent
with that outcome.

This is best treated as goal-conditioned search rather than literal reverse
causation:

1. Generate several materially different current responses.
2. Simulate each response forward over several moves.
3. Evaluate each resulting path against the user's outcome criteria.
4. Present the best-fitting candidates with assumptions and trade-offs.
5. Let the user edit a candidate and run the loop again.

Generate three materially different response candidates, simulate each over the
approved three-exchange horizon, evaluate each against the free-text goal, and
show only the best-fitting path. The system must not imply that selecting an
ideal outcome makes that outcome likely or guaranteed.

### Open definition

Resolved: the product owner does not want a fixed set of visible dimensions for
the ideal outcome. The user writes the desired result freely. The system can
derive structured criteria internally for candidate comparison while preserving
the original text as the source of truth.

### Approved simplicity direction

Keep the application as simple as possible. Complexity should live behind the
interface. Prefer a small number of free-text inputs, one clear simulation
action, an editable user response, and a concise downstream result over visible
configuration controls or a broad case-management product.

### Approved initial input

For the MVP, the initial screen requires only two free-text entries: the current
situation and the desired outcome. This is a provisional MVP choice; add another
required field only if testing demonstrates that the model cannot produce useful
simulations without it.

### Approved result presentation

Show one primary projected negotiation path at a time. The user explores an
alternative future by editing the user's response and re-running the downstream
simulation. Do not display a branching scenario tree in the MVP. Preserve a
small before/after outcome comparison after an edit.

### Approved goal editing

The free-text goal remains editable in the result state. A goal edit invalidates
the prior candidate ranking, so run the full three-candidate generation,
simulation, and comparison again and replace the complete path.

### Approved case editing

Provide a small “Edit case” action that returns to the initial form with values
preserved. A situation or attachment change triggers a full new simulation.

### Approved outbound boundary

Allow copying only the first, current user response. Future user messages are
simulation artifacts and have no copy action. Do not send a message from the app.

### Approved simulation horizon

Simulate three exchanges, six messages in total, including the user's current
response. The sequence ends with the counterparty's third response and then a
projected-outcome summary. This is long enough to demonstrate downstream effects
while remaining readable in a sub-three-minute demo.

### Approved edit scope

All three user-side messages are editable. Counterparty messages are not. When a
user edits the second or third user-side message, keep the preceding simulated
history fixed and regenerate only the messages and outcome that follow the edit.

### Approved outcome summary

Show a short projected outcome, a qualitative assessment of fit with the user's
free-text goal, and—after an edit—a one-sentence change summary. Do not display a
numeric probability or success score without a validated empirical basis.

### Approved MVP language

Use English only for the hackathon MVP. Do not add localization controls or
parallel Japanese content to the product interface.

### Approved layout

Use a centered single-column workspace and one-page state transition. Start with
the two inputs and one action, then replace them with the goal, vertical
conversation, and outcome. Edit user messages inline and re-simulate downstream
without opening a separate editor or route.

### Approved device scope

Use a responsive web application. Design the recorded demo for desktop, and make
the same single-column experience usable on a phone. No native mobile app or
separate mobile information architecture.

### Approved loading communication

Expose four concise progress stages for the initial search so the user and judges
can see that the system is testing candidates and comparing trajectories, not
only drafting one answer. Avoid decorative or technically misleading progress
detail.

### Visual direction feedback

The product owner rejected a purely warm, editorial workspace direction and
wants the product to feel somewhat futuristic. The visual design should express
that the application is simulating future negotiation paths while preserving the
minimal interface and long-form readability. The exact light/dark palette remains
to be approved.

### Approved visual direction

Use a dark midnight-blue base, translucent panels, cyan and soft-violet accents,
and restrained light/motion cues. The aesthetic should feel like a calm future
decision system rather than a warm editorial tool or an exaggerated science-
fiction interface.

### Approved MVP persistence

Do not implement accounts, case history, or a database. Keep the matter and
results only in current page memory, clear them on refresh or new simulation,
and disclose that the content is sent to the OpenAI API. The demo uses fictional
data.

### Requested attachment capability

The product owner wants the user to upload a contract or similar supporting
document and wants the demo to include a short sample residential lease.

Official OpenAI file-input documentation confirms that the Responses API accepts
PDF, rich-document formats such as DOCX, and text formats. PDF processing can
include extracted text and page images; non-PDF documents are processed as text.
The published API limit is below 50 MB per file and 50 MB combined per request.

Approved MVP scope: one optional PDF, DOCX, or TXT file, limited by this
application to 10 MB; provide the sample lease as a PDF. Send it directly as
request file input instead of creating application-side persistent storage.

### Vercel upload constraint

The product owner selected Next.js and Vercel. Current official Vercel
documentation sets a 4.5 MB request/response body limit for Vercel Functions, so
the approved 10 MB attachment cannot pass through a standard Next.js route
handler. Direct-to-storage upload would add persistence and complexity that
conflicts with the current MVP. Proposed resolution, pending approval: lower the
single-file application limit to 4 MB and submit raw multipart form data to the
server before server-side OpenAI processing.

Approved on 2026-07-18: use the proposed 4 MB limit.

### Approved safety presentation

Use two short notices only: one below the initial simulation action covering AI
scenario status, non-legal-advice status, and sensitive input; one after the
outcome covering assumptions, jurisdictional variation, and when to consider
qualified legal advice. Do not interrupt the core flow with a modal.
