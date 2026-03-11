import { mockData, updateMockData } from './data.js';

// Global state
let refreshCountdown = 30;
let chartInstances = {};
let currentLang = 'en'; // Track current language
let map = null;        // Leaflet map instance
let trafficLayers = []; // Traffic overlay layers

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeDashboard();
    startRealTimeUpdates();
    setupLanguageToggle();
});

function initializeDashboard() {
    updateClock();
    updateStatsCards();
    initializeCharts();
    initializeMap();
    updateAlerts();
    updateReports();
    updateWeeklyTable();
    setupExportButtons();

    // Start clock update
    setInterval(updateClock, 1000);
}

// ==================== LANGUAGE TOGGLE ====================
function setupLanguageToggle() {
    const toggleBtn = document.getElementById('language-toggle');
    toggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        switchLanguage(currentLang);
    });
}

function switchLanguage(lang) {
    const body = document.body;

    // Toggle body class for RTL/LTR
    if (lang === 'ar') {
        body.classList.add('lang-ar');
    } else {
        body.classList.remove('lang-ar');
    }

    // Toggle button text — scope to the button element to avoid false matches
    const btn = document.getElementById('language-toggle');
    btn.querySelector('.lang-en').style.display = lang === 'en' ? 'inline' : 'none';
    btn.querySelector('.lang-ar').style.display = lang === 'ar' ? 'inline' : 'none';

    // Update all elements with data-en and data-ar attributes
    document.querySelectorAll('[data-en][data-ar]').forEach(el => {
        const text = el.getAttribute(`data-${lang}`);
        if (text) {
            el.textContent = text;
        }
    });

    // Update stat cards with translations
    updateStatsCards();

    // Update alerts with translations
    updateAlerts();
}

// ==================== HEADER FUNCTIONS ====================
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });
    document.getElementById('current-time').textContent = timeString;
}

function updateRefreshCountdown() {
    refreshCountdown--;
    document.getElementById('refresh-countdown').textContent = `${refreshCountdown}s`;

    if (refreshCountdown <= 0) {
        refreshCountdown = 30;
        updateMockData();
        refreshDashboard();
    }
}

// ==================== STATS CARDS ====================
function updateStatsCards() {
    const stats = mockData.stats;
    const statsGrid = document.getElementById('stats-grid');

    const labels = {
        en: ['Total Active Vehicles', 'Congested Roads', 'High-Pressure Intersections', 'Accidents Today', 'Closed Roads', 'Average Speed (km/h)'],
        ar: ['إجمالي المركبات النشطة', 'الطرق المزدحمة', 'التقاطعات عالية الضغط', 'الحوادث اليوم', 'الطرق المغلقة', 'متوسط السرعة (كم/س)']
    };

    const cards = [
        { value: stats.totalVehicles.toLocaleString(), severity: 'normal', labelIndex: 0 },
        { value: stats.congestedRoads, severity: stats.congestedRoads > 10 ? 'critical' : 'moderate', labelIndex: 1 },
        { value: stats.highPressureIntersections, severity: stats.highPressureIntersections > 6 ? 'moderate' : 'normal', labelIndex: 2 },
        { value: stats.accidentsToday, severity: stats.accidentsToday > 2 ? 'critical' : 'normal', labelIndex: 3 },
        { value: stats.closedRoads, severity: stats.closedRoads > 0 ? 'critical' : 'normal', labelIndex: 4 },
        { value: stats.averageSpeed, severity: stats.averageSpeed < 40 ? 'critical' : (stats.averageSpeed < 55 ? 'moderate' : 'normal'), labelIndex: 5 }
    ];

    statsGrid.innerHTML = cards.map(card => `
        <div class="stat-card ${card.severity}">
            <div class="stat-label">${labels[currentLang][card.labelIndex]}</div>
            <div class="stat-value">${card.value}</div>
        </div>
    `).join('');
}

// ==================== CHARTS ====================
function initializeCharts() {
    createLineChart();
    createGeoHeatmap();
    createPieChart();
    createHeatmap();
}

