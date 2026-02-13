# Specification

## Summary
**Goal:** Save completed study sessions and display them in a “Past Sessions” history list using the label format "MM/DD/YY - SUBJECT - XX%".

**Planned changes:**
- On session completion (when the user finishes the last question and reaches results), capture the user’s local completion date and save a lightweight past-session record on the frontend (date, subject label, final accuracy percent).
- Add a “Past Sessions” UI list that renders each saved record as a single-line label formatted exactly as "MM/DD/YY - SUBJECT - XX%".

**User-visible outcome:** After finishing a study session, users will see it added to a “Past Sessions” list, displayed as a label like "02/13/26 - Math - 80%".
