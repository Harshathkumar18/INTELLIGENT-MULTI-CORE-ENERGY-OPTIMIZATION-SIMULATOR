import React from 'react';
import { useSimulationContext } from '../context/SimulationContext';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';

const Analytics = () => {
    const { metrics } = useSimulationContext();

    const historicalEfficiency = [
        { name: 'Mon', efficiency: 82 },
        { name: 'Tue', efficiency: 85 },
        { name: 'Wed', efficiency: 89 },
        { name: 'Thu', efficiency: 91 },
        { name: 'Fri', efficiency: 94 },
        { name: 'Sat', efficiency: 92 },
        { name: 'Sun', efficiency: 95 },
    ];

    return (
        <div className="flex flex-col gap-10">
            <div>
                <h1 className="text-4xl font-extrabold font-heading text-white">System Analytics</h1>
                <p className="text-slate-400 mt-2">Deep-dive into processor performance and AI efficiency scores over time.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 border-indigo-500/10">
                    <span className="stat-label uppercase font-bold text-xs">Total Power Saved (Estimated)</span>
                    <div className="text-3xl font-black text-indigo-400 mt-2">4,285.5 kWh</div>
                </div>
                <div className="glass-card p-6 border-emerald-500/10">
                    <span className="stat-label uppercase font-bold text-xs">AI Prediction Accuracy</span>
                    <div className="text-3xl font-black text-emerald-500 mt-2">98.2%</div>
                </div>
                <div className="glass-card p-6 border-amber-500/10">
                    <span className="stat-label uppercase font-bold text-xs">Thermal Incidents Prevented</span>
                    <div className="text-3xl font-black text-amber-500 mt-2">1,024</div>
                </div>
            </div>

            <div className="glass-card p-8 h-[500px]">
                <h3 className="text-xl font-bold font-heading mb-8">AI Core Efficiency Score (Weekly Average)</h3>
                <ResponsiveContainer width="100%" height="80%">
                    <BarChart data={historicalEfficiency}>
                        <XAxis dataKey="name" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155' }} />
                        <Bar dataKey="efficiency" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default Analytics;
