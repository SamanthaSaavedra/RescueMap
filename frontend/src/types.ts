export type ReportCategory =
  | 'PEOPLE_TRAPPED'
  | 'WATER'
  | 'FOOD'
  | 'MEDICINE'
  | 'SHELTER'
  | 'BLOCKED_ROADS'
  | 'DAMAGED_INFRASTRUCTURE'
  | 'OTHER';

export type ReportStatus = 'PENDING' | 'EN_ROUTE' | 'RESOLVED' | 'CLOSED';

export type Report = {
  id: string;
  latitude: number;
  longitude: number;
  category: ReportCategory;
  description: string;
  imageUrl: string | null;
  status: ReportStatus;
  assignedToId: string | null;
  createdAt: string;
  updatedAt: string;
};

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