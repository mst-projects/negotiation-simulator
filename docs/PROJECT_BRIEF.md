# Product Brief

## Working title

Negotiation Simulator

Status: Approved as the MVP and submission product name on 2026-07-18.

## Approved platform

- Next.js responsive web application
- Next.js App Router route handlers for server-side OpenAI requests
- Vercel deployment
- `OPENAI_API_KEY` stored only as a server-side environment variable
- No browser exposure of the API key

## One-line pitch

A lawyer-designed AI decision-support workspace that lets companies and
individuals facing a dispute test a negotiation message against simulated
counterparty reactions before sending it.

## 課題

紛争に直面する企業や個人は、相手方への一通のメッセージを作る際、その文面だけでは
なく、相手の反応、次の譲歩要求、交渉決裂や訴訟化のリスクまで考える必要がある。
一般的な文章生成AIは
「次に何を書くか」は支援できるが、「送った後に何が起こり得るか」の比較検討までは
十分に支援しない。

プロダクトが解く中心問題は、当事者がAIに次の一文を尋ねても、その助言に従った後の
相手方の反応、その次の要求や譲歩、最終的な到達点を見ないまま意思決定していることで
ある。

## 提案

事案の背景、相手方の直近メッセージ、自方の目標、譲歩可能範囲、レッドラインを入力
すると、複数の返信戦略と文案を作成する。各戦略について相手方の立場・利害を持つ
AIが返信し、その後のやり取りを複数ターン進めることで、想定される展開を比較する。
当事者はAIの最初の回答をそのまま採用するのではなく、数手先まで進んだ結果を見てから、
現在の対応を自ら選択する。

シミュレーション中の自分側の発言はユーザーが編集できる。編集後は、その地点より後の
相手方の反応、次の応答、到達点、リスクを再計算し、変更前後の差を表示する。

加えて、ユーザーが望む交渉結果を先に設定し、その結果との適合度が高い現在の返信候補を
逆算する「目標起点」の操作を検討する。候補は必ず再度フォワード・シミュレーションし、
望む結果を保証するのではなく、前提とトレードオフを示す。

## Primary user

- 実際の紛争に直面し、相手方との交渉を必要としている企業
- 実際の紛争に直面し、自ら相手方と交渉する個人
- 弁護士は設計者・専門知の提供者であり、第一の想定顧客ではない

## Core workflow

```text
Matter context + incoming message + client policy
                         |
                         v
              Three response strategies
                         |
                         v
          Counterparty response simulation
                         |
                         v
       Multi-turn scenarios and turning points
                         |
                         v
          User comparison, editing, and approval
```

## MVP output

各戦略について、最低限次を表示する。

- 戦略の名称、意図、具体的な返信案
- 相手方がその返信をどう受け取る可能性があるか
- 複数ターンの模擬対話
- 想定される到達点と、その前提条件
- 主なリスク、譲歩、交渉上の転換点
- 不確実性および追加で確認すべき事実

## Differentiation

返信生成を最終成果物にしない。異なる返信戦略を同じ事案条件で走らせ、送信後の展開を
比較できることを中核価値とする。

```text
Conventional AI:  What should I say next?
This product:     If I say this, what may happen over the next several moves?
                  After seeing those paths, what do I choose now?
```

## Interaction model

```text
Forward mode
Edit my response -> Re-simulate later moves -> Compare changed outcomes

Goal-directed mode
Choose desired outcome -> Generate candidate responses -> Simulate each forward
                       -> Rank by outcome fit and show trade-offs
```

For the initial simulation, generate three materially different current-response
candidates internally, simulate each for three exchanges, evaluate each path
against the user's free-text goal, and display only the best-fitting response and
path. The candidate list and scoring process are not additional UI.

The MVP displays one primary projected negotiation path at a time. It does not
place multiple branches side by side. After an edit, retain only a compact
before/after outcome summary so the user can understand the effect without
cluttering the workspace.

The primary path contains three exchanges (six messages) including the user's
current editable response, followed by a concise projected-outcome summary.

All three user-side messages in the projected path are editable. Counterparty
messages are generated results and are not editable. Editing a later user message
preserves the preceding messages and re-simulates only the remaining path.

The outcome area contains only:

- **Projected outcome** — a one- or two-sentence description
- **Fit with your goal** — a qualitative label and short explanation
- **What changed** — shown only after an edit, summarizing the difference from
  the preceding simulation

Do not show an unsupported probability or precise numeric success score.

Keep **Your goal** visible and editable above the result timeline. Changing it
restarts the full three-candidate search and replaces the entire projected path
and outcome.

Provide a small **Edit case** action in the result state. It returns to the
initial form with the current situation, goal, and attachment retained. Re-running
after a case or attachment change replaces the full simulation. Do not add a
case-editing panel beside the timeline.

Add **Copy response** only to the first user-side message, which represents the
present action. Do not add copy actions to simulated future user messages and do
not integrate outbound email or messaging.

## Simplicity principle

- The desired outcome is entered in the user's own words in one free-text field.
- The system may extract internal criteria such as amount, timing, relationship,
  and escalation tolerance, but it does not require the user to configure those
  dimensions separately.
- Keep the MVP on one focused workspace with progressive disclosure. Do not add
  dashboards, case-management features, or configuration panels unless they are
  necessary for the core simulation loop.

## Approved initial input

