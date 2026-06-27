const SISMO911_BASE_URL = process.env.SISMO911_BASE_URL ?? 'https://sismo911.com';
const SISMO911_API_KEY = process.env.SISMO911_API_KEY ?? '';
const SISMO911_API_SECRET = process.env.SISMO911_API_SECRET ?? '';

export type SeismicAlert = {
  id: string;
  title: string;
  latitude: number;
  longitude: number;
  magnitude: number | null;
  occurredAt: string | null;
  threatLevel: string | null;
  source: 'sismo911';
};

type EarthquakeRecord = Record<string, unknown>;

function readString(record: EarthquakeRecord, keys: string[]): string | null {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }

  return null;
}

function readNumber(record: EarthquakeRecord, keys: string[]): number | null {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === 'number' && Number.isFinite(value)) {
      return value;
    }

    if (typeof value === 'string' && value.trim().length > 0) {
      const parsed = Number(value);
      if (Number.isFinite(parsed)) {
        return parsed;
      }
    }
  }

  return null;
}

function extractEarthquakeList(payload: unknown): EarthquakeRecord[] {
  if (Array.isArray(payload)) {
    return payload as EarthquakeRecord[];
  }

  if (payload && typeof payload === 'object') {
    const candidate = payload as Record<string, unknown>;
    const nested = candidate.data ?? candidate.items ?? candidate.earthquakes ?? candidate.results;
    if (Array.isArray(nested)) {
      return nested as EarthquakeRecord[];
    }
  }

  return [];
}

function normalizeEarthquake(record: EarthquakeRecord): SeismicAlert | null {
  const latitude = readNumber(record, ['latitude', 'lat', 'y']);
  const longitude = readNumber(record, ['longitude', 'lng', 'lon', 'long', 'x']);

  if (latitude === null || longitude === null) {
    return null;
  }

  const id = readString(record, ['id', 'uuid', 'code']) ?? `${latitude}:${longitude}:${Date.now()}`;
  const title =
    readString(record, ['title', 'name', 'place', 'location']) ?? 'Sismo reciente';
  const magnitude = readNumber(record, ['magnitude', 'mag']);
  const occurredAt = readString(record, ['occurredAt', 'timestamp', 'time', 'createdAt']);
  const threatLevel = readString(record, ['threatLevel', 'alert', 'severity', 'level']);

  return {
    id,
    title,
    latitude,
    longitude,
    magnitude,
    occurredAt,
    threatLevel,
    source: 'sismo911',
  };
}

export async function getRecentSeismicAlerts(limit = 20): Promise<SeismicAlert[]> {
  if (!SISMO911_API_KEY || !SISMO911_API_SECRET) {
    return [];
  }

  const url = new URL('/api/v1/latest', SISMO911_BASE_URL);
  url.searchParams.set('pageSize', String(limit));

  try {
    const response = await fetch(url, {
      headers: {
        Accept: 'application/json',
        'X-API-Key': SISMO911_API_KEY,
        'X-API-Secret': SISMO911_API_SECRET,
      },
    });

    if (!response.ok) {
      throw new Error(`SISMO911 responded with ${response.status}`);
    }

    const payload = await response.json();
    return extractEarthquakeList(payload)
      .map(normalizeEarthquake)
      .filter((alert): alert is SeismicAlert => alert !== null);
  } catch {
    return [];
  }
}