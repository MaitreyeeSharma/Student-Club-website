# Student Council Room Allocation System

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
