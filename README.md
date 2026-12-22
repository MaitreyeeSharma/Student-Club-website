# Student Council Room Allocation System

## Problem

Student clubs can request the same room at overlapping times. Coordinators need to catch collisions before sending requests through three approval stages.

```mermaid
flowchart LR
    N0["Club dashboards"] --> N1["Express routes"] --> N2["Mongoose requests"] --> N3["Approval states"]
```

## Room conflict checker

Enter bookings for one day in 24-hour time. Back-to-back reservations are allowed.

![Room conflict checker running locally with fictional input](review/preview.png)

Download the repository and open [review/index.html](review/index.html) locally. Expand **Edit input records**, change the example JSON and select **Apply changes**. Filter the table to export just the visible rows. This standalone tool processes up to 500 records in memory and has no live connection to the main application.

Run `node review/analysis.test.cjs` from the repository root to check the calculations and input validation with Node.js 22.

## Project overview

An academic full-stack prototype for managing student-club room requests and multi-stage approvals.

## Implementation

- React-style frontend dashboard directories for clubs, administrators, faculty, student welfare, council and security.
- Express routes for OTP authentication, account management, club profiles, room availability and request submission.
- Mongoose models for users, clubs and room requests.
- Room request schema includes event details, point of contact, facility requirements and faculty/student welfare/security approval states.
- Email templates and AWS S3 upload integration.

## Repository map

| Path | Purpose |
| --- | --- |
| `sc/frontend/src/pages/` | Role-specific screens |
| `sc/frontend/src/components/` | Shared UI components |
| `sc/backend/Routes/` | HTTP route definitions |
| `sc/backend/controllers/` | Application logic |
| `sc/backend/models/` | MongoDB data models |
| `sc/backend/services/` | Email and object storage adapters |

## Reproduction status

This repository is a historical source snapshot. The root package manifests and application entry points are not present in the tracked tree, and some role screens are placeholders. It cannot be reliably installed or launched from this snapshot alone. To make a runnable release, restore the original package manifests and entry points, configure development-only MongoDB and email/storage credentials, and verify the authorization and approval flows. Do not use real student data in a demo.

This repository does not claim that every workflow has been deployed or measured.
