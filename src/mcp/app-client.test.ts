import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { bundledExecutable } from "./app-client.ts";

test("Programm der installierten App heißt wie productName", () => {
  const root = "/Applications/Sideview.app/Contents/Resources/app";
  const pkg = JSON.parse(fs.readFileSync(new URL("../../package.json", import.meta.url), "utf8")) as { productName: string };
  assert.equal(bundledExecutable(root), path.join("/Applications/Sideview.app/Contents/MacOS", pkg.productName));
});
