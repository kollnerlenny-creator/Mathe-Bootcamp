# Security Specification — ABI27 · Mathe-LK

## 1. Data Invariants
1. A `/users/{userId}` document can only be read, created, or updated by the authenticated, email-verified user whose `request.auth.uid == userId` and `data.uid == request.auth.uid`.
2. User PII (`email`) is strictly isolated per owner (`isVerifiedOwner(userId)`); no blanket signed-in reads or list queries are allowed on `/users`.
3. Every `/users/{userId}/studyPlan/{dateKey}` document belongs to an existing `/users/{userId}` parent document (`get()` Master Gate), has `dateKey` matching `YYYY-MM-DD`, `data.date == dateKey`, and `data.uid == request.auth.uid`.
4. `uid`, `date`, and `createdAt` are immutable after creation; `createdAt` and `updatedAt` must strictly equal `request.time`.
5. Every string and array field is bounded in size (`completedTopics <= 30`, `weakTopics <= 30`, `topicIds <= 20`, `completedTopicIds <= 20`, `note <= 400`).

## 2. Dirty Dozen Payloads (Must Return PERMISSION_DENIED)
1. Unauthenticated read on `/users/uid1`.
2. Cross-user read on `/users/uid2` while authenticated as `uid1`.
3. Blanket `list` query on `/users` collection.
4. Create `/users/uid1` with `uid: "uid2"` (identity spoofing).
5. Create `/users/uid1` with `email_verified: false`.
6. Create `/users/uid1` with shadow field `isAdmin: true` (blocked by `hasOnly`).
7. Create `/users/uid1` with spoofed future `createdAt` (`Timestamp(2030, 1, 1)`).
8. Update `/users/uid1` altering immutable `createdAt` or `uid`.
9. Update `/users/uid1` setting `startTrack: "physik"` (invalid enum).
10. Create `/users/uid1/studyPlan/bad..id` (invalid path ID format / mismatched `date`).
11. Create `/users/uid1/studyPlan/2026-12-17` when parent `/users/uid1` does not exist (orphaned write).
12. Update `/users/uid1/studyPlan/2026-12-17` with `note` > 400 chars or `topicIds` > 20 items (resource exhaustion).
