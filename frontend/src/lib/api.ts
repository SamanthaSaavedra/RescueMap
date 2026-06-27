import type { Report } from '../types';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000';

type ReportsResponse = {
  data?: Report[];
};

export async function fetchReports(): Promise<Report[]> {
  const response = await fetch(`${API_URL}/reports`);

  if (!response.ok) {
    throw new Error(`Backend respondió ${response.status}`);
  }

  const payload = (await response.json()) as Report[] | ReportsResponse;
  if (Array.isArray(payload)) {
    return payload;
  }

  return payload.data ?? [];
}