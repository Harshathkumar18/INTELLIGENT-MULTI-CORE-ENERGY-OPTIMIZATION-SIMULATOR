import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Simulation from './pages/Simulation';
import Analytics from './pages/Analytics';
import { SimulationProvider } from './context/SimulationContext';
import { LayoutDashboard, Database, TrendingUp, Info, Play } from 'lucide-react';

const Sidebar = () => (
    <nav className="fixed left-0 top-0 bottom-0 w-24 bg-surface border-r border-white/5 flex flex-col items-center py-10 z-50">
        <div className="mb-12 bg-indigo-600 p-2.5 rounded-xl text-white shadow-lg shadow-indigo-500/20">
            <TrendingUp size={28} />
        </div>
        <div className="flex flex-col gap-8">
            <Link title="Dashboard" to="/" className="p-3 bg-indigo-600/20 text-indigo-400 rounded-xl hover:text-indigo-300 transition-all border border-indigo-500/20">
                <LayoutDashboard size={24} />
            </Link>
            <Link title="Simulation" to="/simulation" className="p-3 text-slate-400 hover:bg-slate-800 rounded-xl transition-all">
                <Play size={24} />
            </Link>
            <Link title="Analytics" to="/analytics" className="p-3 text-slate-400 hover:bg-slate-800 rounded-xl transition-all">
                <Database size={24} />
            </Link>
            <Link title="Info" to="/info" className="p-3 text-slate-400 hover:bg-slate-800 rounded-xl transition-all">
                <Info size={24} />
            </Link>
        </div>
    </nav>
);

const App = () => {
    return (
        <SimulationProvider>
            <Router>
                <div className="min-h-screen bg-background text-slate-100 flex overflow-hidden">
                    <Sidebar />
                    <main className="flex-grow pl-32 pr-10 py-10 overflow-y-auto h-screen custom-scrollbar">
                        <div className="max-w-[1440px] mx-auto">
                            <Routes>
                                <Route path="/" element={<Dashboard />} />
                                <Route path="/simulation" element={<Simulation />} />
                                <Route path="/analytics" element={<Analytics />} />
                                <Route path="/info" element={<div className="p-10 text-center"><h1 className="text-3xl font-bold font-heading">Product Information</h1><p className="mt-4 text-slate-400">Documentation for AI algorithms and energy saving methodologies.</p></div>} />
                            </Routes>
                        </div>
                    </main>
                </div>
            </Router>
        </SimulationProvider>
    );
};

export default App;
