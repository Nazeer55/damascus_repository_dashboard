/**
 * Damascus Traffic — Node.js REST API client (web dashboard).
 * Connects to the backend at C:\Users\ainag\OneDrive\Desktop\Damascus_app\backend\
 *
 * API_BASE is determined at runtime: localhost in dev, relative /api in production.
 */
export const API_BASE = (() => {
    const h = window.location.hostname;
    return (h === 'localhost' || h === '127.0.0.1') ? 'http://localhost:3000/api' : '/api';
})();

let _sseSource = null;

// ── Stats ──────────────────────────────────────────────────────────────────
/**
 * Returns an object shaped like mockData.stats so it can drop in directly.
 * totalVehicles is null when the backend does not provide the field.
 */
export async function fetchStats() {
  const res  = await fetch(`${API_BASE}/stats`);
  if (!res.ok) throw new Error(`/stats ${res.status}`);
  const d = await res.json();
  return {
    totalVehicles:             d.total_vehicles ?? d.active_vehicles ?? null,
    congestedRoads:            d.congested     ?? 0,
    highPressureIntersections: d.critical      ?? 0,
    accidentsToday:            d.accidents     ?? 0,
    closedRoads:               d.closed        ?? 0,
    averageSpeed:              d.congested > 4 ? 32 : d.congested > 2 ? 44 : 58,
    // extra fields kept for pie chart
    _normal:   d.total_alerts  - (d.critical ?? 0) - (d.warnings ?? 0),
    _moderate: d.warnings      ?? 0,
    _heavy:    d.critical      ?? 0,
    _info:     d.info          ?? 0,
    _raw:      d,
  };
}

// ── Alerts ─────────────────────────────────────────────────────────────────
/**
 * Returns an array shaped like mockData.alerts.
 */
export async function fetchAlerts(limit = 10) {
  const res  = await fetch(`${API_BASE}/alerts?limit=${limit}`);
  if (!res.ok) throw new Error(`/alerts ${res.status}`);
  const rows = await res.json();
  return rows.map(rowToAlert);
}

function rowToAlert(row) {
  const diff  = Math.floor((Date.now() - new Date(row.created_at)) / 1000);
  const timeEn = diff < 60 ? 'Just now' : diff < 3600 ? `${Math.floor(diff/60)} min ago` : `${Math.floor(diff/3600)}h ago`;
  const timeAr = diff < 60 ? 'الآن' : diff < 3600 ? `منذ ${Math.floor(diff/60)} دقيقة` : `منذ ${Math.floor(diff/3600)} ساعة`;
  const typeMap = { heavy: 'critical', moderate: 'warning', normal: 'info' };
  return {
    id:      row.id ?? (Date.now() + Math.random()),
    type:    typeMap[row.severity] || 'info',
    message: { en: `${row.title_en} — ${row.street_en}`, ar: `${row.title_ar} — ${row.street_ar}` },
    time:    { en: timeEn, ar: timeAr },
    _raw:    row,
  };
}

// ── Road Statuses ──────────────────────────────────────────────────────────
/**
 * Returns an array of {name_en, name_ar, status, coords[[lat,lng],...]} objects
 * ready to render as Leaflet polylines.
 */
export async function fetchRoadStatuses() {
  const res  = await fetch(`${API_BASE}/road-statuses`);
  if (!res.ok) throw new Error(`/road-statuses ${res.status}`);
  const rows = await res.json();
  return rows.map(row => {
    const geom   = row.geometry || {};
    const coords = (geom.coordinates || []).map(([lng, lat]) => [lat, lng]);
    return { name_en: row.name_en, name_ar: row.name_ar, status: row.status, highway: 'primary', coords };
  }).filter(r => r.coords.length >= 2);
}

// ── SSE — real-time new alerts ─────────────────────────────────────────────
/**
 * Opens a Server-Sent Events connection.
 * @param {function} onAlert  called with a shaped alert object on each new alert
 * @param {function} onError  optional — called on connection error
 */
export function connectSSE(onAlert, onError) {
  if (_sseSource) _sseSource.close();

  _sseSource = new EventSource(`${API_BASE}/alerts/stream`);

  _sseSource.onmessage = (e) => {
    try {
      const alert = rowToAlert(JSON.parse(e.data));
      onAlert(alert);
    } catch {}
  };

  _sseSource.onerror = () => {
    if (onError) onError();
    // Auto-reconnect after 5 s
    setTimeout(() => connectSSE(onAlert, onError), 5000);
  };
}

// ── Incident Reports ───────────────────────────────────────────────────────
/**
 * Returns the 30 most recent incident reports submitted from the Flutter app.
 */
export async function fetchRecentReports() {
  const res = await fetch(`${API_BASE}/reports/recent`);
  if (!res.ok) throw new Error(`/reports/recent ${res.status}`);
  return await res.json();
}

export function disconnectSSE() {
  if (_sseSource) { _sseSource.close(); _sseSource = null; }
}
