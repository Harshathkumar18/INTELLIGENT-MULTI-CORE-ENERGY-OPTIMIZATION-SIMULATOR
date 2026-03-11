import React from 'react';
import CPUOverview from '../components/CPUOverview';
import PowerChart from '../components/PowerChart';
import FrequencyChart from '../components/FrequencyChart';
import TemperatureChart from '../components/TemperatureChart';
import AIInsightsPanel from '../components/AIInsightsPanel';
import WorkloadController from '../components/WorkloadController';
import PerformanceComparison from '../components/PerformanceComparison';
import DecisionLogs from '../components/DecisionLogs';
import { motion } from 'framer-motion';
import { LayoutDashboard, TrendingUp, History, Info } from 'lucide-react';

const Dashboard = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-8 pb-20"
        >
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-4">
                <div>
                    <h1 className="text-4xl font-extrabold font-heading text-white tracking-tight flex items-center gap-4">
                        <div className="bg-indigo-600 p-2.5 rounded-2xl shadow-xl shadow-indigo-500/20">
                            <TrendingUp size={28} className="text-white" />
                        </div>
                        Intelligent Energy Optimization Simulator
                    </h1>
                    <p className="text-slate-400 mt-2 text-lg">AI-powered multi-core power management dashboard</p>
                </div>
                <div className="flex gap-4">
                    <div className="px-5 py-3 bg-surface/80 backdrop-blur border border-white/5 rounded-2xl flex flex-col">
                        <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">System Health</span>
                        <span className="text-emerald-400 font-bold text-lg flex items-center gap-2">
                            <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                            OPTIMIZED
                        </span>
                    </div>
                </div>
            </header>

            <section>
                <WorkloadController />
            </section>

            <section>
                <CPUOverview />
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <main className="lg:col-span-8 flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <PowerChart />
                        <FrequencyChart />
                    </div>
                    <div>
                        <TemperatureChart />
                    </div>
                    <div>
                        <PerformanceComparison />
                    </div>
                </main>

                <aside className="lg:col-span-4 flex flex-col gap-6">
                    <AIInsightsPanel />
                    <DecisionLogs />
                </aside>
            </div>

            <footer className="mt-10 pt-8 border-t border-white/5 text-center text-slate-500 text-sm">
                Built for Intelligent Multi-Core Energy Optimization Research & Simulation. &copy; 2024 EnergyOptimizer AI.
            </footer>
        </motion.div>
    );
};

export default Dashboard;