The MVP begins with two required free-text fields only:

1. **What is happening?** — the situation and the counterparty's latest message
2. **What outcome do you want?** — the user's desired result in the user's words

After the first simulation, the generated message on the user's side becomes the
main editable input. Additional structured fields are deferred unless testing
shows they are essential.

An optional attachment control appears with the two required fields:

- Accept one `.pdf`, `.docx`, or `.txt` file.
- Enforce a 4 MB application limit so the multipart request remains below
  Vercel Functions' 4.5 MB request-body limit.
- Pass the file to the model as request input without application-side
  persistence.
- Show the attached filename and a remove action; do not add a document library.
- Bundle a short fictional English residential lease PDF with the demo.

Add a restrained secondary action, **Load sample rental dispute**, which fills
both text fields with the approved demo data and attaches the bundled sample
lease. Keep **Simulate the negotiation** as the only primary action.

## Market hypothesis to validate

現代の紛争では、双方の当事者が生成AIに回答案を相談する場面が増えると考えられる。
現実の回答がAI助言から大きく外れない場合、AI同士の交渉シミュレーションは単なる人間
行動の模倣ではなく、現実の回答形成に使われる仕組みそのものを部分的にモデル化する。

これはプロダクトの重要な仮説であるが、現時点で予測精度が実証された事実としては扱わない。
MVPではシナリオと前提を示し、将来は実際の選択・返信との比較評価によって検証する。

## Product boundaries

- シミュレーションを将来予測や法的結論として断定しない。
- 確率を表示する場合も、統計的に検証された予測値でない限り、モデルの確信度と明示する。
- 自動送信を行わず、利用者による確認・編集・承認を必須とする。
- デモおよび開発では架空の案件データのみを使用する。

## Demo success criteria

3分未満のデモで、利用者が自分の返信を編集すると、その後の交渉経路と到達点が変化し、
「どの文面を選ぶか」だけでなく「どのリスクを取るか」を判断できることを示す。

## Approved demo scenario

退去後、管理会社から過大と考えられる修繕費等を理由に保証金の大部分を返還しない旨の
連絡を受けた個人の借主が、証拠の提示要求、反論、和解提案などの対応方針と、その後に
起こり得る展開を比較する。

### Approved fictional case data

- Tenant: Jordan Lee
- Property manager: Northstar Property Management
- Security deposit: $2,400
- Claimed deductions: $900 repainting, $450 deep cleaning, $550 floor repair
- Proposed refund: $500
- Tenant evidence: move-in photos showing prior marks and scratches; professional
  move-out-cleaning receipt; no itemized invoices from the property manager
- Desired outcome: at least $1,800 returned within two weeks without a formal
  legal proceeding
- Relevant fictional lease concepts: deductions only for damage beyond ordinary
  wear and tear, an itemized explanation, use of move-in photographs, a
  reasonable-cleanliness obligation, and return of the remaining balance after
  explained deductions

## Approved jurisdiction approach

- 特定の国・地域の法律を前提としない、架空の英語圏ケースとする。
- 法的権利、請求の有効性、裁判結果を断定しない。
- 通貨や手続名称はデモ用の架空設定として明示する。
- MVPの価値を、法律判断ではなく交渉戦略の比較とシナリオ検討に置く。

## Approved MVP language

The interface, fictional case, inputs, generated negotiation, outcome summary,
and demo narration materials will be English-only. Language switching is outside
the MVP.

## Approved layout

Use one centered, single-column page. The initial state contains the two inputs
and one primary action. The result state replaces the form with the free-text
goal, a vertical six-message negotiation timeline, and the concise outcome
summary. User messages edit inline. Do not add navigation, a sidebar, charts, or
a case list.

Build a responsive browser application. Optimize the hackathon presentation for
desktop while preserving the same single-column flow at mobile widths. Do not
build a native application or a separate mobile experience.

## Approved loading state

During the initial internal search, show a compact sequential status:

1. Understanding the dispute...
2. Drafting three possible responses...
3. Simulating the next three exchanges...
4. Comparing outcomes with your goal...

Use restrained text/progress treatment rather than a complex animation. For a
downstream re-simulation, adapt the copy to the shorter task.

## Approved visual direction

Use a restrained futuristic dark interface:

- near-black midnight-blue background;
- translucent, lightly blurred panels;
- cyan and soft-violet accents;
- high-contrast near-white conversation text;
- subtle light-line progress and brief highlights on regenerated content; and
- no loud neon effects, heavy 3D treatment, or distracting animation.

The intended character is dark, calm, precise, and slightly futuristic.

## Approved MVP data persistence

- No user account, case history, or application database.
- Keep inputs and simulation results only in the current page state.
- Clear that state on page refresh or when starting a new simulation.
- Tell the user that input is sent to the OpenAI API for processing.
- Use fictional data in the hackathon demo.

This describes application persistence. Provider-side processing and retention
must be documented from current official OpenAI terms before release.

## Approved safety copy

Place concise copy below the initial action:

> AI-generated scenario—not legal advice or a prediction. Do not enter highly
> sensitive personal information.

Place concise copy after the outcome:

> Review the assumptions before acting. Laws vary by location. Consider qualified
> legal advice for legal rights, deadlines, or high-stakes decisions.

Do not add a long modal disclaimer or repeated confirmation dialog to the MVP.