function createLineChart() {
    const ctx = document.getElementById('line-chart').getContext('2d');

    chartInstances.lineChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: mockData.hourlyTraffic.map(d => d.hour),
            datasets: [{
                label: 'Vehicles',
                data: mockData.hourlyTraffic.map(d => d.vehicles),
                borderColor: '#B9A179',
                backgroundColor: 'rgba(185, 161, 121, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    padding: 12,
                    displayColors: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: 'rgba(255, 255, 255, 0.7)' }
                },
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: 'rgba(255, 255, 255, 0.7)' }
                }
            },
            animation: { duration: 300 }
        }
    });
}

function createGeoHeatmap() {
    // Damascus district traffic intensity data with real coordinates
    const districts = [
        { name: 'Old Damascus', lat: 33.5115, lon: 36.3069, level: 92 },
        { name: 'Al-Midan', lat: 33.4900, lon: 36.3020, level: 88 },
        { name: 'Umayyad Square', lat: 33.5090, lon: 36.2920, level: 85 },
        { name: 'Mazzeh', lat: 33.4960, lon: 36.2640, level: 80 },
        { name: 'Kafr Souseh', lat: 33.5010, lon: 36.2540, level: 72 },
        { name: 'Yarmouk', lat: 33.4840, lon: 36.2870, level: 68 },
        { name: 'Sarouja', lat: 33.5180, lon: 36.2960, level: 65 },
        { name: 'Baramkeh', lat: 33.5100, lon: 36.3230, level: 60 },
        { name: 'Al-Qassa', lat: 33.5200, lon: 36.3100, level: 55 },
        { name: 'Qaboun', lat: 33.5280, lon: 36.3500, level: 48 },
        { name: 'Barzeh', lat: 33.5460, lon: 36.3200, level: 42 },
        { name: 'Al-Shaghour', lat: 33.5050, lon: 36.3120, level: 75 },
        { name: 'Jobar', lat: 33.5240, lon: 36.3650, level: 32 },
        { name: 'Dummar', lat: 33.5680, lon: 36.2420, level: 28 },
        { name: 'Dwailaa', lat: 33.4650, lon: 36.2720, level: 34 },
        { name: 'Airport Road', lat: 33.4550, lon: 36.4000, level: 50 },
        { name: 'Mezze Autostrad', lat: 33.4820, lon: 36.2280, level: 82 },
    ];

    // Build heatmap data points: [lat, lon, intensity 0-1]
    const heatPoints = districts.map(d => [d.lat, d.lon, d.level / 100]);

    const gmap = L.map('geo-heatmap', {
        center: [33.5065, 36.2985],
        zoom: 12,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false,
        dragging: true
    });

    // Dark basemap matching the dashboard theme
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 18,
        subdomains: 'abcd'
    }).addTo(gmap);

    // Leaflet.heat layer — larger radius + blur for dramatic glow on dark background
    L.heatLayer(heatPoints, {
        radius: 55,
        blur: 40,
        maxZoom: 14,
        max: 1.0,
        minOpacity: 0.35,
        gradient: {
            0.0: 'rgba(34, 197, 94, 0.0)',   // transparent green at edges
            0.15: '#22c55e',                   // green — low congestion
            0.35: '#84cc16',                   // lime — transitional
            0.50: '#eab308',                   // yellow — medium
            0.65: '#f97316',                   // orange — moderate
            0.80: '#ef4444',                   // red — heavy
            0.95: '#b91c1c',                   // deep red — critical
            1.0: '#7f1d1d'                    // dark red — core
        }
    }).addTo(gmap);

    // District markers — sized by congestion level with glow border
    districts.forEach(d => {
        const color = d.level >= 75 ? '#ef4444' : d.level >= 50 ? '#f97316' : '#22c55e';
        const borderColor = d.level >= 75 ? '#fca5a5' : d.level >= 50 ? '#fdba74' : '#86efac';
        const radius = Math.max(4, d.level / 10);  // 2.8 to 9.2 px

        L.circleMarker([d.lat, d.lon], {
            radius, color: borderColor, fillColor: color,
            fillOpacity: 0.85, weight: 2, opacity: 0.7
        }).bindTooltip(
            `<div style="text-align:center">
                <b style="font-size:13px">${d.name}</b><br>
                <span style="font-size:18px;font-weight:700;color:${color}">${d.level}%</span><br>
                <span style="font-size:11px;opacity:0.7">congestion</span>
            </div>`, {
            className: 'leaflet-tooltip-dark',
            direction: 'top',
            offset: [0, -radius]
        }).addTo(gmap);
    });

    // Store reference so we can invalidate size if needed
    chartInstances.geoHeatmap = gmap;
    setTimeout(() => gmap.invalidateSize(), 200);
}

