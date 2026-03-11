import React from 'react';
import { useSimulationContext } from '../context/SimulationContext';
import CoreCard from './CoreCard';
import { motion, AnimatePresence } from 'framer-motion';

const CPUOverview = () => {
    const { cores, coreCount } = useSimulationContext();

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold font-heading text-white">Multi-Core Topology</h2>
                    <p className="text-slate-400 text-sm">Real-time telemetry per compute unit</p>
                </div>
                <div className="bg-surface/50 border border-white/5 px-4 py-2 rounded-xl backdrop-blur">
                    <span className="text-indigo-400 font-bold mx-2">{coreCount} CORES</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <AnimatePresence mode="popLayout">
                    {cores.map((core) => (
                        <CoreCard key={core.id} core={core} />
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default CPUOverview;
