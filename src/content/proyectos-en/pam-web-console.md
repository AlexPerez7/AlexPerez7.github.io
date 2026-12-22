---
title: PAM Web Console
description: Multi-tenant web console to operate CyberArk Privilege Cloud, with role-based access control, dual approval and hash-chained auditing.
---

## The problem

CyberArk's native console works one tenant at a time: operating several clients means signing in to each one separately, and repetitive tasks are done one by one. On top of that, every action runs with the tenant's service account, so CyberArk does not know which person made each change.

PAM Web Console brings all tenants into a single panel, with workflows designed for repetitive work and its own immutable audit log attributed to the real operator. It is used in production by the PAM team of an MSP; this public version uses fictional data and includes a demo mode.

## What it does

- **Live inventory** of accounts, safes, platforms, sessions and components, with cross-tenant search and CSV/PDF export.
- **Compliance dashboards** checked against the rotation policy, CPM errors and component health across all tenants.
- **Bulk operations:** mass account editing and onboarding from CSV or by pasting the ticket text.
- **PSM sessions and recordings** playable in the browser, with a custom decoder for the codec.
- **Reports and alerts:** catalog exportable to Excel, nightly inventory sync and alerts to Microsoft Teams.

## Security first

The tool can delete a client's privileged account in production, so the whole design revolves around containing that impact:

- Deny-by-default RBAC per tenant and mandatory TOTP.
- Dry run with diff and reason before any write.
- Approval from a second operator for destructive actions.
- Append-only audit log with a hash chain, protected by a Postgres trigger.
- CI with gitleaks, pip-audit, npm audit and axe-core (0 WCAG 2.1 AA violations).
