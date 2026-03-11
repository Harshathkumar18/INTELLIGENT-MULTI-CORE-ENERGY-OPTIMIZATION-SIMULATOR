import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Thermometer, Zap, Activity } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const CoreCard = ({ core }) => {
    const isGated = core.status === 'Power-Gated';
    const isHot = core.temperature > 75;
    const isWarn = core.temperature > 65;

    const statusColor = isGated ? 'text-slate-500' : isHot ? 'text-red-500' : isWarn ? 'text-amber-500' : 'text-emerald-500';
    const bgColor = isGated ? 'bg-slate-900/40' : isHot ? 'bg-red-500/10' : isWarn ? 'bg-amber-500/10' : 'bg-emerald-500/10';
    const borderColor = isGated ? 'border-slate-800' : isHot ? 'border-red-500/30' : isWarn ? 'border-amber-500/30' : 'border-emerald-500/30';

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={cn(
                "glass-card p-5 flex flex-col gap-4 min-w-[200px] border-2",
                bgColor, borderColor
            )}
        >
            <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-bold text-slate-400">CORE {core.id}</span>
                <div className={cn("px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
                    isGated ? "bg-slate-800 text-slate-500" : "bg-emerald-500/20 text-emerald-400 animate-pulse")}>
                    {core.status}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col">
                    <span className="stat-label">Utilization</span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                        <Activity size={14} className="text-indigo-400" />
                        <span className="text-lg font-bold font-mono">{core.utilization}%</span>
                    </div>
                </div>
                <div className="flex flex-col">
                    <span className="stat-label">Frequency</span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                        <Cpu size={14} className="text-blue-400" />
                        <span className="text-lg font-bold font-mono">{core.frequency} GHz</span>
                    </div>
                </div>
                <div className="flex flex-col">
                    <span className="stat-label">Power</span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                        <Zap size={14} className="text-yellow-400" />
                        <span className="text-lg font-bold font-mono">{core.power}W</span>
                    </div>
                </div>
                <div className="flex flex-col">
                    <span className="stat-label">Temp</span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                        <Thermometer size={14} className={statusColor} />
                        <span className={cn("text-lg font-bold font-mono", statusColor)}>{core.temperature}°C</span>
                    </div>
                </div>
            </div>

            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mt-1">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${core.utilization}%` }}
                    className={cn("h-full", isHot ? "bg-red-500" : "bg-emerald-500")}
                />
            </div>
        </motion.div>
    );
};

export default CoreCard;
