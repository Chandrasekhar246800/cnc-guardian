'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface HealthGaugeProps {
  healthScore: number;
}

export default function HealthGauge({ healthScore }: HealthGaugeProps) {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    setDisplayScore(healthScore);
  }, [healthScore]);

  const getColor = (score: number) => {
    if (score >= 80) return '#00ff88'; // neon-green
    if (score >= 50) return '#ffd700'; // neon-yellow
    return '#ff0044'; // neon-red
  };

  const getGlowColor = (score: number) => {
    if (score >= 80) return '0 0 30px rgba(0, 255, 136, 0.6)';
    if (score >= 50) return '0 0 30px rgba(255, 215, 0, 0.6)';
    return '0 0 30px rgba(255, 0, 68, 0.6)';
  };

  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (displayScore / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-panel rounded-2xl p-8 flex flex-col items-center justify-center"
      style={{ boxShadow: getGlowColor(displayScore) }}
    >
      <h3 className="text-xl font-semibold text-gray-300 mb-6">Machine Health</h3>
      
      <div className="relative w-64 h-64">
        {/* Background Circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="rgba(148, 163, 184, 0.2)"
            strokeWidth="16"
            fill="none"
          />
          
          {/* Animated Progress Circle */}
          <motion.circle
            cx="128"
            cy="128"
            r="120"
            stroke={getColor(displayScore)}
            strokeWidth="16"
            fill="none"
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: 'easeOut' }}
            style={{
              strokeDasharray: circumference,
              filter: `drop-shadow(${getGlowColor(displayScore)})`,
            }}
          />
        </svg>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            key={displayScore}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="text-7xl font-bold"
            style={{ color: getColor(displayScore) }}
          >
            {displayScore}
          </motion.div>
          <div className="text-gray-400 text-lg font-medium mt-2">
            Health Score
          </div>
        </div>
      </div>

      {/* Status Text */}
      <div className="mt-6 text-center">
        <div className="text-sm text-gray-500">
          {displayScore >= 80 && 'Optimal Performance'}
          {displayScore >= 50 && displayScore < 80 && 'Requires Attention'}
          {displayScore < 50 && 'Critical - Immediate Action Required'}
        </div>
      </div>
    </motion.div>
  );
}
