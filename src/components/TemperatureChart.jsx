import React from 'react';
import { useSimulationContext } from '../context/SimulationContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Thermometer } from 'lucide-react';

const TemperatureChart = () => {
    const { history } = useSimulationContext();

    return (
        <div className="glass-card p-6 h-[280px]">
            <div className="flex items-center gap-2 mb-4">
                <div className="bg-red-500/20 p-2 rounded-lg">
                    <Thermometer size={18} className="text-red-400" />
                </div>
                <h3 className="text-lg font-bold font-heading">Peak Thermal Trend (°C)</h3>
            </div>

            <div className="h-[180px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={history}>
                        <defs>
                            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff0a" />
                        <XAxis hide dataKey="time" />
                        <YAxis hide domain={[30, 100]} />
                        <Tooltip
                            contentStyle={{ background: '#111827', border: '1px solid #374151' }}
                            labelStyle={{ color: '#94a3b8' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="temp"
                            stroke="#ef4444"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorTemp)"
                            dot={false}
                            animationDuration={500}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default TemperatureChart;
