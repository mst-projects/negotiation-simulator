# Project Working Agreement

## Product principle

This project is a negotiation decision-support tool for companies and individuals
who are directly facing a dispute. It must help a party compare what may happen
after sending a message, not merely generate the next message. The methodology is
informed by a lawyer's professional experience, but lawyers are not the primary
customer.

The product must present simulated outcomes as scenarios, not facts or legal
predictions. The user remains responsible for every decision and outbound
message, and the product must make clear when independent legal advice may be
needed.

## Record-keeping

Keep the project record current while working:

- Update `docs/PROGRESS.md` after a meaningful implementation or verification
  step.
- Add consequential product or technical choices to `docs/DECISIONS.md`.
- Keep `docs/HACKATHON.md` aligned with the current OpenAI Build Week submission
  requirements.
- Keep `README.md` runnable and judge-friendly as the implementation changes.

Never rewrite history in the decision log. If a decision changes, add a new
entry that supersedes the earlier one.

## Implementation quality

- Prefer a focused, demonstrable end-to-end flow over broad unfinished scope.
- Keep sample matters fictional and free of real client data.
- Make uncertainty, assumptions, and human review visible in the interface.
- Verify user-visible changes and record the verification result.
