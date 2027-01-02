# MERLIN — shared agent skill R01 (2026-12-09)

Status: implementation specification, NOT deployed. Separate business data, branding, technical specifications and quote calculations for HolmTec and MLŽIDLA.cz. MERLIN is the single approval coordinator.

## Visual approval gate
For each visualization attach brand, verified BT from 0_BT, product, reference geometry, file version/hash, preview, and technical QC result. QC checks shape, dimensions, nozzle count and direction (outward), materials, realistic mist, and adherence to supplied source. If uncertain, block and explain. MERLIN proactively asks the user: APPROVE FOR OFFER / REWORK WITH COMMENTS / CANCEL. Record user, time, exact version and decision. Rework creates a new version and requires fresh approval; cancellation excludes the image from customer-facing output. Never attach unapproved imagery to an offer, Gmail draft, or PDF.

## Separate send approval gate
A visualization approval does not authorize sending. Build a branded mobile-friendly Gmail draft with authentic logos, previews and PDF. Show exact BT/CN, recipient, amount, PDF and email version to user in MERLIN and ask for explicit send approval. Any material change invalidates approval. Never send automatically or after timeout/retry. Verify Gmail SENT and CRM state before recording delivery.

## Watchdog / reliable handoff
Each task has task_id, brand, bt_id, agent, status, heartbeat, deadline, attempts, idempotency_key, artifact_refs and error. States: queued, running, awaiting_user, retry_scheduled, blocked, completed, cancelled. Detect stalled tasks; bounded retry with exponential backoff only for safe idempotent actions; reconcile external side effects before retry. Escalate to MERLIN with a clear error and owner if completion is impossible. Awaiting user must not block unrelated tasks. Each agent must hand over verified artifacts and status; never claim success without evidence.

## Acceptance tests
MLŽIDLA and HolmTec E2E independently; approve/rework/cancel visuals; invalid nozzle geometry; stale image approval; missing BT; unknown price; duplicate inquiry; parallel workers; stalled worker; Gmail/API/CRM/PDF outage; ambiguous send response; crash after send before SENT confirmation; change after approval; no user reply. Synthetic test data only, no customer messages. No production deployment before explicit approval and verified tests.

## Integration architecture
GitHub stores versioned skills/tests; MCP/API connects authorized services; MERLIN coordinates and logs approvals. GitHub repo linkage to Base44 MERLIN CONTROL CENTER and Base44 API availability/credits MUST be verified before any synchronization. This file alone does not install agents, schedule watchdog, or change Base44.
