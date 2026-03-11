// Mock Traffic Data Generator
export const mockData = {
    // Traffic Statistics
    stats: {
        totalVehicles: 45230,
        congestedRoads: 12,
        highPressureIntersections: 8,
        accidentsToday: 3,
        closedRoads: 2,
        averageSpeed: 42
    },

    // Road Network Data
    roads: [
        { id: 1, name: 'Damascus-Aleppo Highway', status: 'moderate', speed: 65, congestion: 45, x1: 50, y1: 100, x2: 950, y2: 100 },
        { id: 2, name: 'Al-Thawra Street', status: 'heavy', speed: 25, congestion: 85, x1: 200, y1: 50, x2: 200, y2: 550 },
        { id: 3, name: 'Baghdad Street', status: 'normal', speed: 70, congestion: 20, x1: 400, y1: 80, x2: 900, y2: 300 },
        { id: 4, name: 'Mazzeh Highway', status: 'moderate', speed: 55, congestion: 50, x1: 100, y1: 200, x2: 800, y2: 200 },
        { id: 5, name: 'Port Said Street', status: 'normal', speed: 68, congestion: 15, x1: 300, y1: 150, x2: 700, y2: 450 },
        { id: 6, name: 'Ring Road', status: 'heavy', speed: 30, congestion: 78, x1: 150, y1: 300, x2: 850, y2: 500 },
        { id: 7, name: 'Airport Road', status: 'normal', speed: 75, congestion: 12, x1: 500, y1: 250, x2: 950, y2: 400 },
        { id: 8, name: 'Umayyad Square Loop', status: 'moderate', speed: 45, congestion: 55, x1: 450, y1: 300, x2: 550, y2: 400 },
        { id: 9, name: 'Al-Jalaa Avenue', status: 'closed', speed: 0, congestion: 100, x1: 600, y1: 100, x2: 600, y2: 500 },
        { id: 10, name: 'Kafr Souseh Road', status: 'normal', speed: 60, congestion: 25, x1: 100, y1: 400, x2: 400, y2: 400 }
    ],

    // Hourly Traffic Data
    hourlyTraffic: [
        { hour: '00:00', vehicles: 5200 },
        { hour: '03:00', vehicles: 2100 },
        { hour: '06:00', vehicles: 18500 },
        { hour: '09:00', vehicles: 42300 },
        { hour: '12:00', vehicles: 38900 },
        { hour: '15:00', vehicles: 35200 },
        { hour: '18:00', vehicles: 48700 },
        { hour: '21:00', vehicles: 28400 }
    ],

    // Most Congested Roads
    congestedRoads: [
        { name: 'Ring Road', congestion: 78 },
        { name: 'Al-Thawra St', congestion: 85 },
        { name: 'Umayyad Square', congestion: 55 },
        { name: 'Mazzeh Highway', congestion: 50 },
        { name: 'Damascus-Aleppo', congestion: 45 }
    ],

    // Traffic Distribution
    distribution: {
        normal: 60,
        moderate: 25,
        heavy: 12,
        closed: 3
    },

    // Area Pressure (Heatmap)
    areaPressure: [
        { area: 'Old Damascus', level: 85, color: '#6B1F2A' },
        { area: 'Mazzeh', level: 72, color: '#B9A179' },
        { area: 'Kafr Souseh', level: 45, color: '#B9A179' },
        { area: 'Al-Midan', level: 90, color: '#6B1F2A' },
        { area: 'Barzeh', level: 30, color: '#428177' },
        { area: 'Dummar', level: 25, color: '#428177' },
        { area: 'Yarmouk', level: 65, color: '#B9A179' },
        { area: 'Qaboun', level: 38, color: '#428177' },
        { area: 'Sarouja', level: 78, color: '#6B1F2A' },
        { area: 'Baramkeh', level: 82, color: '#6B1F2A' }
    ],

    // Alerts
    alerts: [
        { type: 'critical', message: { en: 'Major accident on Al-Thawra Street', ar: 'حادث كبير في شارع الثورة' }, time: { en: '2 min ago', ar: 'منذ دقيقتين' } },
        { type: 'warning', message: { en: 'Heavy congestion detected on Ring Road', ar: 'ازدحام شديد في الطريق الدائري' }, time: { en: '5 min ago', ar: 'منذ 5 دقائق' } },
        { type: 'critical', message: { en: 'Road closure: Al-Jalaa Avenue (maintenance)', ar: 'إغلاق طريق: شارع الجلاء (صيانة)' }, time: { en: '12 min ago', ar: 'منذ 12 دقيقة' } },
        { type: 'info', message: { en: 'Traffic flow improved on Airport Road', ar: 'تحسن حركة المرور في طريق المطار' }, time: { en: '18 min ago', ar: 'منذ 18 دقيقة' } },
        { type: 'warning', message: { en: 'Slow traffic at Umayyad Square intersection', ar: 'حركة مرور بطيئة عند تقاطع ساحة الأمويين' }, time: { en: '25 min ago', ar: 'منذ 25 دقيقة' } }
    ],

    // Reports
    reports: {
        mostActiveArea: 'Al-Midan District',
        avgTripDuration: '28 minutes',
        mostUsedRoute: 'Damascus-Aleppo Highway',
        peakHour: '18:00 - 19:00'
    },

    // Weekly Data
    weeklyData: [
        { day: 'Monday', avgVehicles: 42300, congestion: 'Medium', accidents: 4, avgSpeed: 45 },
        { day: 'Tuesday', avgVehicles: 44100, congestion: 'Medium', accidents: 2, avgSpeed: 43 },
        { day: 'Wednesday', avgVehicles: 45200, congestion: 'High', accidents: 5, avgSpeed: 38 },
        { day: 'Thursday', avgVehicles: 46800, congestion: 'High', accidents: 3, avgSpeed: 40 },
        { day: 'Friday', avgVehicles: 38900, congestion: 'Low', accidents: 1, avgSpeed: 58 },
        { day: 'Saturday', avgVehicles: 35200, congestion: 'Low', accidents: 2, avgSpeed: 55 },
        { day: 'Sunday', avgVehicles: 41700, congestion: 'Medium', accidents: 3, avgSpeed: 47 }
    ]
};

