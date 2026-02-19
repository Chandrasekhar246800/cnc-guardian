'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import { useState } from 'react';

interface AlertsProps {
  status: 'Normal' | 'Warning' | 'Critical';
  temperature: number;
  vibration: number;
}

export default function Alerts({ status, temperature, vibration }: AlertsProps) {
  const [dismissed, setDismissed] = useState(false);

  const showAlert = status === 'Critical' && !dismissed;

  const alerts = [];
  
  if (temperature > 85) {
    alerts.push('Critical temperature detected');
  }
  if (vibration > 2.0) {
    alerts.push('Excessive vibration levels');
  }
  if (status === 'Critical') {
    alerts.push('Machine health critically low');
  }

  return (
    <AnimatePresence>
      {showAlert && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.95 }}
          className="mb-6"
        >
          <div className="bg-gradient-to-r from-red-900/80 to-red-800/80 border-2 border-neon-red rounded-xl p-6 glow-red">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
                >
                  <AlertTriangle className="w-8 h-8 text-neon-red" strokeWidth={2} />
                </motion.div>
                
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    ⚠️ CRITICAL ALERT
                  </h3>
                  <ul className="space-y-1">
                    {alerts.map((alert, idx) => (
                      <li key={idx} className="text-red-200 text-sm">
                        • {alert}
                      </li>
                    ))}
                  </ul>
                  <p className="text-red-300 text-sm mt-3 font-semibold">
                    Immediate maintenance required
                  </p>
                </div>
              </div>

              <button
                onClick={() => setDismissed(true)}
                className="p-2 hover:bg-red-800/50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-red-200" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
