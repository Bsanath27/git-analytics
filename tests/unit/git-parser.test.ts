import { describe, expect, test } from "vitest";
import { getCommitActivityByDay, getFileChangeFrequency } from "../../lib/git-parser";

describe("git-parser helpers", () => {
  test("aggregates file change frequency", () => {
    const commits = [
      {
        hash: "a",
        author: "Alice",
        email: "a@test.com",
        date: new Date("2026-01-01"),
        message: "first",
        files: [
          { path: "src/a.ts", additions: 1, deletions: 0, status: "M" as const },
          { path: "src/b.ts", additions: 2, deletions: 0, status: "M" as const },
        ],
        stats: { additions: 3, deletions: 0, total: 3 },
      },
      {
        hash: "b",
        author: "Bob",
        email: "b@test.com",
        date: new Date("2026-01-02"),
        message: "second",
        files: [{ path: "src/a.ts", additions: 3, deletions: 1, status: "M" as const }],
        stats: { additions: 3, deletions: 1, total: 4 },
      },
    ];

    const frequency = getFileChangeFrequency(commits);
    expect(frequency.get("src/a.ts")).toBe(2);
    expect(frequency.get("src/b.ts")).toBe(1);
  });

  test("aggregates commits by day", () => {
    const commits = [
      {
        hash: "a",
        author: "Alice",
        email: "a@test.com",
        date: new Date("2026-01-01T10:00:00Z"),
        message: "first",
        files: [],
        stats: { additions: 0, deletions: 0, total: 0 },
      },
      {
        hash: "b",
        author: "Bob",
        email: "b@test.com",
        date: new Date("2026-01-01T13:00:00Z"),
        message: "second",
        files: [],
        stats: { additions: 0, deletions: 0, total: 0 },
      },
      {
        hash: "c",
        author: "Bob",
        email: "b@test.com",
        date: new Date("2026-01-02T13:00:00Z"),
        message: "third",
        files: [],
        stats: { additions: 0, deletions: 0, total: 0 },
      },
    ];

    const byDay = getCommitActivityByDay(commits);
    expect(byDay.get("2026-01-01")).toBe(2);
    expect(byDay.get("2026-01-02")).toBe(1);
  });
});
