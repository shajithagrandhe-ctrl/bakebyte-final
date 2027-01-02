const { test } = require("node:test");
const assert = require("node:assert/strict");
const { activeSectionIndex } = require("../src/section-navigation.ts");

test("navigation follows section boundaries in either scroll direction", () => {
  assert.equal(activeSectionIndex([120, 1500, 9000], 154), 0);
  assert.equal(activeSectionIndex([-1400, 154, 7500], 154), 1);
  assert.equal(activeSectionIndex([-9000, -7600, 100], 154), 2);
  assert.equal(activeSectionIndex([-1300, 200, 7600], 154), 0);
  assert.equal(activeSectionIndex([], 154), -1);
});
