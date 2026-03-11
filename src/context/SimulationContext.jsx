import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

const SimulationContext = createContext();

export const useSimulationContext = () => {
    const context = useContext(SimulationContext);
    if (!context) throw new Error('useSimulationContext must be used within a SimulationProvider');
    return context;
};

const INITIAL_CORES_4 = [
    { id: 1, utilization: 0, frequency: 3.2, power: 12, temperature: 45, status: 'Active' },
    { id: 2, utilization: 0, frequency: 3.2, power: 12, temperature: 45, status: 'Active' },
    { id: 3, utilization: 0, frequency: 3.2, power: 12, temperature: 45, status: 'Active' },
    { id: 4, utilization: 0, frequency: 3.2, power: 12, temperature: 45, status: 'Active' },
];

const INITIAL_CORES_8 = [
    ...INITIAL_CORES_4,
    { id: 5, utilization: 0, frequency: 3.2, power: 12, temperature: 45, status: 'Active' },
    { id: 6, utilization: 0, frequency: 3.2, power: 12, temperature: 45, status: 'Active' },
    { id: 7, utilization: 0, frequency: 3.2, power: 12, temperature: 45, status: 'Active' },
    { id: 8, utilization: 0, frequency: 3.2, power: 12, temperature: 45, status: 'Active' },
];

