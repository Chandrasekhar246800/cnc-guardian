'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface MetricCardProps {
  title: string;
  value: number;
  unit: string;
  icon: LucideIcon;
  sparklineData: number[];
  threshold?: number;
  isAboveThreshold?: boolean;
}

export default function MetricCard({
  title,
  value,
  unit,
  icon: Icon,
  sparklineData,
  threshold,
  isAboveThreshold = false,
}: MetricCardProps) {
  const shouldGlow = threshold !== undefined && isAboveThreshold;
  
  const glowClass = shouldGlow
    ? isAboveThreshold && value > threshold
      ? 'glow-red'
      : 'glow-yellow'
    : '';

  const chartData = sparklineData.map((val, idx) => ({ value: val, index: idx }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={`glass-panel rounded-xl p-6 ${glowClass} transition-all duration-300`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-800/50 rounded-lg">
            <Icon className="w-6 h-6 text-neon-blue" strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-gray-400 text-sm font-medium">{title}</p>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <motion.div
          key={value}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex items-baseline gap-2"
        >
          <span className="text-4xl font-bold text-white">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </span>
          <span className="text-xl text-gray-400 font-medium">{unit}</span>
        </motion.div>
      </div>

      {/* Sparkline Chart */}
      <div className="h-16 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line
              type="monotone"
              dataKey="value"
              stroke="#00d4ff"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
