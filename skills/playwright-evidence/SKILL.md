---
name: playwright-evidence
description: Prove one user-visible behavior with Playwright Test in your own local or test app. Use for browser regression tests, empty and error states, retry flows, a failing trace, or evidence for review.
---

# Playwright evidence

Given an observable requirement and a project you can test, leave a passing browser check, a deliberate failure that exercises the same assertion, and the exact boundary of the evidence.

1. Locate the test config and existing tests for this journey. Identify the role, start state, action, visible outcome, and command you will use. Read the requirement before deriving the expected result.
2. Start with a normal case in the existing suite. Use stable role or label locators and Playwright's retrying assertions. If empty data and a failed request ask the user to do different things, test both. Assert the result a user sees after the action.
3. If the negative case depends on a service outage, use a synthetic response for the relevant request on an owned test page. Scope the route and clear it after the failure. If actual service behavior is part of the claim, run a separate check against the intended test backend.
4. In a disposable fixture, introduce one behavior fault that should fail your assertion. Keep the assertion unchanged. Run it with tracing and confirm that the intended assertion fails. A missing browser, timeout before the action, or setup failure is a different result. Remove the fault before using the check for review.
5. Record the candidate commit, environment, commands, observed results, failed assertion, and trace path. Review the trace for sensitive content before sharing. Name the paths, roles and real services the check exercised and any gap relevant to the claim.

Example: HTTP 200 with no orders should show “No orders yet.” A failed request should show “Orders are unavailable.” After clicking Retry, check that an order appears. On a disposable copy, change the error branch to show the empty text and verify that your test catches it.
