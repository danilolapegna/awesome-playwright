# Test an orders page when its API is unavailable

An empty orders list tells an operator there is nothing waiting to ship. An unavailable orders list asks the operator to retry. This recipe keeps those outcomes distinct and checks that Retry actually restores the data.

## Install and run

You need Git, Node.js 20 or later, npm and Chromium. Installation downloads the pinned dependencies and browser. The fixture binds to `127.0.0.1:4177` and uses a synthetic order. It needs no accounts.

```bash
git clone https://github.com/danilolapegna/awesome-playwright.git
cd awesome-playwright/recipes/orders-recovery
npm ci --ignore-scripts
npx playwright install chromium
npm test
```

Expect three passing tests. Playwright starts and stops the local server. If port 4177 is in use, close the other process if it belongs to you, or change the port in both [the configuration](playwright.config.ts) and [the server](server.mjs). On Linux, use `npx playwright install --with-deps chromium` if system libraries are missing and you can install them.

## What the tests prove

| Request | Expected in the browser |
|---|---|
| 200 with order 1042 from the fixture | The list shows order 1042. |
| 200 with an empty array, simulated in Playwright | The page shows “No orders yet.” |
| 503 on the first request, then 200 from the fixture | The page shows “Orders are unavailable.” and offers Retry. Clicking Retry restores order 1042. |

The [tests](tests/orders.spec.ts) check one visible result for each state. The recovery test also checks status codes. It uses [route.fulfill](https://playwright.dev/docs/mock) once, so clicking Retry exercises the fixture's real endpoint.

## Capture a failing trace

Flip on one fault in the fixture. A failed request will now display the empty message. The test stays the same.

```bash
npm run test:fault
```

Expect exit 1 and a failed assertion with expected “Orders are unavailable.” and received “No orders yet.” Playwright prints the path to `trace.zip`. Open it before the next test run replaces the output directory:

```bash
npx playwright show-trace test-results/orders-recovers-after-an-unavailable-response/trace.zip
```

If your runner prints a different path, use the one it printed. In [Trace Viewer](https://playwright.dev/docs/trace-viewer), open **Network** and find the 503 from `/api/orders`. Then select the failed assertion in **Actions** and inspect the page snapshot. Together they explain why an operator would have seen an empty list during the outage. Run `npm test` again to return to the healthy fixture.

![Trace Viewer shows a 503 response for orders, a failed text assertion, and a page snapshot that reads No orders yet.](trace-viewer.png)

## Adapt this to your app

Use your app's real user journey, role-based locators, and expected words. Simulate the failed response in a test environment, then check both the visible recovery action and what happens after clicking it. Keep a separate check that actually reaches your staging backend when its behavior is part of the release claim. Inspect traces before sharing them: traces from real applications can contain data from page snapshots or network traffic.
