import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const repoRoot = process.cwd();

function collectTsFiles(relativeDir: string): string[] {
  const absoluteDir = path.join(repoRoot, relativeDir);
  if (!fs.existsSync(absoluteDir)) {
    return [];
  }

  const results: string[] = [];
  for (const entry of fs.readdirSync(absoluteDir, { withFileTypes: true })) {
    const relPath = path.join(relativeDir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectTsFiles(relPath));
    } else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) {
      results.push(relPath);
    }
  }
  return results;
}

describe("Server/client execution boundaries and Workers compatibility invariants", () => {
  it("guards every module under src/server/ with import 'server-only'", () => {
    const serverFiles = collectTsFiles("src/server");
    expect(serverFiles.length).toBeGreaterThan(0);

    for (const relPath of serverFiles) {
      const content = fs.readFileSync(path.join(repoRoot, relPath), "utf8");
      const hasServerOnly =
        content.includes('import "server-only"') || content.includes("import 'server-only'");
      expect(hasServerOnly, `${relPath} must import "server-only"`).toBe(true);
    }

    const serverEnvContent = fs.readFileSync(
      path.join(repoRoot, "src/config/server-env.ts"),
      "utf8",
    );
    expect(serverEnvContent).toContain('import "server-only"');

    const dbRuntimeFiles = ["src/db/client.ts", ...collectTsFiles("src/db/queries")];
    for (const relPath of dbRuntimeFiles) {
      const content = fs.readFileSync(path.join(repoRoot, relPath), "utf8");
      const hasServerOnly =
        content.includes('import "server-only"') || content.includes("import 'server-only'");
      expect(hasServerOnly, `${relPath} must import "server-only"`).toBe(true);
    }
  });

  it("prevents runtime-neutral layers from importing server-only or @/server/*", () => {
    const neutralDirs = ["src/types", "src/constants", "src/lib"];
    for (const dir of neutralDirs) {
      for (const relPath of collectTsFiles(dir)) {
        const content = fs.readFileSync(path.join(repoRoot, relPath), "utf8");
        expect(content).not.toMatch(/from\s+['"]server-only['"]/);
        expect(content).not.toMatch(/import\s+['"]server-only['"]/);
        expect(content).not.toContain("@/server/");
        expect(content).not.toContain("server-env");
      }
    }
  });

  it("prevents Client Components from importing server-only configuration or @/server/*", () => {
    const appAndComponentFiles = [
      ...collectTsFiles("src/components"),
      ...collectTsFiles("src/app"),
    ];

    for (const relPath of appAndComponentFiles) {
      const content = fs.readFileSync(path.join(repoRoot, relPath), "utf8");
      const trimmed = content.trimStart();
      const isClientComponent =
        trimmed.startsWith('"use client"') || trimmed.startsWith("'use client'");

      if (isClientComponent) {
        expect(content, `${relPath} is a Client Component`).not.toContain("@/server/");
        expect(content, `${relPath} is a Client Component`).not.toContain("@/config/server-env");
        expect(content, `${relPath} is a Client Component`).not.toMatch(
          /import\s+['"]server-only['"]/,
        );
      }
    }
  });

  it("ensures shared source modules avoid Node-only filesystem/process-spawning APIs", () => {
    const allSrcFiles = collectTsFiles("src");
    expect(allSrcFiles.length).toBeGreaterThan(0);

    for (const relPath of allSrcFiles) {
      const content = fs.readFileSync(path.join(repoRoot, relPath), "utf8");
      expect(content, `${relPath} imports Node-only API`).not.toMatch(
        /from\s+['"](node:)?(fs|child_process|net|tls|dns|dgram|cluster|worker_threads)['"]/,
      );
    }
  });
});