function createPieChart() {
    const ctx = document.getElementById('pie-chart').getContext('2d');

    chartInstances.pieChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Normal', 'Moderate', 'Heavy', 'Closed'],
            datasets: [{
                data: [
                    mockData.distribution.normal,
                    mockData.distribution.moderate,
                    mockData.distribution.heavy,
                    mockData.distribution.closed
                ],
                backgroundColor: ['#428177', '#B9A179', '#6B1F2A', '#000000'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: { color: 'rgba(255, 255, 255, 0.9)', padding: 15 }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    padding: 12
                }
            },
            animation: { duration: 300 }
        }
    });
}

function createHeatmap() {
    const heatmapContainer = document.getElementById('heatmap');

    heatmapContainer.innerHTML = mockData.areaPressure.map(area => `
        <div class="heatmap-cell" style="background-color: ${area.color};" 
             title="${area.area}: ${area.level}%">
            <div style="font-size: 9px; text-align: center;">
                ${area.area.split(' ')[0]}<br>${area.level}%
            </div>
        </div>
    `).join('');
}

// ==================== LEAFLET TRAFFIC MAP ====================

// Cached real OSM road geometry — null until loaded
let osmRoads = null;

// Fallback roads shown immediately while OSM data loads
const FALLBACK_ROADS = [
    { name: 'M5 Highway \u2013 North', highway: 'motorway', status: 'normal', coords: [[33.605, 36.262], [33.583, 36.268], [33.562, 36.272], [33.543, 36.279], [33.528, 36.285], [33.514, 36.296]] },
    { name: 'M5 Highway \u2013 South', highway: 'motorway', status: 'moderate', coords: [[33.514, 36.296], [33.498, 36.305], [33.480, 36.312], [33.460, 36.319], [33.438, 36.325]] },
    { name: 'Airport Road (M4)', highway: 'motorway', status: 'normal', coords: [[33.510, 36.296], [33.495, 36.325], [33.478, 36.360], [33.462, 36.398], [33.445, 36.438], [33.420, 36.480], [33.411, 36.512]] },
    { name: 'Mazzeh Highway', highway: 'trunk', status: 'heavy', coords: [[33.486, 36.192], [33.490, 36.215], [33.494, 36.238], [33.498, 36.260], [33.503, 36.280], [33.509, 36.295]] },
    { name: 'Ring Road \u2013 NW', highway: 'trunk', status: 'moderate', coords: [[33.500, 36.205], [33.520, 36.210], [33.542, 36.218], [33.560, 36.238], [33.568, 36.268], [33.570, 36.300]] },
    { name: 'Ring Road \u2013 NE', highway: 'trunk', status: 'moderate', coords: [[33.570, 36.300], [33.565, 36.335], [33.555, 36.365], [33.538, 36.388], [33.515, 36.398]] },
    { name: 'Ring Road \u2013 East', highway: 'trunk', status: 'normal', coords: [[33.515, 36.398], [33.490, 36.392], [33.468, 36.375], [33.450, 36.355]] },
    { name: 'Ring Road \u2013 South', highway: 'trunk', status: 'heavy', coords: [[33.450, 36.355], [33.438, 36.320], [33.435, 36.290], [33.442, 36.258], [33.458, 36.230], [33.480, 36.210], [33.500, 36.205]] },
    { name: 'Baghdad Street', highway: 'primary', status: 'heavy', coords: [[33.522, 36.258], [33.520, 36.278], [33.519, 36.298], [33.519, 36.318], [33.521, 36.342], [33.524, 36.365]] },
    { name: 'Al-Thawra Street', highway: 'primary', status: 'moderate', coords: [[33.552, 36.268], [33.540, 36.271], [33.528, 36.274], [33.515, 36.277], [33.502, 36.280], [33.488, 36.283]] },
    { name: 'Port Said Street', highway: 'primary', status: 'normal', coords: [[33.548, 36.308], [33.535, 36.306], [33.522, 36.304], [33.509, 36.302], [33.495, 36.300]] },
    { name: 'Kafr Souseh Road', highway: 'primary', status: 'normal', coords: [[33.538, 36.262], [33.526, 36.264], [33.513, 36.266], [33.500, 36.268], [33.487, 36.270]] },
    { name: 'Straight St (Old Damascus)', highway: 'secondary', status: 'heavy', coords: [[33.511, 36.306], [33.511, 36.312], [33.512, 36.318], [33.512, 36.324], [33.512, 36.330]] },
    { name: 'Al-Jalaa Avenue', highway: 'secondary', status: 'closed', coords: [[33.514, 36.268], [33.513, 36.288], [33.511, 36.308], [33.510, 36.328]] },
    { name: 'Yarmouk Avenue', highway: 'secondary', status: 'moderate', coords: [[33.478, 36.290], [33.482, 36.302], [33.487, 36.315], [33.492, 36.328], [33.497, 36.338]] },
    { name: 'Dummar Boulevard', highway: 'secondary', status: 'normal', coords: [[33.575, 36.238], [33.570, 36.248], [33.566, 36.258], [33.562, 36.268], [33.555, 36.278]] },
    { name: 'Qaboun \u2013 Jobar', highway: 'secondary', status: 'normal', coords: [[33.530, 36.348], [33.528, 36.362], [33.526, 36.378], [33.524, 36.395]] },
    { name: 'Al-Faiha Road', highway: 'secondary', status: 'normal', coords: [[33.568, 36.312], [33.553, 36.308], [33.540, 36.305], [33.528, 36.302], [33.515, 36.299]] },
    { name: 'Umayyad\u2013Abbasid Corridor', highway: 'primary', status: 'heavy', coords: [[33.509, 36.286], [33.512, 36.302], [33.515, 36.320], [33.522, 36.338], [33.528, 36.352]] },
    { name: 'Al-Qasr Street', highway: 'secondary', status: 'moderate', coords: [[33.505, 36.275], [33.506, 36.292], [33.507, 36.310], [33.503, 36.328]] },
    { name: 'Dwailaa\u2013Sahnaya Road', highway: 'secondary', status: 'moderate', coords: [[33.465, 36.275], [33.460, 36.290], [33.456, 36.305], [33.452, 36.320]] },
];

