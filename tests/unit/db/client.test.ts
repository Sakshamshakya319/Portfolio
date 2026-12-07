import { describe, expect, it, vi } from "vitest";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";

vi.mock("server-only", () => ({}));

const { getCloudflareContextMock } = vi.hoisted(() => ({
  getCloudflareContextMock: vi.fn(),
}));

vi.mock("@opennextjs/cloudflare", () => ({
  getCloudflareContext: getCloudflareContextMock,
}));

import { createDrizzleClient, getD1Binding, getDb } from "@/db/client";
import {
  DEFAULT_SITE_SETTINGS_KEY,
  getSiteSettings,
  upsertSiteSettings,
} from "@/db/queries/site-settings";

function createFakeD1Binding(): D1Database {
  const preparedStatement = {
    bind: vi.fn().mockReturnThis(),
    first: vi.fn().mockResolvedValue(null),
    run: vi.fn().mockResolvedValue({ success: true, results: [], meta: {} }),
    all: vi.fn().mockResolvedValue({ success: true, results: [], meta: {} }),
    raw: vi.fn().mockResolvedValue([]),
  } as unknown as D1PreparedStatement;

  return {
    prepare: vi.fn(() => preparedStatement),
    batch: vi.fn().mockResolvedValue([]),
    exec: vi.fn().mockResolvedValue({ count: 0, duration: 0 }),
    withSession: vi.fn(),
    dump: vi.fn().mockResolvedValue(new ArrayBuffer(0)),
  } as unknown as D1Database;
}

describe("Cloudflare D1 client and Drizzle integration", () => {
  it("resolves D1 binding and creates a Drizzle client when env.DB is present", async () => {
    const fakeD1 = createFakeD1Binding();
    getCloudflareContextMock.mockResolvedValue({ env: { DB: fakeD1 } });

    const binding = await getD1Binding();
    expect(binding).toBe(fakeD1);

    const db = await getDb();
    expect(db.$client).toBe(fakeD1);
  });

  it("throws AppError(SERVICE_UNAVAILABLE) when Cloudflare context fails", async () => {
    getCloudflareContextMock.mockRejectedValue(new Error("No worker context"));

    await expect(getD1Binding()).rejects.toMatchObject({
      name: "AppError",
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      httpStatus: 503,
    });
  });

  it("throws AppError(SERVICE_UNAVAILABLE) when env.DB binding is missing or malformed", async () => {
    getCloudflareContextMock.mockResolvedValue({ env: {} });

    await expect(getD1Binding()).rejects.toBeInstanceOf(AppError);
    await expect(getD1Binding()).rejects.toMatchObject({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
    });
  });

  it("reads and upserts site_settings records through parameterized Drizzle queries", async () => {
    const rawMock = vi
      .fn()
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([
        ["default", "Living Portfolio", "Always Building", "obsidian", 1733184000000],
      ]);

    const bindMock = vi.fn(() => ({
      raw: rawMock,
      all: vi.fn(),
      first: vi.fn(),
      run: vi.fn(),
    }));

    const fakeD1 = {
      prepare: vi.fn(() => ({ bind: bindMock })),
      batch: vi.fn().mockResolvedValue([]),
      exec: vi.fn(),
      withSession: vi.fn(),
      dump: vi.fn(),
    } as unknown as D1Database;

    const db = createDrizzleClient(fakeD1);

    const missing = await getSiteSettings(db);
    expect(missing).toBeNull();
    expect(fakeD1.prepare).toHaveBeenCalledWith(
      expect.stringContaining('from "site_settings"'),
    );
    expect(bindMock).toHaveBeenCalledWith(DEFAULT_SITE_SETTINGS_KEY, 1);

    const saved = await upsertSiteSettings(db, {
      key: DEFAULT_SITE_SETTINGS_KEY,
      siteName: "Living Portfolio",
      brandTagline: "Always Building",
      activeExperience: "obsidian",
      updatedAt: 1733184000000,
    });

    expect(saved).toEqual({
      key: "default",
      siteName: "Living Portfolio",
      brandTagline: "Always Building",
      activeExperience: "obsidian",
      updatedAt: 1733184000000,
    });
    expect(fakeD1.prepare).toHaveBeenLastCalledWith(
      expect.stringContaining('insert into "site_settings"'),
    );
  });
});
