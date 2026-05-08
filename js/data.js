// Mock Traffic Data Generator
let _nextAlertId = 10;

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

    // Area Pressure (Heatmap) — bilingual area names
    areaPressure: [
        { area: { en: 'Old Damascus', ar: 'دمشق القديمة' }, level: 85, color: '#6B1F2A' },
        { area: { en: 'Mazzeh',       ar: 'المزة'         }, level: 72, color: '#B9A179' },
        { area: { en: 'Kafr Souseh',  ar: 'كفر سوسة'      }, level: 45, color: '#B9A179' },
        { area: { en: 'Al-Midan',     ar: 'الميدان'       }, level: 90, color: '#6B1F2A' },
        { area: { en: 'Barzeh',       ar: 'برزة'          }, level: 30, color: '#428177' },
        { area: { en: 'Dummar',       ar: 'دمر'           }, level: 25, color: '#428177' },
        { area: { en: 'Yarmouk',      ar: 'اليرموك'       }, level: 65, color: '#B9A179' },
        { area: { en: 'Qaboun',       ar: 'قابون'         }, level: 38, color: '#428177' },
        { area: { en: 'Sarouja',      ar: 'ساروجة'        }, level: 78, color: '#6B1F2A' },
        { area: { en: 'Baramkeh',     ar: 'البرامكة'      }, level: 82, color: '#6B1F2A' }
    ],

    // Alerts — each has a stable id for safe auto-dismiss
    alerts: [
        { id: 1, type: 'critical', message: { en: 'Major accident on Al-Thawra Street',          ar: 'حادث كبير في شارع الثورة'                    }, time: { en: '2 min ago',  ar: 'منذ دقيقتين'   } },
        { id: 2, type: 'warning',  message: { en: 'Heavy congestion detected on Ring Road',       ar: 'ازدحام شديد في الطريق الدائري'               }, time: { en: '5 min ago',  ar: 'منذ 5 دقائق'   } },
        { id: 3, type: 'critical', message: { en: 'Road closure: Al-Jalaa Avenue (maintenance)',  ar: 'إغلاق طريق: شارع الجلاء (صيانة)'            }, time: { en: '12 min ago', ar: 'منذ 12 دقيقة'  } },
        { id: 4, type: 'info',     message: { en: 'Traffic flow improved on Airport Road',        ar: 'تحسن حركة المرور في طريق المطار'             }, time: { en: '18 min ago', ar: 'منذ 18 دقيقة'  } },
        { id: 5, type: 'warning',  message: { en: 'Slow traffic at Umayyad Square intersection',  ar: 'حركة مرور بطيئة عند تقاطع ساحة الأمويين'    }, time: { en: '25 min ago', ar: 'منذ 25 دقيقة'  } }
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
        { day: 'Monday',    avgVehicles: 42300, congestion: 'Medium', accidents: 4, avgSpeed: 45 },
        { day: 'Tuesday',   avgVehicles: 44100, congestion: 'Medium', accidents: 2, avgSpeed: 43 },
        { day: 'Wednesday', avgVehicles: 45200, congestion: 'High',   accidents: 5, avgSpeed: 38 },
        { day: 'Thursday',  avgVehicles: 46800, congestion: 'High',   accidents: 3, avgSpeed: 40 },
        { day: 'Friday',    avgVehicles: 38900, congestion: 'Low',    accidents: 1, avgSpeed: 58 },
        { day: 'Saturday',  avgVehicles: 35200, congestion: 'Low',    accidents: 2, avgSpeed: 55 },
        { day: 'Sunday',    avgVehicles: 41700, congestion: 'Medium', accidents: 3, avgSpeed: 47 }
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
            { en: 'Traffic condition update detected',         ar: 'تم اكتشاف تحديث في حالة المرور'                },
            { en: 'Congestion level changed on main routes',   ar: 'تغير مستوى الازدحام في الطرق الرئيسية'         },
            { en: 'Speed limit adjustment on highway',         ar: 'تعديل حد السرعة على الطريق السريع'             },
            { en: 'Traffic signal timing optimized',           ar: 'تم تحسين توقيت إشارات المرور'                  }
        ];
        mockData.alerts.unshift({
            id: ++_nextAlertId,
            type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
            message: messages[Math.floor(Math.random() * messages.length)],
            time: { en: 'Just now', ar: 'الآن' }
        });
        mockData.alerts = mockData.alerts.slice(0, 8);
    }

    // Update congestion stats based on policy thresholds
    mockData.congestedRoads.forEach(road => {
        road.congestion = Math.max(0, Math.min(100, road.congestion + Math.floor(Math.random() * 10) - 5));
    });
}
