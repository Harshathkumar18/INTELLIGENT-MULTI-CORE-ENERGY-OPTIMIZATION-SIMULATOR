# Intelligent Multi-Core Energy Optimization Simulator

This is a production-level React.js application designed to simulate, analyze, and visualize AI-driven power optimization in modern processors.

## Features
- **Real-time CPU Simulation**: 4 or 8-core behavior modeling.
- **AI Decision Engine**: Simulates DVFS, Power Gating, and Thermal Throttling.
- **LTSM-based Workload Prediction**: Predicts future load states and optimizes frequency beforehand.
- **Rich Visualizations**: Interactive charts for Power (W), Frequency (GHz), and Temperature (°C).
- **Mode Comparison**: Standard vs. AI-Optimized performance metrics.
- **Dark Mode UI**: Premium aesthetic with Framer Motion animations.

## Tech Stack
- **React.js** (Vite)
- **Tailwind CSS** (Styling)
- **Recharts** (Visualizations)
- **Framer Motion** (Animations)
- **Lucide React** (Icons)
- **React Router** (Navigation)

## Installation

1. **Prerequisites**: Ensure you have [Node.js](https://nodejs.org/) installed.
2. **Navigate to the project**:
   ```bash
   cd intelligent-energy-optimizer
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Run the development server**:
   ```bash
   npm run dev
   ```
5. **Open the browser**:
   Navigate to the URL shown in your terminal (usually `http://localhost:5173`).

## Project Structure
- `src/context/SimulationContext.jsx`: Core simulation logic and state management.
- `src/components/`: Reusable UI components for cards, charts, and controllers.
- `src/pages/`: Main application views (Dashboard, Simulation, Analytics).
- `src/hooks/`: Custom hooks for simulation logic and workload generation.
