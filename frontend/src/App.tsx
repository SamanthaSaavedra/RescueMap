import { useEffect, useState } from 'react';
import { EmergencyMap } from './components/EmergencyMap';
import { fetchReports } from './lib/api';
import type { Report, ReportCategory, SeismicAlert } from './types';

const fallbackReports: Report[] = [
  {
    id: 'report-1',
    latitude: 10.4806,
    longitude: -66.9036,
    category: 'PEOPLE_TRAPPED',
    description: 'Familias reportan personas atrapadas en el sector centro.',
    imageUrl: null,
    status: 'PENDING',
    assignedToId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'report-2',
    latitude: 10.2134,
    longitude: -67.3548,
    category: 'BLOCKED_ROADS',
    description: 'Vía principal bloqueada por deslizamiento.',
    imageUrl: null,
    status: 'EN_ROUTE',
    assignedToId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const fallbackAlerts: SeismicAlert[] = [
  {
    id: 'alert-1',
    title: 'Sismo reciente en la franja costera',
    latitude: 10.6,
    longitude: -67.0,
    magnitude: 4.8,
    occurredAt: new Date().toISOString(),
    threatLevel: 'moderate',
    source: 'sismo911',
  },
];

const categories: Array<{ key: ReportCategory; label: string }> = [
  { key: 'PEOPLE_TRAPPED', label: 'Personas atrapadas' },
  { key: 'WATER', label: 'Agua' },
  { key: 'FOOD', label: 'Alimentos' },
  { key: 'MEDICINE', label: 'Medicamentos' },
  { key: 'SHELTER', label: 'Refugio' },
  { key: 'BLOCKED_ROADS', label: 'Carreteras bloqueadas' },
  { key: 'DAMAGED_INFRASTRUCTURE', label: 'Infraestructura dañada' },
  { key: 'OTHER', label: 'Otro' },
];

export default function App() {
  const [reports, setReports] = useState<Report[]>(fallbackReports);
  const [alerts] = useState<SeismicAlert[]>(fallbackAlerts);
  const [status, setStatus] = useState('Cargando reportes del backend...');

  useEffect(() => {
    let alive = true;

    fetchReports()
      .then((items) => {
        if (!alive) {
          return;
        }

        setReports(items.length > 0 ? items : fallbackReports);
        setStatus(items.length > 0 ? 'Reportes sincronizados' : 'Mostrando datos de demostración');
      })
      .catch(() => {
        if (!alive) {
          return;
        }

        setReports(fallbackReports);
        setStatus('Backend no disponible, usando demo local');
      });

    return () => {
      alive = false;
    };
  }, []);

  const pendingReports = reports.filter((report) => report.status === 'PENDING').length;

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(239,68,68,0.22),_transparent_28%),linear-gradient(180deg,_#07111f_0%,_#0f172a_52%,_#030712_100%)] text-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-red-300">RescueMap</p>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
              Un tablero operativo para coordinar ayuda en tiempo real.
            </h1>
            <p className="text-base text-slate-300 sm:text-lg">
              Ciudadanos reportan incidentes, voluntarios toman acción y el mapa concentra la situación
              crítica del territorio con enfoque GIS.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 xl:min-w-[28rem]">
            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Reportes activos</p>
              <p className="mt-2 text-3xl font-bold text-white">{reports.length}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Pendientes</p>
              <p className="mt-2 text-3xl font-bold text-white">{pendingReports}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Estado</p>
              <p className="mt-2 text-sm font-medium text-red-200">{status}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
          <EmergencyMap reports={reports} alerts={alerts} />

          <aside className="space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur">
            <section>
              <p className="text-sm uppercase tracking-[0.3em] text-red-300">Categorías</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <span
                    key={category.key}
                    className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs text-slate-200"
                  >
                    {category.label}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <p className="text-sm uppercase tracking-[0.3em] text-red-300">Últimos reportes</p>
              <div className="mt-4 space-y-3">
                {reports.slice(0, 4).map((report) => (
                  <article key={report.id} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-semibold text-white">{report.category.replace(/_/g, ' ')}</p>
                      <span className="rounded-full bg-white/10 px-2 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
                        {report.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-300">{report.description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-red-400/20 bg-gradient-to-br from-red-500/20 to-transparent p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-red-200">Próximo paso</p>
              <p className="mt-2 text-sm text-slate-200">
                Conectar autenticación, asignación de casos y actualizaciones en tiempo real sobre este
                scaffold.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}