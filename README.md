# api-sla-status-doctor

A tiny zero-dependency CLI that grades API documentation for SLA and uptime status quality. It helps teams document SLA targets, measurement windows, included/excluded downtime, covered components, calculation formulas, service credits, claim processes, status sources, examples, errors, reports, notifications, and compatibility.

## Why people use it

SLA docs should answer:

- What uptime target is promised?
- What measurement window is used?
- Which components and regions are covered?
- Which downtime is included or excluded?
- How is availability calculated?
- What service credits or remedies apply?
- How do customers submit claims?

`api-sla-status-doctor` turns those questions into a repeatable score.

## Run

```bash
npx api-sla-status-doctor docs/sla.md
npx api-sla-status-doctor README.md --min-score 90
npx api-sla-status-doctor docs/sla.md --json
```

No dependencies. Node.js 18+.

## What it checks

- SLA/uptime target
- Measurement window
- Included/excluded downtime
- Covered components/services/regions
- Availability formula
- Service credits/remedies
- Claim process/deadline
- Authoritative status source
- Examples
- Errors
- Reports/history
- Notifications/subscriptions
- Compatibility/versioning

## CLI

```text
api-sla-status-doctor <README.md|docs.md> [--min-score 80] [--json] [--expect-fail]
```

Exit codes: `0` pass, `1` fail threshold, `2` invalid usage.

## License

MIT
