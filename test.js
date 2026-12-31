// Optional automated tests: node test.js
const assert = require("node:assert/strict");
const { convert } = require("./converter.js");
function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-7, `${actual} != ${expected}`);
}
close(convert(1, "length", "m", "mm"), 1000);
close(convert(1, "length", "ft", "in"), 12);
close(convert(2, "force", "kN", "N"), 2000);
close(convert(1, "pressure", "bar", "kPa"), 100);
close(convert(32, "temperature", "°F", "°C"), 0);
close(convert(100, "temperature", "°C", "°F"), 212);
close(convert(0, "temperature", "°C", "K"), 273.15);
assert.throws(() => convert(NaN, "length", "m", "mm"));
assert.throws(() => convert(1, "length", "N", "m"));
assert.throws(() => convert(-1, "temperature", "K", "°C"));
console.log("All converter tests passed.");
