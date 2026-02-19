'use client';

import { useEffect, useState } from 'react';
import { Gauge, Zap, Thermometer, Activity, Radio } from 'lucide-react';
import Header from '@/components/Header';
import HealthGauge from '@/components/HealthGauge';
import MetricCard from '@/components/MetricCard';
import Alerts from '@/components/Alerts';
import RPMChart from '@/components/Charts/RPMChart';
import TemperatureChart from '@/components/Charts/TemperatureChart';
import VibrationChart from '@/components/Charts/VibrationChart';
import {
  MachineData,
  HistoricalData,
  generateMachineData,
  initializeHistoricalData,
  updateHistoricalData,
} from '@/lib/simulator';

export default function Dashboard() {
  const [currentData, setCurrentData] = useState<MachineData | null>(null);
  const [historicalData, setHistoricalData] = useState<HistoricalData | null>(null);
  const [isFaultMode, setIsFaultMode] = useState(false);

  // Initialize data on mount
  useEffect(() => {
    const initial = generateMachineData(null, false);
    setCurrentData(initial);
    setHistoricalData(initializeHistoricalData());
  }, []);

  // Simulate live updates every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const newData = generateMachineData(currentData, isFaultMode);
      setCurrentData(newData);
      
      if (historicalData) {
        setHistoricalData(updateHistoricalData(historicalData, newData));
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [currentData, historicalData, isFaultMode]);

  if (!currentData || !historicalData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-400">Initializing systems...</div>
      </div>
    );
  }

  // Format chart data
  const formatChartData = (values: number[], timestamps: number[]) => {
    return values.map((value, idx) => ({
      value,
      time: new Date(timestamps[idx]).toLocaleTimeString('en-US', {
        hour12: false,
        minute: '2-digit',
        second: '2-digit',
      }),
    }));
  };

  const rpmChartData = formatChartData(historicalData.rpm, historicalData.timestamps);
  const temperatureChartData = formatChartData(
    historicalData.temperature,
    historicalData.timestamps
  );
  const vibrationChartData = formatChartData(
    historicalData.vibration,
    historicalData.timestamps
  );

  // Get last N points for sparklines
  const getSparklineData = (data: number[], count: number = 10) => {
    return data.slice(-count);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Header
          status={currentData.status}
          isFaultMode={isFaultMode}
          onToggleFault={() => setIsFaultMode(!isFaultMode)}
        />

        {/* Alert Banner */}
        <Alerts
          status={currentData.status}
          temperature={currentData.temperature}
          vibration={currentData.vibration}
        />

        {/* Top Section - Health Gauge */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-1">
            <HealthGauge healthScore={currentData.health_score} />
          </div>

          {/* Metric Cards Grid */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <MetricCard
              title="Spindle RPM"
              value={currentData.rpm}
              unit="RPM"
              icon={Gauge}
              sparklineData={getSparklineData(historicalData.rpm)}
              threshold={3000}
              isAboveThreshold={false}
            />
            <MetricCard
              title="Voltage"
              value={currentData.voltage}
              unit="V"
              icon={Zap}
              sparklineData={getSparklineData(historicalData.rpm).map(() =>
                Math.random() * 40 + 200
              )}
            />
            <MetricCard
              title="Current"
              value={currentData.current}
              unit="A"
              icon={Activity}
              sparklineData={getSparklineData(historicalData.rpm).map(() =>
                Math.random() * 3 + 4.5
              )}
            />
            <MetricCard
              title="Temperature"
              value={currentData.temperature}
              unit="°C"
              icon={Thermometer}
              sparklineData={getSparklineData(historicalData.temperature)}
              threshold={75}
              isAboveThreshold={true}
            />
            <MetricCard
              title="Vibration"
              value={currentData.vibration}
              unit="mm/s"
              icon={Radio}
              sparklineData={getSparklineData(historicalData.vibration)}
              threshold={1.5}
              isAboveThreshold={true}
            />
            <MetricCard
              title="Power"
              value={currentData.power}
              unit="W"
              icon={Zap}
              sparklineData={getSparklineData(historicalData.rpm).map(
                () => Math.random() * 400 + 1000
              )}
            />
          </div>
        </div>

        {/* Bottom Section - Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <RPMChart data={rpmChartData} />
          <TemperatureChart data={temperatureChartData} />
          <VibrationChart data={vibrationChartData} />
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Real-time Industrial IoT Monitoring System • AI-Powered Predictive Maintenance</p>
          <p className="mt-1">Data updates every 2 seconds • Last update: {new Date().toLocaleTimeString()}</p>
        </div>
      </div>
    </main>
  );
}
