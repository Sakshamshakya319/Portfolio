import { spawn } from "node:child_process";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const nextCli = resolve(projectRoot, "node_modules/next/dist/bin/next");
const port = Number.parseInt(process.env.PORTFOLIO_SMOKE_PORT ?? "3214", 10);
const origin = `http://127.0.0.1:${port}`;
const child = spawn(
  process.execPath,
  [nextCli, "start", "--hostname", "127.0.0.1", "--port", String(port)],
  { cwd: projectRoot, env: process.env, stdio: "ignore", windowsHide: true },
);

async function request(path) {
  return fetch(new URL(path, origin), { redirect: "manual" });
}

function fail(message) {
  throw new Error(`Smoke check failed: ${message}`);
}

async function waitForServer() {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      fail(`Next.js server exited before becoming ready (${child.exitCode}).`);
    }
    try {
      const response = await request("/contact");
      if (response.status === 200) return;
    } catch {
      // The server is still starting.
    }
    await delay(500);
  }
  fail("Next.js server did not serve /about within 30 seconds.");
}

try {
  await waitForServer();

  const publicPage = await request("/contact");
  if (publicPage.status !== 200) {
    fail(`/contact returned HTTP ${publicPage.status}, expected 200.`);
  }

  const loginResponse = await request("/admin/login");
  const loginHtml = await loginResponse.text();
  if (loginResponse.status !== 200 || !loginHtml.includes("<form")) {
    fail(`/admin/login did not render a login form (HTTP ${loginResponse.status}).`);
  }

  const resumeWorkspaceResponse = await request("/admin/resume");
  if (
    resumeWorkspaceResponse.status !== 307 ||
    resumeWorkspaceResponse.headers.get("location") !== "/admin/login"
  ) {
    fail("/admin/resume did not redirect an unauthenticated visitor to /admin/login.");
  }

  const resumeAdminApiResponse = await request("/api/admin/resume");
  if (resumeAdminApiResponse.status !== 401) {
    fail(`/api/admin/resume returned HTTP ${resumeAdminApiResponse.status} without an admin session.`);
  }

  const sensitiveQueryResponse = await request(
    "/admin/login?email=ci-smoke-sensitive-5e91%40example.invalid&password=ci-smoke-password-2f84&otp=ci-smoke-otp-7a31",
  );
  if (sensitiveQueryResponse.status === 307) {
    const location = sensitiveQueryResponse.headers.get("location");
    if (location !== "/admin/login") {
      fail(`sensitive login data redirected to unexpected location ${location}.`);
    }
    if (
      sensitiveQueryResponse.headers.get("referrer-policy") !== "no-referrer" ||
      !sensitiveQueryResponse.headers.get("cache-control")?.includes("no-store")
    ) {
      fail("clean login redirect is missing no-referrer or no-store headers.");
    }
  } else if (sensitiveQueryResponse.status === 200) {
    const html = await sensitiveQueryResponse.text();
    if (
      [
        "ci-smoke-sensitive-5e91@example.invalid",
        "ci-smoke-password-2f84",
        "ci-smoke-otp-7a31",
      ].some((value) => html.includes(value))
    ) {
      fail("login response reflected sensitive query values.");
    }
  } else {
    fail(`sensitive-query login returned HTTP ${sensitiveQueryResponse.status}.`);
  }

  const unsupportedMethod = await request("/api/admin/auth/request-otp");
  if (unsupportedMethod.status !== 405) {
    fail(`request-otp accepted unsupported GET (HTTP ${unsupportedMethod.status}).`);
  }

  console.log("Smoke checks passed: public route, login form, résumé admin guards, sensitive-query handling, and OTP method guard.");
} finally {
  if (child.exitCode === null) {
    const exited = once(child, "exit");
    child.kill();
    await Promise.race([exited, delay(5000)]);
  }
}