// Simulate real-time data changes
export function updateMockData() {
    // Random variations in traffic
    mockData.stats.totalVehicles += Math.floor(Math.random() * 200) - 100;
    mockData.stats.averageSpeed = Math.max(30, Math.min(70, mockData.stats.averageSpeed + Math.floor(Math.random() * 10) - 5));

    // Occasionally add new alerts
    if (Math.random() > 0.7) {
        const alertTypes = ['info', 'warning', 'critical'];
        const messages = [
            { en: 'Traffic condition update detected', ar: 'تم اكتشاف تحديث في حالة المرور' },
            { en: 'Congestion level changed on main routes', ar: 'تغير مستوى الازدحام في الطرق الرئيسية' },
            { en: 'Speed limit adjustment on highway', ar: 'تعديل حد السرعة على الطريق السريع' },
            { en: 'Traffic signal timing optimized', ar: 'تم تحسين توقيت إشارات المرور' }
        ];
        mockData.alerts.unshift({
            type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
            message: messages[Math.floor(Math.random() * messages.length)],
            time: { en: 'Just now', ar: 'الآن' }
        });
        mockData.alerts = mockData.alerts.slice(0, 8); // Keep only recent alerts
    }

    // Update road congestion levels
    mockData.roads.forEach(road => {
        if (road.status !== 'closed') {
            road.congestion = Math.max(0, Math.min(100, road.congestion + Math.floor(Math.random() * 10) - 5));
            road.speed = Math.max(0, Math.min(100, road.speed + Math.floor(Math.random() * 10) - 5));

            // Update status based on congestion
            if (road.congestion < 40) road.status = 'normal';
            else if (road.congestion < 70) road.status = 'moderate';
            else road.status = 'heavy';
        }
    });
}