// Canvas renderer — much faster than SVG for 19K+ polylines
const canvasRenderer = L.canvas({ padding: 0.5 });

// Minimum zoom level at which each road class becomes visible
const MIN_ZOOM_FOR = {
    motorway: 0, trunk: 0, primary: 0,
    secondary: 13, tertiary: 14,
    residential: 15, unclassified: 15,
    living_street: 16, service: 16
};

function getTrafficStyle(status, highway, zoom) {
    // Weight varies by road importance AND current zoom
    const zoomScale = Math.max(0.5, (zoom - 10) / 4); // grows as you zoom in
    const typeProps = {
        motorway: { w: 3.5, o: 0.90, nc: '#2A5A78' },
        trunk: { w: 3.0, o: 0.85, nc: '#25506A' },
        primary: { w: 2.2, o: 0.75, nc: '#1F4458' },
        secondary: { w: 1.5, o: 0.55, nc: '#1A3848' },
        tertiary: { w: 1.0, o: 0.40, nc: '#152E3C' },
        residential: { w: 0.6, o: 0.25, nc: '#112530' },
        unclassified: { w: 0.6, o: 0.25, nc: '#112530' },
        living_street: { w: 0.4, o: 0.18, nc: '#0E1F28' },
        service: { w: 0.4, o: 0.18, nc: '#0E1F28' }
    };
    const { w, o, nc } = typeProps[highway] || { w: 0.8, o: 0.30, nc: '#152E3C' };
    const weight = w * zoomScale;

    switch (status) {
        case 'normal': return { color: nc, weight, opacity: o, dash: null };
        case 'moderate': return { color: '#F97316', weight: weight + 0.5, opacity: Math.min(o + 0.15, 1), dash: null };
        case 'heavy': return { color: '#EF4444', weight: weight + 0.8, opacity: Math.min(o + 0.20, 1), dash: null };
        case 'closed': return { color: '#9CA3AF', weight, opacity: o * 0.6, dash: '6,5' };
        default: return { color: nc, weight, opacity: o, dash: null };
    }
}

