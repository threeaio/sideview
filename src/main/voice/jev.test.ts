import { test } from "node:test";
import assert from "node:assert/strict";
import { clientOptions } from "./jev.ts";

test("Eigene Adresse bekommt die Anfragen ohne zstd, api.typesafe.ai wie vom SDK vorgesehen", () => {
  const own = clientOptions({ apiKey: "k", baseUrl: "https://gateway.example" });
  assert.equal(own.baseURL, "https://gateway.example");
  assert.equal(own.compression, false);
  const typesafe = clientOptions({ apiKey: "k", baseUrl: "" });
  assert.equal("baseURL" in typesafe, false);
  assert.equal("compression" in typesafe, false);
});
