export interface MachineData {
  rpm: number;
  voltage: number;
  current: number;
  temperature: number;
  vibration: number;
  health_score: number;
  status: 'Normal' | 'Warning' | 'Critical';
  power: number;
  timestamp: number;
}

export interface HistoricalData {
  rpm: number[];
  temperature: number[];
  vibration: number[];
  timestamps: number[];
}

const BASE_DATA = {
  rpm: 4500,
  voltage: 220,
  current: 5.8,
  temperature: 62,
  vibration: 0.8,
  health_score: 87,
  status: 'Normal' as const,
};

// Random fluctuation helper
const randomFluctuation = (base: number, range: number): number => {
  return base + (Math.random() - 0.5) * 2 * range;
};

// Calculate health score based on parameters
const calculateHealthScore = (
  temperature: number,
  vibration: number,
  rpm: number,
  isFault: boolean
): number => {
  if (isFault) {
    return Math.max(20, Math.random() * 30 + 20); // 20-50 range
  }

  let score = 100;

  // Temperature penalties
  if (temperature > 85) score -= 40;
  else if (temperature > 75) score -= 25;
  else if (temperature > 65) score -= 10;

  // Vibration penalties
  if (vibration > 2.0) score -= 35;
  else if (vibration > 1.5) score -= 20;
  else if (vibration > 1.0) score -= 8;

  // RPM penalties
  if (rpm < 3000) score -= 30;
  else if (rpm < 4000) score -= 15;

  return Math.max(0, Math.min(100, score));
};

// Determine status based on metrics
const determineStatus = (
  temperature: number,
  vibration: number,
  rpm: number,
  healthScore: number
): 'Normal' | 'Warning' | 'Critical' => {
  if (temperature > 85 || vibration > 2.0 || healthScore < 50) {
    return 'Critical';
  }
  if (temperature > 75 || vibration > 1.5 || rpm < 3000 || healthScore < 70) {
    return 'Warning';
  }
  return 'Normal';
};

// Generate new data point
export const generateMachineData = (
  previousData: MachineData | null,
  isFault: boolean
): MachineData => {
  const base = previousData || { ...BASE_DATA, power: 0, timestamp: Date.now() };

  let rpm: number;
  let voltage: number;
  let current: number;
  let temperature: number;
  let vibration: number;

  if (isFault) {
    // Simulate fault condition
    temperature = randomFluctuation(92, 3);
    vibration = randomFluctuation(2.3, 0.3);
    rpm = randomFluctuation(3500, 300);
    voltage = randomFluctuation(215, 8);
    current = randomFluctuation(6.5, 0.5);
  } else {
    // Normal operation with smooth transitions
    rpm = randomFluctuation(base.rpm, 200);
    voltage = randomFluctuation(base.voltage, 5);
    current = randomFluctuation(base.current, 0.3);
    temperature = randomFluctuation(base.temperature, 2);
    vibration = randomFluctuation(base.vibration, 0.1);

    // Clamp values to reasonable ranges
    rpm = Math.max(3000, Math.min(6000, rpm));
    voltage = Math.max(200, Math.min(240, voltage));
    current = Math.max(4.5, Math.min(7.5, current));
    temperature = Math.max(50, Math.min(75, temperature));
    vibration = Math.max(0.3, Math.min(1.5, vibration));
  }

  const power = voltage * current;
  const health_score = calculateHealthScore(temperature, vibration, rpm, isFault);
  const status = determineStatus(temperature, vibration, rpm, health_score);

  return {
    rpm: Math.round(rpm),
    voltage: Math.round(voltage * 10) / 10,
    current: Math.round(current * 10) / 10,
    temperature: Math.round(temperature * 10) / 10,
    vibration: Math.round(vibration * 100) / 100,
    health_score: Math.round(health_score),
    status,
    power: Math.round(power * 10) / 10,
    timestamp: Date.now(),
  };
};

// Initialize historical data
export const initializeHistoricalData = (): HistoricalData => {
  const data: HistoricalData = {
    rpm: [],
    temperature: [],
    vibration: [],
    timestamps: [],
  };

  let currentData: MachineData | null = null;
  const now = Date.now();

  // Generate last 30 data points (1 minute of history at 2-second intervals)
  for (let i = 29; i >= 0; i--) {
    currentData = generateMachineData(currentData, false);
    data.rpm.push(currentData.rpm);
    data.temperature.push(currentData.temperature);
    data.vibration.push(currentData.vibration);
    data.timestamps.push(now - i * 2000);
  }

  return data;
};

// Update historical data (maintain last 30 points)
export const updateHistoricalData = (
  historical: HistoricalData,
  newData: MachineData
): HistoricalData => {
  const maxPoints = 30;

  return {
    rpm: [...historical.rpm.slice(-maxPoints + 1), newData.rpm],
    temperature: [...historical.temperature.slice(-maxPoints + 1), newData.temperature],
    vibration: [...historical.vibration.slice(-maxPoints + 1), newData.vibration],
    timestamps: [...historical.timestamps.slice(-maxPoints + 1), newData.timestamp],
  };
};
