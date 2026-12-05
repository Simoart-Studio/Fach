import source from "../assets/maps/pl.svg?raw";

export type LonLat = readonly [number, number];

export type Region = { id: string; name: string; d: string };

type Reference = { lat: number; lon: number; x: number; y: number };

export const regions: Region[] = Array.from(
  source.matchAll(/<path d="([^"]+)" id="(PL\d+)" name="([^"]+)"/g),
  ([, d, id, name]) => ({ id, name, d }),
);

const references: Reference[] = Array.from(
  source.matchAll(/<circle class="(-?[\d.]+)\|(-?[\d.]+)" cx="(-?[\d.]+)" cy="(-?[\d.]+)"/g),
  ([, lat, lon, x, y]) => ({ lat: Number(lat), lon: Number(lon), x: Number(x), y: Number(y) }),
);

const mercator = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const first = references[0];
const last = references[references.length - 1];
const unitsPerLon = (last.x - first.x) / (last.lon - first.lon);
const unitsPerMercator = (last.y - first.y) / (mercator(last.lat) - mercator(first.lat));
const round = (n: number) => Math.round(n * 10) / 10;

export const project = ([lon, lat]: LonLat) =>
  [
    round(first.x + (lon - first.lon) * unitsPerLon),
    round(first.y + (mercator(lat) - mercator(first.lat)) * unitsPerMercator),
  ] as const;

export const kmToUnits = (km: number, lat: number) =>
  round((km / (111.32 * Math.cos((lat * Math.PI) / 180))) * unitsPerLon);
