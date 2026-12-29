export type City = { name: string; lat: number; lon: number };

export const HOME: City = { name: "Tema", lat: 5.67, lon: 0 };

export const CITIES: City[] = [
  { name: "London", lat: 51.51, lon: -0.13 },
  { name: "New York", lat: 40.71, lon: -74.01 },
  { name: "São Paulo", lat: -23.55, lon: -46.63 },
  { name: "Cape Town", lat: -33.92, lon: 18.42 },
  { name: "Nairobi", lat: -1.29, lon: 36.82 },
  { name: "Dubai", lat: 25.2, lon: 55.27 },
  { name: "Delhi", lat: 28.61, lon: 77.21 },
  { name: "Tokyo", lat: 35.68, lon: 139.69 },
];

/** Great-circle distance in kilometres, rounded to the nearest 10. */
export function distanceFromHome(c: City) {
  const r = Math.PI / 180;
  const a =
    Math.sin(((c.lat - HOME.lat) * r) / 2) ** 2 +
    Math.cos(HOME.lat * r) * Math.cos(c.lat * r) * Math.sin(((c.lon - HOME.lon) * r) / 2) ** 2;
  return Math.round((2 * 6371 * Math.asin(Math.sqrt(a))) / 10) * 10;
}