export const SimulationProvider = ({ children }) => {
    const [coreCount, setCoreCount] = useState(4);
    const [cores, setCores] = useState(INITIAL_CORES_4);
    const [optimizationMode, setOptimizationMode] = useState('normal'); // 'normal' | 'ai'
    const [workloadMode, setWorkloadMode] = useState('low'); // 'low' | 'medium' | 'high' | 'burst'
    const [isRunning, setIsRunning] = useState(false);
    const [history, setHistory] = useState([]);
    const [logs, setLogs] = useState([]);
    const [metrics, setMetrics] = useState({
        avgUtilization: 0,
        totalPower: 0,
        maxTemp: 0,
        efficiencyScore: 85,
        energySavings: 0,
        perfLoss: 0,
    });
    const [aiPrediction, setAiPrediction] = useState({
        nextWorkload: 'Low',
        recommendedFreq: 2.1,
        recommendedVolt: 0.85,
        confidence: 94
    });

    const timerRef = useRef(null);
    const stepCount = useRef(0);

    const addLog = useCallback((message, type = 'info') => {
        setLogs(prev => [{
            id: Date.now(),
            time: new Date().toLocaleTimeString().split(' ')[0],
            message,
            type
        }, ...prev].slice(0, 50));
    }, []);

    const resetSimulation = () => {
        const initial = coreCount === 4 ? INITIAL_CORES_4 : INITIAL_CORES_8;
        setCores(initial.map(c => ({ ...c })));
        setHistory([]);
        setLogs([]);
        stepCount.current = 0;
        addLog('Simulation reset');
    };

    const toggleCoreCount = () => {
        const newCount = coreCount === 4 ? 8 : 4;
        setCoreCount(newCount);
        setCores(newCount === 4 ? INITIAL_CORES_4 : INITIAL_CORES_8);
        setHistory([]);
        addLog(`Switched to ${newCount}-core configuration`);
    };

    const runTick = useCallback(() => {
        stepCount.current += 1;

        // 1. Predict Next Workload (AI Module)
        const workloads = ['low', 'medium', 'high', 'burst'];
        const randomIdx = Math.floor(Math.random() * workloads.length);
        const predicted = workloads[randomIdx];

        setAiPrediction({
            nextWorkload: predicted.charAt(0).toUpperCase() + predicted.slice(1),
            recommendedFreq: predicted === 'high' ? 3.8 : predicted === 'medium' ? 2.8 : 1.2,
            recommendedVolt: predicted === 'high' ? 1.2 : predicted === 'medium' ? 1.0 : 0.75,
            confidence: 85 + Math.floor(Math.random() * 12)
        });

        // 2. Simulate Core Behavior
        setCores(prevCores => {
            let totalPower = 0;
            let maxTemp = 0;
            let totalUtil = 0;

            const updated = prevCores.map(core => {
                let utilBase = 0;
                switch (workloadMode) {
                    case 'low': utilBase = 5 + Math.random() * 15; break;
                    case 'medium': utilBase = 30 + Math.random() * 30; break;
                    case 'high': utilBase = 70 + Math.random() * 25; break;
                    case 'burst': utilBase = Math.random() > 0.7 ? 90 : 10; break;
                    default: utilBase = 20;
                }

                let newFreq = core.frequency;
                let newStatus = 'Active';
                let newTemp = core.temperature;

                if (optimizationMode === 'ai') {
                    // DVFS Logic
                    if (utilBase < 30) {
                        newFreq = 1.2 + Math.random() * 0.4;
                    } else if (utilBase < 70) {
                        newFreq = 2.4 + Math.random() * 0.6;
                    } else {
                        newFreq = 3.6 + Math.random() * 0.4;
                    }

                    // Power Gating Logic
                    if (utilBase < 5 && core.id > 2) { // Keep first 2 cores active
                        newStatus = 'Power-Gated';
                        utilBase = 0;
                        newFreq = 0;
                    }

                    // Thermal Throttling
                    if (newTemp > 80) {
                        newFreq *= 0.7;
                        addLog(`Thermal throttling applied to Core ${core.id}`, 'warning');
                    }
                } else {
                    // Normal Mode: High Performance
                    newFreq = 3.6 + Math.random() * 0.6;
                    if (utilBase < 10) utilBase = 20; // Active idle
                }

                // Physics Simulation (Simplified)
                // Power ~ Freq * Volt^2 (approximate for UI)
                let corePower = newStatus === 'Power-Gated' ? 0.5 : (utilBase / 100 * 15) + (newFreq * 4);

                // Temperature rises with utilization and power
                let tempDelta = (corePower / 5) + (utilBase / 20) - 2.5; // Cooling factor
                newTemp = Math.min(95, Math.max(35, newTemp + tempDelta));

                totalPower += corePower;
                maxTemp = Math.max(maxTemp, newTemp);
                totalUtil += utilBase;

                return {
                    ...core,
                    utilization: Math.round(utilBase),
                    frequency: parseFloat(newFreq.toFixed(2)),
                    power: parseFloat(corePower.toFixed(1)),
                    temperature: Math.round(newTemp),
                    status: newStatus
                };
            });

            // Update History
            const timestamp = new Date().toLocaleTimeString();
            setHistory(prev => [...prev, {
                time: timestamp,
                power: parseFloat(totalPower.toFixed(1)),
                temp: Math.round(maxTemp),
                util: Math.round(totalUtil / prevCores.length),
                freq: parseFloat((updated.reduce((acc, c) => acc + c.frequency, 0) / updated.length).toFixed(2))
            }].slice(-30));

            setMetrics({
                avgUtilization: Math.round(totalUtil / prevCores.length),
                totalPower: parseFloat(totalPower.toFixed(1)),
                maxTemp: Math.round(maxTemp),
                energySavings: optimizationMode === 'ai' ? 25 + Math.random() * 10 : 0,
                perfLoss: optimizationMode === 'ai' ? 2 + Math.random() * 3 : 0,
                efficiencyScore: optimizationMode === 'ai' ? 90 + Math.random() * 5 : 70 + Math.random() * 5
            });

            return updated;
        });
    }, [workloadMode, optimizationMode, coreCount, addLog]);

    useEffect(() => {
        if (isRunning) {
            timerRef.current = setInterval(runTick, 1500);
            addLog(`Simulation ${isRunning ? 'started' : 'stopped'} in ${optimizationMode} mode`);
        } else {
            clearInterval(timerRef.current);
        }
        return () => clearInterval(timerRef.current);
    }, [isRunning, runTick, optimizationMode, addLog]);

    return (
        <SimulationContext.Provider value={{
            coreCount, toggleCoreCount,
            cores, setCores,
            optimizationMode, setOptimizationMode,
            workloadMode, setWorkloadMode,
            isRunning, setIsRunning,
            history, logs, metrics,
            aiPrediction,
            resetSimulation,
            addLog
        }}>
            {children}
        </SimulationContext.Provider>
    );
};
