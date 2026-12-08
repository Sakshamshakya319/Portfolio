import { afterEach, describe, expect, it, vi } from "vitest";
import { isAppError } from "@/lib/errors/app-error";
import { parsePublicAppUrl } from "@/config/public-env";
import { siteConfig } from "@/config/site";

// Test-only guard: Next.js handles "server-only" via the "react-server" export condition.
vi.mock("server-only", () => ({}));

import { parseServerEnvironment, requireServerValue } from "@/config/server-env";

describe("Site and environment configuration", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("exposes expected static siteConfig defaults", () => {
    expect(siteConfig.name).toBe("Living Portfolio");
    expect(siteConfig.brand).toBe("Always Building");
    expect(siteConfig.studioName).toBe("Portfolio Studio");
    expect(siteConfig.defaultExperience).toBe("canvas");
    expect(siteConfig.routes.home).toBe("/");
  });

  it("parses optional and valid public app URLs according to environment policy", () => {
    expect(parsePublicAppUrl(undefined, "production")).toBeUndefined();
    expect(parsePublicAppUrl("   ", "production")).toBeUndefined();
    expect(parsePublicAppUrl("http://localhost:3000", "development")?.origin).toBe(
      "http://localhost:3000",
    );
    expect(parsePublicAppUrl("https://portfolio.example.com", "production")?.origin).toBe(
      "https://portfolio.example.com",
    );
  });

  it("rejects invalid public URLs without leaking the supplied value", () => {
    const secretLikeUrl = "https://user:synthetic_secret_pw@example.com";

    for (const [candidate, env] of [
      [secretLikeUrl, "production"],
      ["http://localhost:3000", "production"],
      ["http://127.0.0.1:3000", "production"],
      ["https://example.com/subpath", "production"],
      ["https://example.com?q=1", "production"],
      [" https://example.com ", "development"],
      ["ftp://example.com", "development"],
    ] as const) {
      let caught: unknown;
      try {
        parsePublicAppUrl(candidate, env);
      } catch (err) {
        caught = err;
      }

      expect(isAppError(caught)).toBe(true);
      if (isAppError(caught)) {
        expect(caught.code).toBe("INVALID_CONFIGURATION");
        expect(caught.message).toContain("NEXT_PUBLIC_APP_URL");
        expect(caught.message).not.toContain("synthetic_secret_pw");
      }
    }
  });

  it("validates injected server-only configuration and omits absent optional bindings", () => {
    const emptyEnv = parseServerEnvironment({});
    expect(emptyEnv.turnstileSecretKey).toBeUndefined();
    expect(emptyEnv.cloudflareAccessAudience).toBeUndefined();
    expect(emptyEnv.cloudflareAccessTeamDomain).toBeUndefined();

    const populatedEnv = parseServerEnvironment({
      turnstileSecretKey: "synthetic-turnstile-key",
      cloudflareAccessAudience: "synthetic-aud-tag",
      cloudflareAccessTeamDomain: "https://team.cloudflareaccess.com",
    });
    expect(populatedEnv.turnstileSecretKey).toBe("synthetic-turnstile-key");
    expect(populatedEnv.cloudflareAccessAudience).toBe("synthetic-aud-tag");
    expect(populatedEnv.cloudflareAccessTeamDomain?.origin).toBe(
      "https://team.cloudflareaccess.com",
    );
  });

  it("fails closed on blank or invalid server configuration while naming only the variable", () => {
    expect(() => requireServerValue(undefined, "TURNSTILE_SECRET_KEY")).toThrowError(
      /TURNSTILE_SECRET_KEY/,
    );
    expect(() => requireServerValue("   ", "CLOUDFLARE_ACCESS_AUD")).toThrowError(
      /CLOUDFLARE_ACCESS_AUD/,
    );
    expect(requireServerValue("synthetic-val", "TURNSTILE_SECRET_KEY")).toBe("synthetic-val");

    for (const badDomain of [
      "http://team.cloudflareaccess.com",
      "https://team.cloudflareaccess.com/login",
      "https://user:pass@team.cloudflareaccess.com",
      "not-a-domain",
    ]) {
      expect(() =>
        parseServerEnvironment({ cloudflareAccessTeamDomain: badDomain }),
      ).toThrowError(/CLOUDFLARE_ACCESS_TEAM_DOMAIN/);
    }
  });
});
