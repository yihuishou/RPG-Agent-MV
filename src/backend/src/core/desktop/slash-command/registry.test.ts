import { test } from "node:test";
import assert from "node:assert/strict";
import { SLASH_COMMANDS, getSlashCommand } from "./registry.ts";

test("registry lists compact, help, tokens and plot-route", () => {
  const names = SLASH_COMMANDS.map((command) => command.name).sort();
  assert.deepEqual(names, ["compact", "help", "plot-route", "tokens"]);
});

test("getSlashCommand returns null for unknown", () => {
  assert.equal(getSlashCommand("foo"), null);
});

test("getSlashCommand resolves tokens command case-insensitively", () => {
  assert.equal(getSlashCommand("TOKENS")?.name, "tokens");
});
