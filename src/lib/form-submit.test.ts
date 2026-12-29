import { describe, expect, it, vi } from "vitest";
import { saveThenReset } from "./form-submit";

describe("preserving form input", () => {
  it("keeps input when a save fails", async () => {
    const reset = vi.fn();
    await expect(saveThenReset(() => Promise.reject(new Error("Save rejected")), reset)).rejects.toThrow("Save rejected");
    expect(reset).not.toHaveBeenCalled();
  });
  it("clears input only after a successful save resolves", async () => {
    const reset = vi.fn();
    let resolve!: () => void;
    const saved = new Promise<void>((done) => { resolve = done; });
    const pending = saveThenReset(() => saved, reset);
    expect(reset).not.toHaveBeenCalled();
    resolve();
    await pending;
    expect(reset).toHaveBeenCalledOnce();
  });
});