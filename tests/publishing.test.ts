import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";
import { buildCalendar } from "../src/lib/publishing/calendar.ts";
import { addDays, isDateKey, toDateKey } from "../src/lib/publishing/dates.ts";
import { buildGrid } from "../src/lib/publishing/grid.ts";
import { parsePublications } from "../src/lib/publishing/parse.ts";
import { computeStats } from "../src/lib/publishing/stats.ts";
import log from "../src/content/publishing/publications.json" with { type: "json" };
import type { Publication } from "../src/types/publishing.ts";

const video = (date: string): Publication => ({
  date,
  title: null,
  cover: null,
  video: null,
  posts: [{ platform: "instagram", url: null, version: null }],
});

const calendar = (today: string, dates: string[], startDate: string | null) =>
  buildCalendar({
    startDate,
    lengthDays: 365,
    today,
    publications: dates.map(video),
  });

describe("dates", () => {
  it("uses the Berlin calendar day, not the UTC one", () => {
    const lateEvening = new Date("2026-11-26T23:30:00Z");
    assert.equal(toDateKey(lateEvening, "Europe/Berlin"), "2026-11-27");
  });

  it("does not skip days across the daylight saving change", () => {
    assert.equal(addDays("2027-03-27", 1), "2027-03-28");
    assert.equal(addDays("2027-03-28", 1), "2027-03-29");
  });

  it("rejects impossible dates", () => {
    assert.equal(isDateKey("2026-02-30"), false);
    assert.equal(isDateKey("2026-11-26"), true);
  });
});

describe("calendar", () => {
  it("never marks a day as published just because it has passed", () => {
    const days = calendar("2026-11-05", ["2026-11-02"], "2026-11-01");
    assert.deepEqual(
      days.slice(0, 6).map((day) => day.status),
      ["missed", "published", "missed", "missed", "pending", "future"],
    );
  });

  it("ignores entries dated in the future", () => {
    const days = calendar("2026-11-01", ["2026-11-03"], "2026-11-01");
    assert.equal(days[2]?.status, "future");
    assert.equal(computeStats(days).totalPosts, 0);
  });

  it("shows no missed days while the start date is unknown", () => {
    const days = calendar("2026-11-26", [], null);
    assert.equal(days.length, 365);
    assert.equal(days[0]?.status, "pending");
    assert.equal(days.filter((day) => day.status === "missed").length, 0);
  });
});

describe("statistics", () => {
  it("keeps the current streak alive while today is pending", () => {
    const days = calendar("2026-11-04", ["2026-11-02", "2026-11-03"], "2026-11-01");
    assert.equal(computeStats(days).currentStreak, 2);
  });

  it("resets the current streak after a missed day", () => {
    const days = calendar("2026-11-04", ["2026-11-01", "2026-11-02"], "2026-11-01");
    const stats = computeStats(days);
    assert.equal(stats.currentStreak, 0);
    assert.equal(stats.longestStreak, 2);
  });

  it("counts videos and active days separately", () => {
    const days = calendar("2026-11-02", ["2026-11-01", "2026-11-01"], "2026-11-01");
    const stats = computeStats(days);
    assert.equal(stats.activeDays, 1);
    assert.equal(stats.totalPosts, 2);
    assert.equal(stats.dayNumber, 2);
    assert.equal(stats.progress, 1 / 365);
  });
});

describe("grid", () => {
  it("aligns the first week to Monday", () => {
    // 1 November 2026 is a Sunday.
    const grid = buildGrid(calendar("2026-11-01", [], "2026-11-01"));
    assert.equal(grid.offset, 6);
    assert.equal(grid.weeks, 53);
  });
});

describe("publication log validation", () => {
  it("accepts a valid entry", () => {
    const [entry] = parsePublications([
      { date: "2026-11-01", posts: [{ platform: "tiktok" }] },
    ]);
    assert.equal(entry?.posts[0]?.url, null);
  });

  it("accepts a confirmed day without a recorded platform", () => {
    const entries = parsePublications([{ date: "2026-11-01", posts: [] }]);
    assert.deepEqual(entries[0]?.posts, []);
    const days = buildCalendar({
      startDate: "2026-11-01",
      lengthDays: 1,
      today: "2026-11-01",
      publications: entries,
    });
    assert.equal(days[0]?.status, "published");
  });

  it("only accepts local media, and a video only with its poster", () => {
    const entry = { date: "2026-11-01", posts: [] };
    assert.throws(
      () => parsePublications([{ ...entry, cover: "https://cdn.example/a.jpg" }]),
      /inside \/public/,
    );
    assert.throws(
      () => parsePublications([{ ...entry, video: "/videos/reels/a.mp4" }]),
      /needs a "cover"/,
    );
  });

  it("references only media files that exist", () => {
    const materials = parsePublications(log).flatMap((publication) => [
      publication,
      ...publication.posts.flatMap((post) => post.version ?? []),
    ]);
    for (const { cover, video } of materials) {
      for (const file of [cover, video]) {
        if (file) assert.ok(existsSync(`public${file}`), `missing public${file}`);
      }
    }
  });

  it("explains what is wrong", () => {
    assert.throws(
      () => parsePublications([{ date: "01.11.2026", posts: [] }]),
      /entry 1: "date"/,
    );
    assert.throws(
      () => parsePublications([{ date: "2026-11-01", posts: [{ platform: "youtube" }] }]),
      /platform/,
    );
  });
});
