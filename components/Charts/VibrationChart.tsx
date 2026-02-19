'use client';

import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface VibrationChartProps {
  data: Array<{ time: string; value: number }>;
}

export default function VibrationChart({ data }: VibrationChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="glass-panel rounded-xl p-6"
    >
      <h3 className="text-xl font-semibold text-white mb-4">Vibration Analysis</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
          <XAxis
            dataKey="time"
            stroke="#94a3b8"
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            tickLine={{ stroke: '#94a3b8' }}
          />
          <YAxis
            stroke="#94a3b8"
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            tickLine={{ stroke: '#94a3b8' }}
            domain={[0, 'dataMax + 0.5']}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              border: '1px solid rgba(0, 255, 136, 0.5)',
              borderRadius: '8px',
              color: '#fff',
            }}
            labelStyle={{ color: '#94a3b8' }}
            itemStyle={{ color: '#00ff88' }}
          />
          {/* Warning threshold */}
          <ReferenceLine
            y={1.5}
            stroke="#ffd700"
            strokeDasharray="5 5"
            strokeWidth={2}
            label={{ value: 'Warning', fill: '#ffd700', fontSize: 12 }}
          />
          {/* Critical threshold */}
          <ReferenceLine
            y={2.0}
            stroke="#ff0044"
            strokeDasharray="5 5"
            strokeWidth={2}
            label={{ value: 'Critical', fill: '#ff0044', fontSize: 12 }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#00ff88"
            strokeWidth={3}
            dot={false}
            isAnimationActive={true}
            animationDuration={500}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
