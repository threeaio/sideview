import assert from "node:assert/strict";
import { test } from "node:test";
import { imageReference } from "./image-reference.ts";

test("Verweis nennt Bild, id, Canvas, Datei und wie der Agent mehr erfährt", () => {
  const ref = imageReference("homepage", { id: "a1b2", title: "Hero · v2", path: "/tmp/hero-v2.png" });
  assert.equal(ref, 'Sideview image "Hero · v2" (id a1b2) on canvas "homepage", file /tmp/hero-v2.png. Details: sideview_get canvas "homepage".');
});

test("mit Herkunft und Fassungen", () => {
  const ref = imageReference("c", {
    id: "x",
    title: "Hero",
    path: "/p.png",
    origin: { kind: "figma", ref: "https://www.figma.com/design/abc?node-id=1-2", fetchedAt: "2026-12-05T10:00:00Z" },
    versions: [{} as never, {} as never],
  });
  assert.match(ref, /from https:\/\/www\.figma\.com\/design\/abc\?node-id=1-2, version 3 of 3\./);
});

test("Herkunft aus einer Datei wird nicht doppelt genannt", () => {
  const ref = imageReference("c", { id: "x", title: "T", path: "/a.png", origin: { kind: "file", ref: "/a.png", fetchedAt: "2026-12-05T10:00:00Z" } });
  assert.doesNotMatch(ref, /from/);
});
