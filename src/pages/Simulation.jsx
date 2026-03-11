import React from 'react';
import CPUOverview from '../components/CPUOverview';
import WorkloadController from '../components/WorkloadController';
import DecisionLogs from '../components/DecisionLogs';

const Simulation = () => {
    return (
        <div className="flex flex-col gap-10">
            <div>
                <h1 className="text-4xl font-extrabold font-heading text-white">Advanced Simulation</h1>
                <p className="text-slate-400 mt-2">Dedicated view for real-time core telemetry and AI decision tracking.</p>
            </div>

            <section className="glass-card p-10 flex flex-col gap-10">
                <WorkloadController />
                <CPUOverview />
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <DecisionLogs />
                <div className="glass-card p-10 flex flex-col gap-6 justify-center text-center">
                    <div className="text-indigo-400 font-bold uppercase text-sm tracking-widest">Model Training Progress</div>
                    <div className="text-6xl font-black text-white/10 uppercase tracking-tighter select-none">LSTM Online</div>
                    <p className="text-slate-500 text-sm max-w-md mx-auto">
                        The AI engine is continuously learning from the workload patterns simulated above to refine the power-gating and DVFS decisions.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Simulation;
