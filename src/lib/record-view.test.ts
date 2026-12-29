import { describe, expect, it } from "vitest";
import { recordPage } from "./record-view";

const rows = [
  { id: "1", name: "Zeta", status: "active", owner: "Ava", tag: "EU" },
  { id: "2", name: "Alpha", status: "pending", owner: "Marcus" },
  { id: "3", name: "Beta", status: "active", owner: "Ava" },
  { id: "4", name: "Gamma", status: "archived", owner: "Noor" },
];
describe("workspace record controls", () => {
  it("searches names, IDs, owners and tags without altering the source", () => {
    expect(recordPage(rows, "ava", "", "", 1).total).toBe(2);
    expect(recordPage(rows, "EU", "", "", 1).rows.map((r) => r.id)).toEqual(["1"]);
    expect(recordPage(rows, "2", "", "", 1).rows.map((r) => r.id)).toEqual(["2"]);
    expect(rows[0]?.name).toBe("Zeta");
  });
  it("combines search with an exact status filter", () => {
    expect(recordPage(rows, "ava", "pending", "", 1).total).toBe(0);
    expect(recordPage(rows, "", "archived", "", 1).total).toBe(1);
  });
  it("sorts and paginates the matching rows with truthful counts", () => {
    const first = recordPage(rows, "", "", "name", 1);
    expect(first.rows.map((r) => r.name)).toEqual(["Alpha", "Beta", "Gamma"]);
    expect(first.total).toBe(4);
    expect(recordPage(rows, "", "", "name", 2).rows.map((r) => r.name)).toEqual(["Zeta"]);
    expect(recordPage(rows, "", "", "", 99).current).toBe(2);
    expect(recordPage(rows, "absent", "", "", 99).current).toBe(1);
  });
});