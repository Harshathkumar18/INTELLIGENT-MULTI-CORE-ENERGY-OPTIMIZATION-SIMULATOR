import { useState, useEffect } from 'react';

export const useWorkloadGenerator = (mode, isRunning) => {
    const [currentLoad, setCurrentLoad] = useState(mode);

    useEffect(() => {
        if (!isRunning) return;

        const interval = setInterval(() => {
            // Randomly vary the internal load within the selected profile
            // This is handled by the main simulation context currently
        }, 2000);

        return () => clearInterval(interval);
    }, [mode, isRunning]);

    return currentLoad;
};
