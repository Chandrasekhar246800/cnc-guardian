# Industrial IoT Dashboard - CNC Machine Monitor

A production-ready real-time industrial IoT monitoring dashboard built with Next.js 14, featuring AI-powered predictive maintenance simulation for CNC machines.

![Dashboard Preview](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 🚀 Features

- **Real-time Monitoring**: Live data updates every 2 seconds
- **Machine Health Scoring**: AI-based health analysis with visual indicators
- **Interactive Charts**: RPM, Temperature, and Vibration trending with Recharts
- **Alert System**: Critical alerts with visual and contextual warnings
- **Fault Simulation**: Toggle to simulate machine failures and critical conditions
- **Responsive Design**: Fully responsive glassmorphism UI with dark industrial theme
- **Production Optimized**: Built for Vercel deployment with client-side data simulation

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📦 Installation

```bash
npm install
```

## 🏃 Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## 🔨 Build

```bash
npm run build
```

## 🚢 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub
2. Import the project in Vercel
3. Deploy with default settings

Or use Vercel CLI:

```bash
npm install -g vercel
vercel
```

The dashboard is fully client-side with no backend requirements, making it perfect for edge deployment.

## 📊 Dashboard Components

### Top Section
- **Header**: Machine name, live status indicator, and fault simulation toggle
- **Health Gauge**: Circular progress ring showing machine health score (0-100)
- **Alert Banner**: Critical alerts when machine health is compromised

### Middle Section - Metrics
Six real-time metric cards displaying:
- Spindle RPM
- Voltage (V)
- Current (A)
- Temperature (°C)
- Vibration (mm/s)
- Power Consumption (W)

Each card includes:
- Large animated values
- Mini sparkline trends
- Threshold-based glow effects

### Bottom Section - Charts
Three detailed line charts:
- **RPM Chart**: Spindle speed over time
- **Temperature Chart**: With warning/critical thresholds
- **Vibration Chart**: With warning/critical thresholds

## ⚙️ Data Simulation

All data is simulated client-side using `/lib/simulator.ts`:
- Base values with random fluctuations
- Health score calculated from temperature, vibration, and RPM
- Auto-status assignment (Normal/Warning/Critical)
- Maintains 30 data points (1 minute of history)

### Fault Mode
Enable "Simulate Fault" to trigger:
- Temperature → 90°C+
- Vibration → 2.0+ mm/s
- Health Score → <50
- Status → Critical
- Red alert banner

## 🎨 Design Features

- Dark industrial theme (#0f172a background)
- Glassmorphism cards with backdrop blur
- Neon accent colors (green/yellow/red)
- Smooth Framer Motion animations
- Glow effects on critical metrics
- Professional industrial aesthetics

## 📁 Project Structure

```
iot-dashboard/
├── app/
│   ├── page.tsx          # Main dashboard
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── Header.tsx        # Dashboard header
│   ├── HealthGauge.tsx   # Health score gauge
│   ├── MetricCard.tsx    # Metric display card
│   ├── Alerts.tsx        # Alert banner
│   └── Charts/
│       ├── RPMChart.tsx
│       ├── TemperatureChart.tsx
│       └── VibrationChart.tsx
└── lib/
    └── simulator.ts      # Data simulation logic
```

## 🔧 Configuration

### Tailwind Config
Custom colors and animations defined in `tailwind.config.ts`:
- Neon colors (green, yellow, red, blue)
- Glow animations
- Custom utility classes

### Next.js Config
Minimal configuration in `next.config.mjs` - optimized for Vercel.

## 📝 License

MIT

## 👨‍💻 Author

Built as a production-ready portfolio project demonstrating modern web technologies and industrial IoT monitoring systems.
