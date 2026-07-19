# Demo Video Script — Target 2:45

The final video must be public on YouTube, shorter than three minutes, and use
English voiceover. Do not include copyrighted music or third-party trademarks.

## Recording setup

- Record at 1440 × 900 or 1920 × 1080.
- Use the deployed application, not the development server.
- Authenticate before recording and do not show or narrate the shared review
  code.
- Pre-run the sample simulation and the edited-turn simulation in separate tabs
  so model latency can be cut without pretending that it is instantaneous.
- Keep the four real loading stages in the video for approximately five seconds,
  then cut to the completed result.
- Use only the fictional Jordan Lee matter and bundled lease.

## Shot list and voiceover

### 0:00–0:18 — Problem and promise

**Screen:** Initial page and headline.

**Voiceover:**

“Most AI tools answer one question: what should I say next? But in a real
dispute, the better question is what might happen after I send it. Negotiation
Simulator helps people look several moves ahead before deciding.”

### 0:18–0:38 — Load the fictional case

**Screen:** Select **Load sample rental dispute**. Briefly show the populated
facts, desired outcome, and attached lease.

**Voiceover:**

“This fictional demo concerns a tenant disputing deductions from a twenty-four
hundred dollar deposit. The user describes the situation, states a free-form
goal, and can attach a supporting document. Here, the goal is to recover at
least eighteen hundred dollars within two weeks without formal proceedings.”

### 0:38–0:55 — Start the simulation

**Screen:** Select **Simulate the negotiation**. Show the real progress stages,
then cut to the completed result.

**Voiceover:**

“GPT-5.6 first structures the dispute, drafts three different replies, and
simulates each one three exchanges ahead. Importantly, the user's goal is hidden
from the future-conversation simulator and is used again only when completed
paths are compared.”

### 0:55–1:25 — Review the path

**Screen:** Scroll through the six messages and projected outcome. Use **Copy
response** briefly.

**Voiceover:**

“The interface shows one plausible six-message path rather than an overwhelming
tree. The present reply is ready to copy, but nothing is sent automatically.
The outcome summarizes what may happen, the key assumption, and how closely the
scenario fits the user's goal. It is explicitly a scenario—not legal advice or
a prediction.”

### 1:25–1:52 — Change a move

**Screen:** Edit message one, select **Update path**, briefly show loading, then
cut to the pre-run updated result and **What changed**.

**Voiceover:**

“The user remains in control. If I make the first reply more conciliatory or
more demanding, the app preserves my edit and regenerates only the downstream
turns. I can see how that decision changes the projected outcome before using
the message in real life.”

### 1:52–2:20 — Explain GPT-5.6 implementation

**Screen:** Return to the result header, then show a clean repository view of
the architecture section or a simple pipeline graphic with no third-party
branding.

**Voiceover:**

“GPT-5.6 powers every core stage through the OpenAI Responses API. Structured
Outputs and Zod validate each boundary. Three path simulations run in parallel,
progress streams to the interface, and every request uses store false. There is
no account, database, case history, or application file storage.”

### 2:20–2:40 — Explain Codex collaboration

**Screen:** Briefly show the specification, decision log, tests, and polished
interface.

**Voiceover:**

“I built the project with Codex from product discovery through implementation.
Codex helped maintain the detailed specification and decision log, implement
the pipeline and interface, generate the fictional lease, create automated
tests, run live model experiments, and visually verify the design. I made the
key product, safety, and architecture decisions recorded in the repository.”

### 2:40–2:55 — Impact and close

**Screen:** Return to the initial headline or outcome.

**Voiceover:**

“Everyday disputes are often too expensive for continuous professional help but
too important to navigate blindly. Negotiation Simulator makes rehearsal more
accessible—so people can consider consequences before they press send.”

## Final checklist

- Total duration below 3:00; target 2:45–2:55
- Public YouTube visibility
- Audible English narration
- Working product visibly demonstrated
- Codex use explicitly explained
- GPT-5.6 use explicitly explained
- No copyrighted music or unlicensed third-party material
- Deployment and repository URLs included in the video description
