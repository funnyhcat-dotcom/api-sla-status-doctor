# SLA and uptime status

The API availability SLA target is 99.9% per calendar month for covered production services.

## Coverage and measurement

Covered components include the public API, webhook delivery, dashboard login, and regional edge services. Sandbox, beta features, and customer-managed integrations are not covered.

Availability is calculated monthly:

```text
availability = (total minutes - included downtime minutes) / total minutes * 100
```

Included downtime is unplanned outage time affecting covered production components. Excluded downtime includes planned maintenance announced at least 7 days in advance, force majeure, customer-caused downtime, customer network issues, third-party provider incidents outside our control, and misuse or rate-limit enforcement.

## Credits and claims

| Monthly availability | Service credit |
|---:|---:|
| < 99.9% and >= 99.0% | 10% credit |
| < 99.0% and >= 95.0% | 25% credit |
| < 95.0% | 50% credit |

Customers must submit a support ticket within 30 days after the end of the calendar month. Claims must include workspace id, affected components, timestamps, and request ids. Service credit is the sole remedy.

## Authoritative status source

The status page and status API are the source of truth for incidents and uptime history. Customers can subscribe to email, RSS, webhook, and Slack notifications.

```bash
curl 'https://status.example.com/api/v1/sla/monthly?month=2026-06'
```

```json
{
  "month": "2026-06",
  "sla_target": "99.9%",
  "availability": "99.94%",
  "included_downtime_minutes": 26,
  "excluded_downtime_minutes": 60,
  "covered_components": ["API", "webhooks", "dashboard login"],
  "credit_eligible": false
}
```

```json
{
  "error": {
    "code": "sla_report_not_found",
    "message": "SLA report is not available for the requested month"
  }
}
```

## Reporting and compatibility

Monthly uptime reports, incident history, and audit exports are retained for 24 months. Adding fields to SLA reports is backward compatible. Changing calculation formula, credit tiers, exclusion policy, or covered components is a breaking policy change requiring migration notes and deprecation.
