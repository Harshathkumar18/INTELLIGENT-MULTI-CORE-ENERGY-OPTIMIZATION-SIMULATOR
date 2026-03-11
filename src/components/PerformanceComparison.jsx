import React from 'react';
import { useSimulationContext } from '../context/SimulationContext';
import { Check, ShieldCheck, Zap, Info } from 'lucide-react';

const PerformanceComparison = () => {
    const { metrics, optimizationMode } = useSimulationContext();

    const comparisonData = [
        { mode: 'Normal Mode', power: '~120W (Peak)', perf: '100%', temp: 'High (70-85°C)', status: 'Standard' },
        { mode: 'AI Optimized Mode', power: `${metrics.totalPower || 0}W`, perf: `${100 - metrics.perfLoss}%`, temp: 'Regulated (45-65°C)', status: 'Active' }
    ];

    return (
        <div className="glass-card p-6 overflow-hidden">
            <div className="flex md:flex-row flex-col justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h3 className="text-xl font-bold font-heading text-white">System Efficiency Metrics</h3>
                    <p className="text-slate-400 text-sm">Comparison of standard operation vs AI-driven optimization</p>
                </div>
                <div className="flex gap-4">
                    <div className="flex flex-col items-center px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                        <span className="text-xs uppercase tracking-tighter text-emerald-400 font-bold">Energy Savings</span>
                        <span className="text-2xl font-black text-emerald-500">{metrics.energySavings.toFixed(1)}%</span>
                    </div>
                    <div className="flex flex-col items-center px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
                        <span className="text-xs uppercase tracking-tighter text-indigo-400 font-bold">Efficiency Score</span>
                        <span className="text-2xl font-black text-indigo-500 font-mono">{metrics.efficiencyScore.toFixed(0)}</span>
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-white/10">
                            <th className="pb-4 pt-2 font-bold stat-label">Simulation Mode</th>
                            <th className="pb-4 pt-2 font-bold stat-label">Power Usage</th>
                            <th className="pb-4 pt-2 font-bold stat-label">Performance</th>
                            <th className="pb-4 pt-2 font-bold stat-label">Temperature</th>
                            <th className="pb-4 pt-2 font-bold stat-label">Optimization</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        <tr className="group">
                            <td className="py-5 font-bold text-slate-400">Normal Mode</td>
                            <td className="py-5 text-slate-300">120W - Max</td>
                            <td className="py-5 text-slate-300">100% Core Frequency</td>
                            <td className="py-5 text-red-400/80">Unregulated Peak</td>
                            <td className="py-5"><span className="text-slate-500 text-xs font-bold uppercase py-1 px-2 border border-slate-700/50 rounded-lg">No Logic</span></td>
                        </tr>
                        <tr className="group bg-indigo-500/5">
                            <td className="py-5 font-bold text-indigo-400">AI Mode (Current)</td>
                            <td className="py-5 text-indigo-300 font-mono">{metrics.totalPower}W Dynamic</td>
                            <td className="py-5 text-indigo-300">Balanced ({100 - metrics.perfLoss.toFixed(1)}%)</td>
                            <td className="py-5 text-indigo-300">Controlled Thermal</td>
                            <td className="py-5">
                                <span className="bg-indigo-500/20 text-indigo-400 text-xs font-bold uppercase py-1 px-2 border border-indigo-500/30 rounded-lg flex items-center gap-1 w-fit">
                                    <ShieldCheck size={14} /> Active DVFS
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="mt-8 flex items-center gap-4 p-4 bg-slate-800/20 border border-white/5 rounded-2xl text-xs text-slate-400 italic">
                <Info size={16} className="shrink-0 text-slate-500" />
                Performance loss is minimized by predicting workload demands and adjusting voltage only when necessary, avoiding unnecessary high-frequency states during idle or background tasks.
            </div>
        </div>
    );
}

export default PerformanceComparison;
