import type { LonLat } from "../lib/polandMap";

export const homeRegionId = "PL22";

export const visibleRegionIds = ["PL22", "PL32", "PL04", "PL28", "PL30"];

export const tricity: LonLat[] = [
  [18.46, 54.6],
  [18.53, 54.57],
  [18.585, 54.5],
  [18.61, 54.44],
  [18.69, 54.41],
  [18.83, 54.37],
  [18.81, 54.3],
  [18.66, 54.29],
  [18.5, 54.32],
  [18.42, 54.4],
  [18.4, 54.51],
];

export const headquarters: LonLat = [17.9777, 54.1206];

export const routeTarget: LonLat = [18.6466, 54.352];

export const zoneLabel: LonLat = [19.05, 54.47];

export type Place = {
  name: string;
  at: LonLat;
  anchor?: "start" | "end";
  major?: boolean;
  far?: boolean;
};

export const places: Place[] = [
  { name: "Gdańsk", at: [18.6466, 54.352], anchor: "end", major: true },
  { name: "Gdynia", at: [18.53, 54.52], anchor: "end", major: true },
  { name: "Sopot", at: [18.565, 54.44], anchor: "end", major: true, far: true },
  { name: "Wejherowo", at: [18.24, 54.6], anchor: "end", far: true },
  { name: "Kartuzy", at: [18.2, 54.33], anchor: "end", far: true },
  { name: "Słupsk", at: [17.03, 54.46] },
  { name: "Lębork", at: [17.75, 54.54], far: true },
  { name: "Bytów", at: [17.49, 54.17], anchor: "end" },
  { name: "Chojnice", at: [17.56, 53.7], far: true },
  { name: "Starogard Gd.", at: [18.53, 53.97], far: true },
  { name: "Tczew", at: [18.78, 54.09] },
  { name: "Malbork", at: [19.03, 54.04], far: true },
  { name: "Hel", at: [18.8, 54.61], far: true },
];