// Completely synchronous — never blocks or throws
function initializeMap() {
    map = L.map('traffic-map', {
        center: [33.5138, 36.2765], zoom: 12, zoomControl: true,
        renderer: canvasRenderer,          // Canvas for performance
        preferCanvas: true
    });

    // CartoDB Dark Matter — dark background makes traffic lines pop with no eye strain
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '\u00a9 OpenStreetMap contributors \u00a9 CARTO', maxZoom: 19, subdomains: 'abcd'
    }).addTo(map);

    addTrafficLegend();
    renderTrafficOverlays();  // Paint fallback roads instantly

    // Re-render on zoom so minor roads appear/disappear + weights scale
    map.on('zoomend', () => renderTrafficOverlays());

    fetchOSMRoads();          // Start async load — NOT awaited, cannot crash page
}

// Loads real road geometry; called fire-and-forget from initializeMap
async function fetchOSMRoads() {
    const mapEl = document.getElementById('traffic-map');
    const badge = Object.assign(document.createElement('div'), {
        textContent: '\u23f3 Loading real road data\u2026'
    });
    Object.assign(badge.style, {
        position: 'absolute', bottom: '60px', right: '10px', zIndex: '999',
        background: 'rgba(0,38,35,0.85)', color: '#fff',
        padding: '5px 10px', borderRadius: '6px', fontSize: '11px'
    });
    mapEl.appendChild(badge);

    try {
        const bbox = '33.44,36.18,33.63,36.55';
        // Fetch ALL road types â€” motorway down to residential/service
        const query = [
            '[out:json][timeout:40];',
            '(way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service)$"](', bbox, '););',
            'out body;>;out skel qt;'
        ].join('');

        const res = await fetch(
            'https://overpass-api.de/api/interpreter?data=' + encodeURIComponent(query)
        );
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();

        // Build node index
        const nodeMap = {};
        data.elements.forEach(el => {
            if (el.type === 'node') nodeMap[el.id] = [el.lat, el.lon];
        });

        // Traffic status pools per road type
        const pools = {
            motorway: ['normal', 'normal', 'moderate', 'heavy'],
            trunk: ['moderate', 'heavy', 'normal', 'moderate'],
            primary: ['normal', 'moderate', 'moderate', 'heavy'],
            secondary: ['normal', 'normal', 'moderate', 'heavy'],
            tertiary: ['normal', 'normal', 'moderate'],
            residential: ['normal', 'normal', 'normal', 'moderate'],
            unclassified: ['normal', 'normal', 'moderate'],
            living_street: ['normal', 'normal'],
            service: ['normal', 'normal', 'moderate']
        };
        const speeds = {
            motorway: 90, trunk: 70, primary: 50, secondary: 40,
            tertiary: 30, residential: 25, unclassified: 25,
            living_street: 15, service: 20
        };
        const roads = [];
        let idx = 0;

        data.elements.forEach(el => {
            if (el.type !== 'way') return;
            const coords = el.nodes.map(id => nodeMap[id]).filter(Boolean);
            if (coords.length < 2) return;
            const hw = el.tags.highway || 'unclassified';
            const pool = pools[hw] || pools.residential;
            roads.push({
                name: el.tags['name:en'] || el.tags.name || '',
                highway: hw,
                coords,
                status: pool[idx++ % pool.length],
                speed: speeds[hw] || 25
            });
        });

        if (roads.length > 0) {
            osmRoads = roads;
            renderTrafficOverlays(); // Repaint with real roads
            badge.textContent = '\u2714 ' + roads.length + ' roads loaded';
            setTimeout(() => badge.remove(), 3000);
        } else {
            badge.remove();
        }
    } catch (err) {
        console.warn('Overpass API unavailable:', err);
        badge.textContent = '\u26a0 Using approximate road data';
        setTimeout(() => badge.remove(), 4000);
    }
}

