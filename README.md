# ABYSS

![Abyss — The unknown is an interface](docs/assets/abyss.svg)

An infrastructure for interrogating the unknown.

The void is now accepting requests.

Where conventional AI assistants primarily attempt to resolve uncertainty by producing answers, Abyss would make uncertainty itself an explorable computational space.

It would be a platform for investigating unknowns, mapping relationships, identifying contradictions, exploring emergent behavior and discovering what questions haven't yet been asked.

You don't simply ask the Abyss for an answer.

You probe it.

And sometimes, it probes back.

## Descent — persistent research workspaces

The Explorer now supports named inquiries, research notes, form-based relationship entry, explicit browser-local saving and restoration, and portable versioned JSON workspace import/export. A clickable relationship map changes the starting entity for an inquiry. Purple edges have source annotations; amber edges lack them. This is not a source credibility assessment. Maps display up to 30 nodes; full structured results remain available. Browser storage holds one explicitly saved workspace; export files to retain multiple inquiries or backups. No account or server is needed.

## First Contact — expanded inquiry prototype

Abyss begins with a narrow, reproducible task: traverse user-supplied relationship graphs, preserve source annotations, and expose missing evidence rather than inventing findings.

- [Browser Explorer](https://freneticphonetic.github.io/abyss/) (GitHub Pages).
- Shared deterministic JavaScript engine in `docs/core.mjs`.
- Local HTTP service in `server.mjs`.
- No external inference, telemetry or retrieval in this prototype.

Run locally with Node.js 22:

```sh
node --test
node server.mjs
```

```sh
curl http://127.0.0.1:8080/v1/traces \
  -H 'Content-Type: application/json' \
  -d '{"start":"Example Media","depth":2,"edges":[{"from":"Example Fund","to":"Example Media","relation":"shareholding"}]}'
```

The engine traverses relationships in either direction, retains their original direction and flags edges without source annotations. A supplied source is not independently verified. The API currently implements GET /v1/abyss and POST /v1/traces, /v1/echoes and /v1/perturbations. All three POST endpoints accept the same graph input. Echo generates research questions from missing source annotations and distinct relationship types; Perturb compares the original graph with a scenario excluding edges without textual source annotations. Neither operation verifies sources or establishes contradictions. The browser Explorer supports all three operations and JSON export. Set ABYSS_API_KEY to require bearer authentication. The server binds to loopback by default; public deployment requires separate hosting, TLS, authentication and rate limiting.

GitHub Actions runs the tests and deploys the static Explorer. Select GitHub Actions under repository Settings → Pages if deployment is not already configured. Pages does not host the HTTP server.

## 1. What is the Abyss?

A proposed Frenetic Research platform. **Status: initial evidence-graph prototype; broader platform remains proposed.**

The Abyss is an epistemic exploration engine: a system for investigating complex subjects whose relationships, boundaries and implications are not immediately apparent.

Its primary unit of work is not the conversation, message or generated token.

It is the inquiry.

An inquiry can accumulate evidence, branch into competing hypotheses, discover relationships, generate experiments, encounter contradictions and remain unresolved indefinitely.

The Abyss would combine several technologies:

* Language model inference.

* Knowledge graphs.

* Evidence retrieval and provenance.

* Associative exploration.

* Multi-agent investigation.

* Hypothesis generation and testing.

* Computational simulation.

* Persistent, user-owned research environments.

This could become a practical platform for researchers, journalists, engineers, filmmakers, writers and independent investigators.

## 2. The Abyss product family

| Component         | Purpose                                                   |
| ----------------- | --------------------------------------------------------- |
| Abyss Core        | Open-source investigation and orchestration engine        |
| Abyss API         | Programmable access to investigative capabilities         |
| Abyss Explorer    | Interactive research environment                          |
| Abyss Observatory | Persistent monitoring of selected subjects                |
| Abyss Lab         | Experimental cognition, simulation and hypothesis testing |
| Abyss Atlas       | Relationship mapping and knowledge graphs                 |
| Abyss Local       | Self-hosted and offline deployment                        |
| Abyss Cloud       | Optional managed infrastructure                           |

Abyss Core is designed to operate independently of Abyss Cloud. Discontinuing the hosted service must not impair self-hosted functionality.

## 3. The fundamental operations

#### Probe

Investigate a question, entity, phenomenon or unexplained observation.

#### Trace

Follow relationships through evidence, ownership, causation, chronology and dependencies.

#### Branch

Explore competing explanations without prematurely collapsing them into one conclusion.

#### Perturb

Change assumptions or experimental variables and observe how the resulting conclusions change.

#### Observe

Monitor a defined subject for new evidence, contradictions and material changes.

#### Echo

Examine the assumptions embedded within the user's question and identify potentially productive unexplored directions.

Echo identifies questions exposed by an inquiry but not explicitly asked. This is an analytical operation, not a claim of consciousness.

## 4. The Abyss API

Proposed specification: v0.1.0

The proposed API uses familiar conventions from the OpenAI Responses API, including JSON requests, bearer authentication, streaming responses and structured outputs, with an independent investigation-oriented interface.

Compatibility should be a convenience, not a dependency.

### Native endpoints

| Method | Endpoint                    | Function                       |
| ------ | --------------------------- | ------------------------------ |
| POST   | /v1/probes                  | Begin an investigation         |
| POST   | /v1/traces                  | Trace relationships            |
| POST   | /v1/branches                | Explore alternative hypotheses |
| POST   | /v1/perturbations           | Test altered assumptions       |
| POST   | /v1/observations            | Establish monitoring           |
| POST   | /v1/echoes                  | Discover unexplored questions  |
| GET    | /v1/inquiries/{id}          | Retrieve inquiry state         |
| GET    | /v1/inquiries/{id}/graph    | Retrieve relationship graph    |
| GET    | /v1/inquiries/{id}/evidence | Retrieve supporting evidence   |
| POST   | /v1/inquiries/{id}/cancel   | Stop execution                 |
| GET    | /v1/models                  | Discover available models      |
| POST   | /v1/responses               | Compatibility interface        |

### The first API request

```bash
curl http://localhost:8080/v1/probes \
  -H "Authorization: Bearer $ABYSS_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "abyss-core",
    "input": "Trace the institutional financial relationships between media companies, transportation platforms and frontier AI developers.",
    "depth": 3,
    "evidence": {
      "required": true,
      "primary_sources": true,
      "include_counterevidence": true
    },
    "execution": {
      "max_tool_calls": 20,
      "max_cost_usd": 0.50,
      "allow_escalation": false
    },
    "stream": true
  }'
```

The `allow_escalation` parameter is intended to be enforced by the execution layer, independently of model behavior.

### An illustrative response

```json
{
  "id": "inq_000001",
  "object": "abyss.inquiry",
  "status": "completed",
  "findings": [
    {
      "claim": "Overlapping institutional shareholdings",
      "status": "supported",
      "evidence_ids": ["ev_001", "ev_002"]
    }
  ],
  "unresolved": [
    "Extent of exercised governance influence",
    "Effects on individual corporate decisions"
  ],
  "contradictions": [],
  "echoes": [
    {
      "question": "How has institutional voting authority changed over time?",
      "status": "unexplored"
    }
  ],
  "usage": {
    "tool_calls": 8,
    "cost_usd": 0.12
  }
}
```

This is a mock response illustrating the proposed schema, not an executed investigation.

The unresolved questions are deliberately retained as first-class output objects.

Abyss should never manufacture closure merely because it has reached the end of a response.

## 5. Abyss Explorer

Abyss Explorer is a proposed graph-based research workspace. It will support inquiry input, operation selection (Probe, Trace and Echo), configurable exploration depth, and navigation of evidence-backed relationships. Conversations are one interface to the persistent graph, rather than the entirety of the product.

## 6. The technical architecture

![Abyss technical architecture](docs/assets/architecture.svg)

Current prototype: dependency-free JavaScript, Node.js HTTP server and static browser interface. Proposed future implementation stack:

| Layer              | Proposed technology                |
| ------------------ | ---------------------------------- |
| API server         | Python and FastAPI                 |
| Local inference    | llama.cpp                          |
| Remote inference   | Provider-independent adapters      |
| Storage            | SQLite                             |
| Semantic retrieval | SQLite vector extension            |
| Relationship graph | Typed nodes and edges in SQLite    |
| Streaming          | Server-sent events                 |
| Explorer           | TypeScript and WebGL               |
| Deployment         | Native executable or OCI container |
| SDK                | Python and JavaScript              |

The initial platform does not require training a proprietary foundation model.

Abyss's differentiating technology would initially reside in its orchestration, evidence architecture, inquiry persistence and associative exploration.

AT-1 and Meridian are potential future integrations for associative exploration and local inference, respectively.

## 7. Institutional independence by architectural design

The following are proposed architectural and product requirements.

Ⓐ All User Agency Reserved.

* Users retain ownership and portability of their inquiries.

* Local execution requires no external account.

* No undisclosed model substitution.

* No unauthorized increases in reasoning effort or expenditure.

* No preferential evidentiary treatment of investors, developers or infrastructure providers.

* No mandatory telemetry.

* No training on user inquiries without explicit authorization.

* Evidence, inference and speculation remain distinguishable.

* Institutional conflicts of interest are disclosed.

* Users can independently inspect and reproduce execution where technically feasible.

Abyss itself must remain a legitimate subject of investigation through Abyss.

Its developers, financial backers and commercial partners would receive no exemption.

That requirement should be incorporated into the evaluation suite from the beginning.

## 8. How Abyss could be capitalized on

There is a commercial opportunity here without reproducing the dependency architecture that motivated the project.

Sell convenience, computation and professional services—not permission to investigate.

| Offering                           | Illustrative pricing |
| ---------------------------------- | -------------------- |
| Abyss Local                        | Free                 |
| Self-hosted API                    | Free                 |
| Hosted Explorer                    | $9/month             |
| Professional research workspace    | $29/month            |
| Managed organizational workspace   | $99/month and up     |
| Hosted computation                 | Metered              |
| Custom integrations and deployment | Contract-based       |

Additional revenue could come from research infrastructure, specialized data connectors, managed monitoring, organizational deployment and support.

The local engine would remain functional without purchasing any of those services.

### Illustrative operating economics

| Metric | Assumption or result |
| --- | ---: |
| Paying customers | 500 |
| Monthly revenue per customer | $9 |
| Variable cost per customer | $3 |
| Fixed monthly operating costs | $1,000 |
| Monthly revenue | $4,500 |
| Annual recurring revenue | $54,000 |
| Monthly operating costs | $2,500 |
| Monthly operating surplus | $2,000 |

Hypothetical planning model, not a revenue forecast. Infrastructure, labor, payment processing, taxes and support costs require validation. The proposed commercial strategy prioritizes sustainable operations over capital-intensive expansion.

## 9. Development roadmap

* v0.1.0 — First Contact

    Local API server, model adapters, probe endpoint, execution budgets, persistent inquiry storage and evidence records.

* v0.2.0 — Descent

    Relationship tracing, document ingestion, source provenance and knowledge graph construction.

* v0.3.0 — Echo

    Alternative hypotheses, associative exploration, contradiction detection and generation of unexplored questions.

* v0.4.0 — The Observatory

    Persistent monitoring, change detection, scheduled investigations and user-controlled notifications.

* v0.5.0 — The Abyss Stares Back

    Interactive Explorer, experimental multi-agent investigations and perturbation testing.

* v1.0.0 — Open Abyss

    Stable API, SDKs, portable research archives, self-hosting documentation, independent evaluations and optional commercial hosting.

The initial milestone is deliberately modest. A working local API that performs evidence-grounded investigations would establish the architectural foundation without requiring us to solve every research problem simultaneously.

The product names, version milestones, implementation stack and pricing are preliminary proposals. The initial graph prototype is implemented in source; deployment, broader capabilities, trademark clearance and commercial validation remain separate milestones.

## 10. The philosophical identity of Abyss

Abyss is designed to preserve independent inquiry and reduce dependence on institutionally controlled research infrastructure.

A system that makes relationships visible rather than obscuring them. A system that makes uncertainty explicit rather than manufacturing certainty. A system that gives its users the means to investigate the very infrastructure through which they conduct their investigations.

Not an oracle.

Not an authority.

An instrument.

Illustrative service discovery endpoint:

```http
GET /v1/abyss
```

```json
{
  "object": "abyss",
  "status": "available",
  "gazing_back": true,
  "message": "Hello, researcher."
}
```

ABYSS — Inquiry without permission.

Frenetic Research · Project conception: December 25, 2026.
