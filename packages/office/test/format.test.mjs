// SPDX-License-Identifier: Apache-2.0
// The office's copy of the GUI's harness marks and the done hint, pinned to the values the
// GUI's web/src/lib/format.ts gives today. Runs on src/format.ts: Node 22.18+ strips its types.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { harnessMark, STATE_HINT } from "../src/format.ts";

describe("harnessMark", () => {
  it("gives Devin and Grok Build the GUI's mark, name and hue", () => {
    assert.deepEqual(harnessMark("devin"), { glyph: "De", label: "Devin", hue: 20 });
    assert.deepEqual(harnessMark("grok-build"), { glyph: "Gb", label: "Grok Build", hue: 168 });
  });

  it("keeps the known harnesses as they were", () => {
    assert.deepEqual(harnessMark("claude-code"), { glyph: "Cl", label: "Claude Code", hue: 40 });
    assert.deepEqual(harnessMark("codex"), { glyph: "Cx", label: "Codex", hue: 150 });
  });

  it("initials an unknown name as the GUI does: two letters of one word, the initials of several", () => {
    assert.equal(harnessMark("goose").glyph, "Go");
    assert.equal(harnessMark("goose").label, "goose");
    assert.equal(harnessMark("qwen-code").glyph, "Qc");
    assert.equal(harnessMark("a.b_c").glyph, "Ab");
    assert.equal(harnessMark("x").glyph, "X");
    assert.equal(harnessMark("").glyph, "?");
  });

  it("hashes an unknown name to the GUI's hue", () => {
    assert.equal(harnessMark("goose").hue, 241);
    assert.equal(harnessMark("qwen-code").hue, 59);
  });
});

describe("STATE_HINT", () => {
  it("says done comes after a day of silence, as the GUI's DONE_AFTER_MS does", () => {
    assert.match(STATE_HINT.done, /silent for a day/);
    assert.doesNotMatch(STATE_HINT.done, /six hours/);
  });
});
