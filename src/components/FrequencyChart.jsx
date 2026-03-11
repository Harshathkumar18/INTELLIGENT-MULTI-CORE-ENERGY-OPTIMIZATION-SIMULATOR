import React from 'react';
import { useSimulationContext } from '../context/SimulationContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Cpu } from 'lucide-react';

const FrequencyChart = () => {
    const { history } = useSimulationContext();

    return (
        <div className="glass-card p-6 h-[280px]">
            <div className="flex items-center gap-2 mb-4">
                <div className="bg-blue-500/20 p-2 rounded-lg">
                    <Cpu size={18} className="text-blue-400" />
                </div>
                <h3 className="text-lg font-bold font-heading">Core Frequency (Average GHz)</h3>
            </div>

            <div className="h-[180px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={history}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff0a" />
                        <XAxis hide dataKey="time" />
                        <YAxis hide domain={[0, 5]} />
                        <Tooltip
                            contentStyle={{ background: '#111827', border: '1px solid #374151' }}
                            labelStyle={{ color: '#94a3b8' }}
                        />
                        <Line
                            type="stepAfter"
                            dataKey="freq"
                            stroke="#3b82f6"
                            strokeWidth={3}
                            dot={false}
                            animationDuration={500}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default FrequencyChart;
