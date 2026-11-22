const bounds = { west: 74.82, east: 75.56, south: 11.83, north: 12.52 };

export const mapAreas = {
  kanhangad: { name: "Kanhangad", lat: 12.31356, lon: 75.09246 },
  chittarikkal: { name: "Chittarikkal", lat: 12.32132, lon: 75.35903 },
  padanna: { name: "Padanna", lat: 12.18045, lon: 75.14922 },
  payyannur: { name: "Payyannur area", lat: 12.11057, lon: 75.21282 },
  kambil: { name: "Kambil", lat: 11.96297, lon: 75.38762 },
} as const;

export function mapPosition({ lat, lon }: { lat: number; lon: number }) {
  return {
    x: 100 * (lon - bounds.west) / (bounds.east - bounds.west),
    y: 100 * (bounds.north - lat) / (bounds.north - bounds.south),
  };
}
