/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'cpu-safe': '#10b981',
                'cpu-warn': '#f59e0b',
                'cpu-hot': '#ef4444',
                'background': '#070a13',
                'surface': '#111827',
                'surface-lighter': '#1f2937',
                'border-default': '#374151',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'spin-slow': 'spin 5s linear infinite',
            }
        },
    },
    plugins: [],
}
