import React from 'react';
import { useSimulationContext } from '../context/SimulationContext';
import { Terminal, Clock, Info, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DecisionLogs = () => {
    const { logs } = useSimulationContext();

    return (
        <div className="glass-card p-6 border-slate-700/30 flex flex-col h-[400px]">
            <div className="flex items-center gap-2 mb-4 shrink-0">
                <div className="bg-slate-700/20 p-2 rounded-lg">
                    <Terminal size={18} className="text-slate-400" />
                </div>
                <h3 className="text-lg font-bold font-heading">AI Optimization Logs</h3>
            </div>

            <div className="overflow-y-auto flex-grow pr-2 space-y-2.5 custom-scrollbar">
                <AnimatePresence initial={false}>
                    {logs.map((log) => (
                        <motion.div
                            key={log.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex gap-3 text-xs border-b border-white/5 pb-2.5 last:border-0"
                        >
                            <span className="text-slate-500 font-mono shrink-0 flex items-center gap-1">
                                <Clock size={12} /> {log.time}
                            </span>
                            <div className="flex gap-2 items-start text-slate-300">
                                {log.type === 'warning' ? (
                                    <AlertTriangle size={14} className="text-amber-500 shrink-0 mt-0.5" />
                                ) : (
                                    <Info size={14} className="text-blue-500 shrink-0 mt-0.5" />
                                )}
                                <span>{log.message}</span>
                            </div>
                        </motion.div>
                    ))}
                    {logs.length === 0 && (
                        <div className="text-slate-500 text-center py-10 italic">
                            Simulation logs will appear here once started...
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default DecisionLogs;
