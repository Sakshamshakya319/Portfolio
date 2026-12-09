# GitHub Actions CI Repair Prompt

Audit and repair the Living Portfolio repository's GitHub Actions checks using the actual failed run and source files as evidence. Preserve existing work and do not use `--passWithNoTests` or skip checks to make CI appear green.

The failure began on run #4 at commit `c4598bf`: Vitest reported `No test files found` because the commit had no files matching `tests/**/*.test.ts`. After restoring tests, CI also revealed that `npm run test:smoke` referenced a missing `scripts/smoke-test.mjs`. Use unique fixture markers in smoke checks to avoid false positives from generic HTML content.

Verify that the admin login route redirects requests containing sensitive query keys before rendering, and that login and auth responses receive `Cache-Control: no-store` and `Referrer-Policy: no-referrer`. Add regression tests for the query-key guard and HTTP smoke behavior. Keep the workflow strict and retain meaningful coverage.

Run `npm run typecheck`, `npm run lint`, `npm run test:coverage`, `npm run build`, and `npm run test:smoke`. Then inspect a fresh GitHub Actions run and confirm each step passes. Report any remaining warnings separately from failures. Do not deploy the application.
