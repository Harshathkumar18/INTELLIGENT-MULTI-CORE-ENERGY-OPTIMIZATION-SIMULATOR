import React from 'react';
import { useSimulationContext } from '../context/SimulationContext';
import { Brain, Target, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const AIInsightsPanel = () => {
    const { aiPrediction, optimizationMode } = useSimulationContext();

    return (
        <div className="glass-card p-6 border-indigo-500/20 bg-indigo-500/5">
            <div className="flex items-center gap-2 mb-6">
                <div className="bg-indigo-500/20 p-2 rounded-lg">
                    <Brain size={20} className="text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold font-heading">AI Optimization Engine</h3>
            </div>

            <div className="space-y-6">
                <div>
                    <span className="stat-label flex items-center gap-2">
                        <Target size={14} /> Predicted Workload
                    </span>
                    <div className="text-2xl font-bold text-white mt-1">
                        {aiPrediction.nextWorkload}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <span className="stat-label">Rec. Frequency</span>
                        <div className="text-lg font-bold text-blue-400">{aiPrediction.recommendedFreq} GHz</div>
                    </div>
                    <div>
                        <span className="stat-label">Rec. Voltage</span>
                        <div className="text-lg font-bold text-yellow-400">{aiPrediction.recommendedVolt}V</div>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-center mb-2">
                        <span className="stat-label">Model Confidence</span>
                        <span className="text-sm font-bold text-indigo-400">{aiPrediction.confidence}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${aiPrediction.confidence}%` }}
                            className="h-full bg-indigo-500"
                        />
                    </div>
                </div>

                <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-start gap-3">
                    <ShieldCheck size={20} className="text-indigo-400 mt-0.5 shrink-0" />
                    <p className="text-xs text-slate-300 leading-relaxed">
                        AI model (LSTM-based) successfully predicted the workload spike. DVFS and Power Gating are {optimizationMode === 'ai' ? 'optimizing' : 'monitoring'} current core states.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AIInsightsPanel;
