// Shared business-logic policy constants.
// Single source of truth — the Dart mirror lives in lib/config/policy.dart.
// Change here AND there; keep them in sync until a codegen step is added.

export const POLICY = {
    // Congestion % → traffic status thresholds (used by updateMockData and future DB trigger)
    congestionToStatus: {
        normalMax: 40,    // < 40 %  → 'normal'
        moderateMax: 70,  // < 70 %  → 'moderate'; ≥ 70 % → 'heavy'
    },

    // Stat-card severity thresholds
    stats: {
        congestedRoadsCritical: 10,
        highPressureIntersectionsModerate: 6,
        accidentsTodayCritical: 2,
        closedRoadsCritical: 1,
        averageSpeedCriticalMax: 40,
        averageSpeedModerateMax: 55,
    },

    // Background GPS reporting (mirrors background_location_service.dart)
    backgroundGps: {
        slowKmh: 10,
        consecutiveReadingsForReport: 2,
        minIntervalMinutes: 15,
    },

    // Dashboard auto-refresh
    dashboard: {
        refreshIntervalSeconds: 30,
    },

    // Alert auto-dismiss
    alertAutoDismissSeconds: 5,

    // Map defaults (WGS-84; matches both apps)
    map: {
        center: { lat: 33.5138, lng: 36.2765 },
        initialZoom: 12,
        minZoom: 10,
        maxZoom: 19,
    },
};
