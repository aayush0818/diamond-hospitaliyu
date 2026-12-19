import test from "node:test";
import assert from "node:assert/strict";
import {
  computeTossVector,
  getStackLayerTransform,
  shouldTossCard,
  wrapStackIndex,
} from "./lookbook-stack";

test("wrapStackIndex cycles smoothly across positive and negative cursors", () => {
  assert.equal(wrapStackIndex(0, 10), 0);
  assert.equal(wrapStackIndex(9, 10), 9);
  assert.equal(wrapStackIndex(10, 10), 0);
  assert.equal(wrapStackIndex(-1, 10), 9);
  assert.equal(wrapStackIndex(5, 0), 0);
});

test("shouldTossCard triggers on sufficient drag distance or thumb flick velocity", () => {
  assert.equal(shouldTossCard({ offsetX: 20, offsetY: 15, velocityX: 80, velocityY: 40 }), false);
  assert.equal(shouldTossCard({ offsetX: 95, offsetY: 0, velocityX: 20, velocityY: 0 }), true);
  assert.equal(shouldTossCard({ offsetX: 0, offsetY: -96, velocityX: 0, velocityY: -10 }), true);
  assert.equal(shouldTossCard({ offsetX: 24, offsetY: -12, velocityX: -480, velocityY: 0 }), true);
});

test("computeTossVector preserves flick quadrant and bounds angular tilt", () => {
  const rightFlick = computeTossVector({
    offsetX: 110,
    offsetY: -40,
    velocityX: 700,
    velocityY: -200,
  });
  assert.ok(rightFlick.x > 400);
  assert.ok(rightFlick.y < 0);
  assert.ok(rightFlick.rotate > 0 && rightFlick.rotate <= 28);

  const leftFlick = computeTossVector({
    offsetX: -120,
    offsetY: 50,
    velocityX: -900,
    velocityY: 250,
  });
  assert.ok(leftFlick.x < -400);
  assert.ok(leftFlick.y > 0);
  assert.ok(leftFlick.rotate < 0 && leftFlick.rotate >= -28);
});

test("getStackLayerTransform creates progressive 3D stack depth, tilt, and z-order", () => {
  const front = getStackLayerTransform(0);
  const middle = getStackLayerTransform(1);
  const back = getStackLayerTransform(2);

  assert.equal(front.scale, 1);
  assert.equal(front.zIndex, 3);
  assert.ok(middle.scale < front.scale && back.scale < middle.scale);
  assert.ok(middle.zIndex > back.zIndex && front.zIndex > middle.zIndex);
  assert.ok(middle.rotate > front.rotate && back.rotate > middle.rotate);
});
