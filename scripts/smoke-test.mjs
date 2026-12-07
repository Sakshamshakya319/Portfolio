import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";

const repoRoot = process.cwd();
const nextBinPath = path.join(repoRoot, "node_modules", "next", "dist", "bin", "next");
const buildIdPath = path.join(repoRoot, ".next", "BUILD_ID");

if (!fs.existsSync(nextBinPath)) {
  console.error("Smoke test failed: Next.js CLI binary not found. Run npm install first.");
  process.exit(1);
}

if (!fs.existsSync(buildIdPath)) {
  console.error("Smoke test failed: Production build not found (.next/BUILD_ID missing). Run npm run build first.");
  process.exit(1);
}

function getAvailablePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        server.close(() => reject(new Error("Could not resolve ephemeral port.")));
        return;
      }
      const { port } = address;
      server.close((closeErr) => {
        if (closeErr) reject(closeErr);
        else resolve(port);
      });
    });
  });
}

async function fetchWithTimeout(url, timeoutMs = 5000) {
  const response = await fetch(url, {
    redirect: "manual",
    signal: AbortSignal.timeout(timeoutMs),
  });
  const body = await response.text();
  return { status: response.status, headers: response.headers, body };
}

async function waitForServerReady(baseUrl, child, getLogs, maxAttempts = 25, delayMs = 400) {
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    if (child.exitCode !== null) {
      throw new Error(
        `Next.js server exited prematurely with code ${child.exitCode}.\n${getLogs()}`,
      );
    }

    try {
      const response = await fetch(`${baseUrl}/`, {
        redirect: "manual",
        signal: AbortSignal.timeout(1500),
      });
      if (response.status > 0) {
        return;
      }
    } catch {
      // Server still starting; retry within bounded window.
    }

    await new Promise((resolve) => setTimeout(resolve, delayMs));
  }

  throw new Error(`Timed out waiting for Next.js server readiness at ${baseUrl}.\n${getLogs()}`);
}

async function stopChildProcess(child) {
  if (!child || child.exitCode !== null) {
    return;
  }

  await new Promise((resolve) => {
    const forceTimer = setTimeout(() => {
      try {
        child.kill("SIGKILL");
      } catch {
        // Ignore if already exited.
      }
      resolve();
    }, 3000);

    child.once("exit", () => {
      clearTimeout(forceTimer);
      resolve();
    });

    try {
      child.kill("SIGTERM");
    } catch {
      clearTimeout(forceTimer);
      resolve();
    }
  });
}

async function runSmokeTests() {
  const port = await getAvailablePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  let stdout = "";
  let stderr = "";

  const child = spawn(process.execPath, [nextBinPath, "start", "-H", "127.0.0.1", "-p", String(port)], {
    cwd: repoRoot,
    env: {
      ...process.env,
      NODE_ENV: "production",
    },
    stdio: ["ignore", "pipe", "pipe"],
  });

  child.stdout?.on("data", (chunk) => {
    stdout += chunk.toString();
  });
  child.stderr?.on("data", (chunk) => {
    stderr += chunk.toString();
  });

  const getLogs = () => `stdout:\n${stdout}\nstderr:\n${stderr}`;

  try {
    await waitForServerReady(baseUrl, child, getLogs);

    // 1. Homepage check
    const home = await fetchWithTimeout(`${baseUrl}/`);
    assert.equal(home.status, 200, `Expected / to return HTTP 200, got ${home.status}`);
    assert.ok(home.body.includes("Saksham Shakya"), "Homepage missing author identity");
    assert.ok(home.body.includes("Living Portfolio"), "Homepage missing portfolio title");
    assert.ok(home.body.includes("Always Building"), "Homepage missing brand identity");
    assert.ok(home.body.includes('aria-label="Primary navigation"'), "Homepage missing primary nav");
    assert.ok(home.body.includes("Home"), "Homepage missing Home link");
    console.log("[PASS] GET / -> HTTP 200 (identity, brand, and primary navigation verified)");

    // 2. Multi-page public routes check
    const publicRoutes = [
      { path: "/work", marker: "Selected Work" },
      { path: "/work/living-portfolio", marker: "Living Portfolio" },
      { path: "/about", marker: "Engineering Principles" },
      { path: "/blog", marker: "Digital Journal" },
      { path: "/blog/edge-first-nextjs-boundaries", marker: "Cloudflare Workers" },
      { path: "/lab", marker: "Developer Lab" },
      { path: "/lab/polyhedral-lattice", marker: "Polyhedral Lattice Projection" },
      { path: "/now", marker: "Current focus" },
      { path: "/contact", marker: "Inquiry Channel Status" },
      { path: "/resume", marker: "Core Engineering Capabilities" },
    ];

    for (const route of publicRoutes) {
      const response = await fetchWithTimeout(`${baseUrl}${route.path}`);
      assert.equal(
        response.status,
        200,
        `Expected ${route.path} to return HTTP 200, got ${response.status}`,
      );
      assert.ok(
        response.body.includes(route.marker),
        `Route ${route.path} missing expected marker "${route.marker}"`,
      );
      console.log(`[PASS] GET ${route.path} -> HTTP 200`);
    }

    // 3. Sitemap check (must exclude /admin)
    const sitemap = await fetchWithTimeout(`${baseUrl}/sitemap.xml`);
    assert.equal(sitemap.status, 200, `Expected /sitemap.xml to return HTTP 200, got ${sitemap.status}`);
    assert.ok(sitemap.body.includes("/work/living-portfolio"), "Sitemap missing project route");
    assert.ok(!sitemap.body.includes("/admin"), "Sitemap must exclude /admin");
    console.log("[PASS] GET /sitemap.xml -> HTTP 200 (public entries verified, /admin excluded)");

    // 4. Administrative route check (fail-closed unavailable state)
    const admin = await fetchWithTimeout(`${baseUrl}/admin`);
    assert.equal(admin.status, 200, `Expected /admin unavailable page HTTP 200, got ${admin.status}`);
    assert.ok(admin.body.includes("Portfolio Studio"), "/admin missing Studio heading");
    assert.ok(
      admin.body.includes("Administrative workspace unavailable"),
      "/admin missing fail-closed unavailable message",
    );
    assert.ok(!admin.body.includes("<form"), "/admin must not expose management forms");
    assert.ok(admin.body.includes("noindex"), "/admin missing noindex crawler metadata");
    console.log("[PASS] GET /admin -> HTTP 200 (fail-closed unavailable state and noindex verified)");

    // 5. Nonexistent static & dynamic slug route checks (404 recovery)
    for (const missingPath of [
      "/smoke-test-nonexistent-route",
      "/work/nonexistent-project-slug",
      "/blog/nonexistent-article-slug",
    ]) {
      const missing = await fetchWithTimeout(`${baseUrl}${missingPath}`);
      assert.equal(
        missing.status,
        404,
        `Expected unknown route ${missingPath} to return HTTP 404, got ${missing.status}`,
      );
      assert.ok(missing.body.includes("Page not found"), "404 page missing expected heading");
      assert.ok(missing.body.includes("Return home"), "404 page missing homepage recovery link");
      console.log(`[PASS] GET ${missingPath} -> HTTP 404 (not-found recovery verified)`);
    }

    console.log("ALL HTTP SMOKE TESTS PASSED!");
  } finally {
    await stopChildProcess(child);
  }
}

runSmokeTests().catch((error) => {
  console.error("Smoke test failed:", error instanceof Error ? error.message : error);
  process.exit(1);
});
