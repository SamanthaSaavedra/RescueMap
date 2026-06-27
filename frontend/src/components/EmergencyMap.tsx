import { CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet';
import type { Report, SeismicAlert } from '../types';

type EmergencyMapProps = {
  reports: Report[];
  alerts: SeismicAlert[];
};

function reportColor(status: Report['status']) {
  switch (status) {
    case 'EN_ROUTE':
      return '#2563eb';
    case 'RESOLVED':
      return '#16a34a';
    case 'CLOSED':
      return '#94a3b8';
    case 'PENDING':
    default:
      return '#ef4444';
  }
}

function alertColor(magnitude: number | null) {
  if (magnitude === null) {
    return '#f59e0b';
  }

  if (magnitude >= 6) {
    return '#dc2626';
  }

  if (magnitude >= 5) {
    return '#f97316';
  }

  return '#facc15';
}

export function EmergencyMap({ reports, alerts }: EmergencyMapProps) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 shadow-glow backdrop-blur">
      <MapContainer center={[10.5, -66.9]} zoom={6} className="h-[620px] w-full">
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {reports.map((report) => (
          <CircleMarker
            key={report.id}
            center={[report.latitude, report.longitude]}
            radius={10}
            pathOptions={{
              color: reportColor(report.status),
              fillColor: reportColor(report.status),
              fillOpacity: 0.7,
              weight: 2,
            }}
          >
            <Popup>
              <div className="space-y-1">
                <p className="font-semibold text-slate-900">Reporte {report.category}</p>
                <p className="text-sm text-slate-600">{report.description}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{report.status}</p>
              </div>
            </Popup>
          </CircleMarker>
        ))}

        {alerts.map((alert) => (
          <CircleMarker
            key={alert.id}
            center={[alert.latitude, alert.longitude]}
            radius={alert.magnitude ? Math.max(8, alert.magnitude * 3) : 10}
            pathOptions={{
              color: alertColor(alert.magnitude),
              fillColor: alertColor(alert.magnitude),
              fillOpacity: 0.35,
              weight: 2,
            }}
          >
            <Popup>
              <div className="space-y-1">
                <p className="font-semibold text-slate-900">{alert.title}</p>
                <p className="text-sm text-slate-600">Magnitud {alert.magnitude ?? 'N/D'}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">SISMO911</p>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}