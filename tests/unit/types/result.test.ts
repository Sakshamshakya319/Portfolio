import { describe, expect, expectTypeOf, it } from "vitest";
import { err, isErr, isOk, ok, type Result } from "@/types/result";

describe("Result contract", () => {
  it("constructs success results and preserves falsy/object payloads", () => {
    const numResult = ok(0);
    const objResult = ok({ id: "proj-1", active: false });

    expect(numResult).toEqual({ ok: true, data: 0 });
    expect(objResult).toEqual({ ok: true, data: { id: "proj-1", active: false } });
    expect(isOk(numResult)).toBe(true);
    expect(isErr(numResult)).toBe(false);
  });

  it("constructs failure results and preserves structured errors", () => {
    const failure = err({ code: "NOT_FOUND", message: "Missing record" });

    expect(failure).toEqual({
      ok: false,
      error: { code: "NOT_FOUND", message: "Missing record" },
    });
    expect(isOk(failure)).toBe(false);
    expect(isErr(failure)).toBe(true);
  });

  it("narrows discriminated union branches cleanly in TypeScript", () => {
    const sample = (flag: boolean): Result<number, string> =>
      flag ? ok(42) : err("invalid");

    const positive = sample(true);
    if (isOk(positive)) {
      expectTypeOf(positive.data).toEqualTypeOf<number>();
      expect(positive.data).toBe(42);
    } else {
      throw new Error("Expected success branch");
    }

    const negative = sample(false);
    if (isErr(negative)) {
      expectTypeOf(negative.error).toEqualTypeOf<string>();
      expect(negative.error).toBe("invalid");
    } else {
      throw new Error("Expected failure branch");
    }
  });
});
