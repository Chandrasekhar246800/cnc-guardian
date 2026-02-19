'use client';

import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

interface HeaderProps {
  status: 'Normal' | 'Warning' | 'Critical';
  isFaultMode: boolean;
  onToggleFault: () => void;
}

export default function Header({ status, isFaultMode, onToggleFault }: HeaderProps) {
  const statusColors = {
    Normal: 'bg-neon-green',
    Warning: 'bg-neon-yellow',
    Critical: 'bg-neon-red',
  };

  const statusGlow = {
    Normal: 'shadow-[0_0_20px_rgba(0,255,136,0.5)]',
    Warning: 'shadow-[0_0_20px_rgba(255,215,0,0.5)]',
    Critical: 'shadow-[0_0_20px_rgba(255,0,68,0.5)]',
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel rounded-2xl p-6 mb-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Activity className="w-12 h-12 text-neon-blue" strokeWidth={1.5} />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-1 -right-1 w-3 h-3 bg-neon-blue rounded-full"
            />
          </div>
          
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              CNC-01 Industrial Monitor
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Real-time Machine Health Analysis
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {/* Fault Simulation Toggle */}
          <button
            onClick={onToggleFault}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              isFaultMode
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-slate-700 hover:bg-slate-600 text-gray-200'
            }`}
          >
            {isFaultMode ? '⚠️ Fault Mode ON' : 'Simulate Fault'}
          </button>

          {/* Status Indicator */}
          <div className="flex items-center gap-3 px-6 py-3 bg-slate-800/50 rounded-xl border border-slate-700">
            <span className="text-gray-400 text-sm font-medium">Status:</span>
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className={`w-3 h-3 rounded-full ${statusColors[status]} ${statusGlow[status]}`}
              />
              <span
                className={`font-bold text-lg ${
                  status === 'Normal'
                    ? 'text-neon-green'
                    : status === 'Warning'
                    ? 'text-neon-yellow'
                    : 'text-neon-red'
                }`}
              >
                {status}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