function addTrafficLegend() {
    const legend = L.control({ position: 'bottomleft' });
    legend.onAdd = () => {
        const div = L.DomUtil.create('div');
        div.style.cssText = 'background:rgba(0,38,35,0.9);padding:10px 14px;border-radius:8px;' +
            'color:#fff;font-size:12px;line-height:1.8;min-width:130px;';
        div.innerHTML = [
            '<strong style="font-size:13px">Traffic Status</strong>',
            '<div><span style="background:#22C55E;display:inline-block;width:26px;height:5px;border-radius:3px;margin-right:6px;vertical-align:middle"></span>Normal</div>',
            '<div><span style="background:#F97316;display:inline-block;width:26px;height:5px;border-radius:3px;margin-right:6px;vertical-align:middle"></span>Moderate</div>',
            '<div><span style="background:#EF4444;display:inline-block;width:26px;height:5px;border-radius:3px;margin-right:6px;vertical-align:middle"></span>Heavy</div>',
            '<div><span style="border-top:3px dashed #9CA3AF;display:inline-block;width:26px;margin-right:6px;vertical-align:middle"></span>Closed</div>'
        ].join('');
        return div;
    };
    legend.addTo(map);
}

function renderTrafficOverlays() {
    trafficLayers.forEach(l => map.removeLayer(l));
    trafficLayers = [];

    const roads = osmRoads || FALLBACK_ROADS;
    const zoom = map.getZoom();
    const statusText = currentLang === 'ar'
        ? { normal: '\u0639\u0627\u062f\u064a', moderate: '\u0645\u062a\u0648\u0633\u0637', heavy: '\u0643\u062b\u064a\u0641', closed: '\u0645\u063a\u0644\u0642' }
        : { normal: 'Normal', moderate: 'Moderate', heavy: 'Heavy', closed: 'Closed' };
    const speedMap = { normal: 70, moderate: 45, heavy: 22, closed: 0 };
    const sLabel = currentLang === 'ar' ? '\u0627\u0644\u062d\u0627\u0644\u0629' : 'Status';
    const vLabel = currentLang === 'ar' ? '\u0627\u0644\u0633\u0631\u0639\u0629' : 'Speed';

    roads.forEach(road => {
        const hw = road.highway || 'secondary';

        // Zoom-dependent filtering — skip minor roads when zoomed out
        const minZoom = MIN_ZOOM_FOR[hw] ?? 15;
        if (zoom < minZoom) return;

        const s = getTrafficStyle(road.status, hw, zoom);

        // Dark outline only for motorway/trunk at moderate+ traffic (keeps it clean)
        if (['motorway', 'trunk'].includes(hw) && road.status !== 'normal') {
            const outline = L.polyline(road.coords, {
                color: '#000', weight: s.weight + 1.5, opacity: 0.15,
                dashArray: s.dash, interactive: false,
                renderer: canvasRenderer, smoothFactor: 2
            }).addTo(map);
            trafficLayers.push(outline);
        }

        const poly = L.polyline(road.coords, {
            color: s.color, weight: s.weight, opacity: s.opacity,
            dashArray: s.dash, renderer: canvasRenderer,
            smoothFactor: 1.5,  // Simplify geometry for speed
            interactive: !!road.name  // Only named roads get click/hover
        }).addTo(map);

        if (road.name) {
            poly.bindPopup(`<div style="color:#fff;font-size:13px">
                <strong>${road.name}</strong><br>
                ${sLabel}: ${statusText[road.status]}<br>
                ${vLabel}: ~${road.speed || speedMap[road.status]} km/h
            </div>`);
        }
        trafficLayers.push(poly);
    });
}



