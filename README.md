# Damascus Traffic Monitoring Dashboard

A government traffic monitoring system designed to visualize and analyze real-time traffic conditions within the city of Damascus.

![Dashboard Preview](https://img.shields.io/badge/Status-Ready-success)
![Technology](https://img.shields.io/badge/Tech-Vanilla_JS-yellow)

## 🚀 Features

### Core Functionality
- **Read-only Dashboard** - No authentication required
- **Real-time Updates** - Data refreshes every 30 seconds
- **Interactive 2D Traffic Map** - Zoom and pan enabled
- **Live Analytics** - Charts and statistics update dynamically
- **Alert System** - Real-time traffic alerts and notifications
- **Export Capabilities** - PDF and Excel export (ready for backend integration)

### Components
1. **Header Section**
   - Real-time clock
   - Live status indicator (pulsing red dot)
   - Auto-refresh countdown

2. **Traffic Statistics Cards** (6 metrics)
   - Total Active Vehicles
   - Congested Roads
   - High-Pressure Intersections
   - Accidents Today
   - Closed Roads
   - Average Speed (km/h)

3. **Analytics Charts**
   - Line Chart: Traffic density by hour
   - Pie Chart: Traffic status distribution
   - Geographic heatmap: District congestion
   - Heatmap: Area pressure intensity

4. **2D Traffic Map**
   - Damascus road network visualization
   - Color-coded by traffic status
   - Interactive tooltips with road details
   - Zoom and pan functionality

5. **Alerts Panel**
   - Real-time accident notifications
   - Road closure alerts
   - Congestion warnings

6. **Reports & Data Tables**
   - Most active area statistics
   - Weekly traffic comparison table
   - Export functionality

## 🎨 Design System

### Color Palette

**Forest (Primary Background)**
- Main Background: `#002623`
- Card Background: `#054239`
- Primary Text: `#FFFFFF`

**Deep Umber (Critical / Heavy Traffic)**
- Critical: `#6B1F2A`
- Medium: `#4A151E`
- Deep: `#260F14`

**Golden Wheat (Moderate Traffic / Warnings)**
- Light: `#EDEBE0`
- Medium: `#B9A179`
- Dark: `#988561`

**Forest (Normal Traffic / Safe Flow)**
- Normal: `#428177`
- Dark: `#054239`
- Deep: `#002623`

### Typography
- Font Family: **Inter** (from Google Fonts)
- Modern sans-serif for clarity and professionalism

## 📁 Project Structure

```
Damascus_Test/
├── index.html           # Main HTML structure
├── styles/
│   └── main.css        # Complete styling and design system
└── js/
    ├── data.js         # Mock data and data simulation
    └── main.js         # Application logic and controllers
```

## 🚀 How to Run

### Option 1: Direct Browser Open
1. Navigate to the project folder
2. Double-click `index.html`
3. The dashboard will open in your default browser

### Option 2: Local Server (Recommended)
If you have Python installed:
```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

If you have Node.js installed:
```bash
npx -y serve

# Opens automatically in browser
```

### Option 3: VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

## 💡 Features in Detail

### Real-time Data Simulation
The dashboard uses mock data that simulates real-time traffic conditions:
- Data updates every 30 seconds
- Random variations in traffic flow
- Dynamic alert generation
- Road status changes based on congestion levels

### Interactive Map
- **Click and Drag** to pan the map
- **Mouse Wheel** to zoom in/out
- **Hover** over roads to see detailed information
- Roads are color-coded:
  - 🟢 Green: Normal flow
  - 🟡 Yellow: Moderate congestion
  - 🔴 Red: Heavy congestion
  - ⚫ Black: Road closed

### Charts
All charts are built with **Chart.js** and feature:
- Smooth animations (300ms)
- Dark theme integration
- Interactive tooltips
- Responsive design

## 🔌 Backend Integration

The dashboard is designed to work with mock data but can easily integrate with real APIs:

1. **Replace mock data in `js/data.js`** with API calls
2. **Update functions in `js/main.js`** to fetch from your endpoints
3. **Modify the refresh interval** as needed

### API Endpoints Expected:
- `GET /api/stats` - Traffic statistics
- `GET /api/road-statuses` - Road network data with GeoJSON geometry
- `GET /api/alerts` - Real-time alerts
- `GET /api/reports/recent` - Recent incident reports from the mobile app
- `GET /api/alerts/stream` - SSE stream for real-time alert push

## 🎯 Design Philosophy

The dashboard follows a **Smart City Command Center** aesthetic:
- Dark government theme
- High contrast for readability
- Data-focused layout
- Professional institutional appearance
- Clean, minimal, and structured
- No unnecessary animations (max 300ms transitions)

## 📱 Responsive Design

The dashboard is fully responsive and works on:
- Desktop displays (optimized)
- Tablets
- Mobile devices (stacked layout)

## 🔧 Customization

### Changing Refresh Interval
Edit the countdown reset value in `js/main.js`:
```javascript
if (refreshCountdown <= 0) {
    refreshCountdown = 30; // Change this value (in seconds)
    // ...
}
```

### Adding New Roads
Roads are Leaflet polylines defined by arrays of `[lat, lng]` pairs. Add entries to the `FALLBACK_ROADS` array in `js/main.js`:
```javascript
FALLBACK_ROADS = [
    {
        name: 'Your Road Name',
        highway: 'primary',         // motorway | trunk | primary | secondary | tertiary
        status: 'normal',           // normal | moderate | heavy | closed
        speed: 60,
        coords: [                   // WGS-84 [lat, lng] pairs
            [33.510, 36.290],
            [33.515, 36.305],
            [33.520, 36.320]
        ]
    }
]
```

### Modifying Colors
All colors are defined as CSS variables in `styles/main.css`:
```css
:root {
    --color-bg-main: #002623;
    --color-critical: #6B1F2A;
    /* ... etc */
}
```

## 📊 Performance

- **Lightweight**: No heavy frameworks
- **Fast Loading**: Minimal dependencies (only Chart.js)
- **Smooth Animations**: Hardware-accelerated CSS transitions
- **Efficient Updates**: Targeted DOM updates only

## 🌐 Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Opera (latest)

**Note**: Requires a modern browser with ES6 module support.

## 📄 License

This project is a government dashboard demonstration.

## 🤝 Support

For questions or issues:
1. Check the browser console for errors
2. Ensure all files are in the correct structure
3. Verify you're using a modern browser
4. Make sure JavaScript is enabled

---

**Built with ❤️ for Damascus Traffic Management**
