import React from 'react';
import { useSimulationContext } from '../context/SimulationContext';
import { Play, Square, RotateCcw, Zap, Brain, Settings2, Download } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const WorkloadController = () => {
    const {
        workloadMode, setWorkloadMode,
        isRunning, setIsRunning,
        optimizationMode, setOptimizationMode,
        resetSimulation,
        coreCount, toggleCoreCount,
        history
    } = useSimulationContext();

    const workloads = [
        { id: 'low', label: 'Low', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
        { id: 'medium', label: 'Medium', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
        { id: 'high', label: 'High', color: 'bg-red-500/20 text-red-500 border-red-500/30' },
        { id: 'burst', label: 'Burst', color: 'bg-amber-500/20 text-amber-500 border-amber-500/30' }
    ];

    const exportResults = () => {
        const data = JSON.stringify(history, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `simulation_report_${new Date().getTime()}.json`;
        a.click();
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-wrap gap-4 items-center justify-between">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setIsRunning(!isRunning)}
                        className={cn("btn-primary", !isRunning ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20" : "bg-red-600 hover:bg-red-700 shadow-red-500/20")}
                    >
                        {isRunning ? <Square size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                        {isRunning ? 'Stop Simulation' : 'Start Simulation'}
                    </button>
                    <button onClick={resetSimulation} className="btn-secondary">
                        <RotateCcw size={18} /> Reset
                    </button>
                    <button onClick={exportResults} className="btn-secondary">
                        <Download size={18} /> Export Results
                    </button>
                </div>

                <div className="flex items-center gap-3 bg-surface p-1.5 rounded-xl border border-white/10 shadow-lg">
                    <button
                        onClick={() => setOptimizationMode('normal')}
                        className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2", optimizationMode === 'normal' ? "bg-white/10 text-white shadow-inner" : "text-slate-500 hover:text-slate-300")}
                    >
                        <Zap size={16} /> Normal Mode
                    </button>
                    <button
                        onClick={() => setOptimizationMode('ai')}
                        className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2", optimizationMode === 'ai' ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20" : "text-slate-500 hover:text-slate-300")}
                    >
                        <Brain size={16} /> AI Optimized Mode
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass-card p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Settings2 size={18} className="text-slate-400" />
                        <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">Workload Profile</h4>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                        {workloads.map((wl) => (
                            <button
                                key={wl.id}
                                onClick={() => setWorkloadMode(wl.id)}
                                className={cn(
                                    "px-3 py-3 rounded-xl border text-sm font-bold transition-all",
                                    workloadMode === wl.id ? wl.color : "bg-surface-lighter text-slate-500 border-white/5 hover:border-white/10"
                                )}
                            >
                                {wl.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="glass-card p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Settings2 size={18} className="text-slate-400" />
                        <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">Hardware Config</h4>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={toggleCoreCount}
                            className={cn("flex-1 px-4 py-3 rounded-xl border font-bold transition-all", coreCount === 4 ? "bg-indigo-500/20 text-indigo-400 border-indigo-500/30" : "bg-surface-lighter text-slate-500 border-white/5")}
                        >
                            4 Cores
                        </button>
                        <button
                            onClick={toggleCoreCount}
                            className={cn("flex-1 px-4 py-3 rounded-xl border font-bold transition-all", coreCount === 8 ? "bg-indigo-500/20 text-indigo-400 border-indigo-500/30" : "bg-surface-lighter text-slate-500 border-white/5")}
                        >
                            8 Cores
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WorkloadController;
