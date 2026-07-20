# Core world integration test plan

This plan is built alongside Packets 0–5 and runs as one integration after all three applications are assembled.

## Fixture

- Start PostgreSQL, Redis, Cerbanimo, its workers, Kamiya, and Resonera.
- Enable Cerbanimo's local-only dev auth bypass with one matching random token.
- Seed one project with a root task, two dependent tasks, an evidence policy, three peer reviewers, one project manager, a contributor reward, peer/PM rewards, and skill XP.
- Point Resonera at the seeded project ID; point Kamiya at the same Cerbanimo API and actor.

## Golden journey

1. Sign in through the Cerbanimo bridge, load `/me/atlas`, and assert the actor, active projects, member communities, and adjacent communities belong to that account.
2. Load the project region in Resonera and assert real task IDs, dependencies, skill labels, balance, and allowed actions. Back out to the Community Center and regional atlas, then return to the project.
3. Open the active task; write a draft; restart; assert the draft survives.
4. Toggle offline; assert cached reads and editing remain, but Present Evidence and every reward/currency action fail closed.
5. Restore connectivity; create the bundle with shared-party encounter context; attach text and a URL artifact.
6. Request the server action preview and confirm it once.
7. Let validation pass; submit all peer blessings and the PM seal through Kamiya's structured review cards.
8. Race three settlement workers and repeat the preview/confirm request.
9. Assert exactly one settlement, completion record, contributor reward, each reviewer reward, skill XP event, task completion, and each domain-event key.
10. Assert dependent tasks activate once and the same settlement appears in Kamiya and Resonera.
11. Restart all clients; assert Cerbanimo remains authoritative and no local reward or unlock is replayed.

## Two-player party quest smoke test

Run `npm run test:e2e:party-quest` from Kamiya. The test starts an isolated PostgreSQL database plus real Cerbanimo, Kamiya, and Resonera servers, then drives all three web clients in browser contexts.

1. The owner asks Kamiya to plan collaboratively. Kamiya asks what the party wants to accomplish and does not turn the request itself into a project title.
2. The owner supplies the quest idea, reviews Cerbanimo's durable action preview, confirms it, and waits for the one-task E2E quest to become live.
3. Kamiya creates a one-use invite whose public URL opens Resonera.
4. A second isolated Cerbanimo account previews and accepts the invitation in Resonera.
5. Both accounts open the shared-party Whisper channel. Each sends a message, and both durable user messages plus Kamiya's non-authoritative guide response become visible to the other account.
6. The owner opens the task encounter and sees the quest premise, stakes, required human inputs, and validation signs before submitting text evidence.
7. The test-only review fixture advances the already-validated evidence through the required peer and project-manager decisions. It does not bypass evidence creation, validation, authorization, settlement, rewards, or project completion.
8. Kamiya previews and confirms settlement. The project reaches `completed`, the second account sees the task as Harmonized, and reopening it displays the shared `QUEST COMPLETE` epilogue.

For a manual signed-in pass, start at Resonera's Account card. The Cerbanimo bridge must recover `consent_required` by showing one explicit Auth0 permission request, then return the bearer session to Resonera without repeating the prompt.

## Failure journeys

- Missing task reward policy blocks settlement without partial effects.
- Reviewer quorum rejection leaves the task unsettled.
- URL fetch failure leaves an editable draft/bundle and no submitted task.
- Expired token yields an authentication gate, never mock world state.
- Outbox delivery retry does not repeat ledger effects.

## Client gates

`pnpm verify` checks generated-file drift, TypeScript, lint, unit tests, and Expo web/Android bundles. The retired static prototype is not an acceptance target.
