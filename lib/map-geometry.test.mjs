import assert from "node:assert/strict";
import { test } from "node:test";

import { distanceMiles, inZipArea } from "./map-geometry.ts";

test("ZIP polygon includes interior points but excludes its holes and bounding-box neighbors", () => {
  const area = {
    bbox: [0, 0, 10, 10],
    geometry: { type: "Polygon", coordinates: [
      [[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]],
      [[4, 4], [6, 4], [6, 6], [4, 6], [4, 4]],
    ] },
  };
  assert.equal(inZipArea({ longitude: 2, latitude: 2 }, area), true);
  assert.equal(inZipArea({ longitude: 5, latitude: 5 }, area), false);
  assert.equal(inZipArea({ longitude: 11, latitude: 5 }, area), false);
});

test("ZIP lookup can use an approximate bounding box when no polygon is available", () => {
  const area = { bbox: [-74.1, 40.7, -74, 40.8] };
  assert.equal(inZipArea({ longitude: -74.05, latitude: 40.75 }, area), true);
  assert.equal(inZipArea({ longitude: -73.9, latitude: 40.75 }, area), false);
});

test("distance sorting can distinguish nearer New York locations", () => {
  const origin = [-73.99, 40.75];
  assert.equal(distanceMiles(origin, origin), 0);
  assert.ok(distanceMiles(origin, [-73.98, 40.75]) < distanceMiles(origin, [-73.9, 40.75]));
});
