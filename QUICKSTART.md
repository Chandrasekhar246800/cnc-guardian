# Quick Start Guide

## Prerequisites
- Node.js 18.x or later
- npm, yarn, or pnpm

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run development server**
   ```bash
   npm run dev
   ```

3. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## What You'll See

### Dashboard Features
- **CNC-01 Machine Monitor** header with live status
- **Health Score** circular gauge (updates every 2 seconds)
- **6 Metric Cards** with animated values and sparklines
- **3 Real-time Charts** showing RPM, Temperature, and Vibration

### Testing Fault Mode
Click the **"Simulate Fault"** button to trigger:
- Temperature spike to 90°C+
- Vibration increase to 2.0+ mm/s
- Health score drops below 50
- Critical alert banner appears
- Status changes to "Critical" (red indicator)

## Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel

### Option 1: GitHub
1. Push to GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Click "Deploy"

### Option 2: Vercel CLI
```bash
npm install -g vercel
vercel login
vercel
```

### Option 3: Deploy Button
Click the "Deploy to Vercel" button in the README

## Environment Variables
None required! This dashboard runs entirely client-side.

## Performance
- Build size: ~242 KB First Load JS
- Fully static generation
- Client-side data simulation
- No API routes or server dependencies

## Troubleshooting

### Build fails
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Port already in use
```bash
npm run dev -- -p 3001
```

### TypeScript errors
Ensure you're using TypeScript 5.x:
```bash
npm install -D typescript@latest
```

## Next Steps
1. Customize the machine parameters in `/lib/simulator.ts`
2. Add more metrics in the dashboard
3. Modify the color scheme in `tailwind.config.ts`
4. Add authentication for production use
5. Connect to real IoT devices via WebSocket

Enjoy your Industrial IoT Dashboard! 🚀
