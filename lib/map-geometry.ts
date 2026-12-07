export type Coordinates = [number, number];
export type ZipArea = { bbox: [number, number, number, number]; geometry?: { type: string; coordinates: unknown } };

function pointInRing(point: Coordinates, ring: Coordinates[]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if ((yi > point[1]) !== (yj > point[1]) && point[0] < ((xj - xi) * (point[1] - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

export function inZipArea(restroom: { longitude: number; latitude: number }, area: ZipArea) {
  const point: Coordinates = [restroom.longitude, restroom.latitude];
  const geometry = area.geometry;
  if (geometry?.type === "Polygon" || geometry?.type === "MultiPolygon") {
    const polygons = geometry.type === "Polygon"
      ? [geometry.coordinates as Coordinates[][]]
      : geometry.coordinates as Coordinates[][][];
    return polygons.some((rings) => rings.length > 0 && pointInRing(point, rings[0]) && !rings.slice(1).some((ring) => pointInRing(point, ring)));
  }
  const [west, south, east, north] = area.bbox;
  return point[0] >= west && point[0] <= east && point[1] >= south && point[1] <= north;
}

export function distanceMiles(a: Coordinates, b: Coordinates) {
  const radians = (degrees: number) => degrees * Math.PI / 180;
  const deltaLatitude = radians(b[1] - a[1]);
  const deltaLongitude = radians(b[0] - a[0]);
  const arc = Math.sin(deltaLatitude / 2) ** 2 + Math.cos(radians(a[1])) * Math.cos(radians(b[1])) * Math.sin(deltaLongitude / 2) ** 2;
  return 3958.8 * 2 * Math.asin(Math.min(1, Math.sqrt(arc)));
}