// ==================== ALERTS ====================
let alertTimeouts = []; // Track timeouts for cleanup

function updateAlerts() {
    const alertsList = document.getElementById('alerts-list');

    // Clear existing timeouts
    alertTimeouts.forEach(timeout => clearTimeout(timeout));
    alertTimeouts = [];

    alertsList.innerHTML = mockData.alerts.map((alert, index) => {
        const message = typeof alert.message === 'object' ? alert.message[currentLang] : alert.message;
        const time = typeof alert.time === 'object' ? alert.time[currentLang] : alert.time;

        return `
            <div class="alert-item ${alert.type}" data-alert-index="${index}">
                <div>${message}</div>
                <div class="alert-time">${time}</div>
            </div>
        `;
    }).join('');

    // Set up auto-dismiss for each alert
    const alertElements = alertsList.querySelectorAll('.alert-item');
    alertElements.forEach((element, index) => {
        const timeout = setTimeout(() => {
            // Add fade-out class
            element.classList.add('fade-out');

            // Remove from DOM after animation completes
            setTimeout(() => {
                element.remove();
                // Also remove from data
                if (mockData.alerts[index]) {
                    mockData.alerts.splice(index, 1);
                }
            }, 300); // Match the CSS transition duration
        }, 5000); // 5 seconds display time

        alertTimeouts.push(timeout);
    });
}

// ==================== REPORTS ====================
function updateReports() {
    document.getElementById('most-active-area').textContent = mockData.reports.mostActiveArea;
    document.getElementById('avg-trip-duration').textContent = mockData.reports.avgTripDuration;
    document.getElementById('most-used-route').textContent = mockData.reports.mostUsedRoute;
    document.getElementById('peak-hour').textContent = mockData.reports.peakHour;
}

function updateWeeklyTable() {
    const tbody = document.getElementById('weekly-table-body');

    tbody.innerHTML = mockData.weeklyData.map(day => `
        <tr>
            <td>${day.day}</td>
            <td>${day.avgVehicles.toLocaleString()}</td>
            <td><span class="congestion-badge ${day.congestion.toLowerCase()}">${day.congestion}</span></td>
            <td>${day.accidents}</td>
            <td>${day.avgSpeed}</td>
        </tr>
    `).join('');
}

// ==================== EXPORTS ====================
function setupExportButtons() {
    document.getElementById('export-pdf').addEventListener('click', () => {
        const msg = currentLang === 'ar' ?
            'تصدير PDF: سيتم إنشاء تقرير PDF لبيانات المرور الحالية.\n\n(تتطلب هذه الميزة تكاملاً مع الخادم)' :
            'PDF Export: This would generate a PDF report of current traffic data.\n\n(Feature requires backend integration)';
        alert(msg);
    });

    document.getElementById('export-excel').addEventListener('click', () => {
        const msg = currentLang === 'ar' ?
            'تصدير Excel: سيتم إنشاء جدول بيانات Excel مع تحليلات مرورية تفصيلية.\n\n(تتطلب هذه الميزة تكاملاً مع الخادم)' :
            'Excel Export: This would generate an Excel spreadsheet with detailed traffic analytics.\n\n(Feature requires backend integration)';
        alert(msg);
    });
}

// ==================== REAL-TIME UPDATES ====================
function startRealTimeUpdates() {
    setInterval(updateRefreshCountdown, 1000);
}

function refreshDashboard() {
    updateStatsCards();
    renderTrafficOverlays(); // Repaint map with updated colours
    updateAlerts();
    updateReports();

    // Update charts with new data
    if (chartInstances.lineChart) {
        chartInstances.lineChart.data.datasets[0].data = mockData.hourlyTraffic.map(d => d.vehicles);
        chartInstances.lineChart.update('none');
    }
}
