/**
 * Stats Component
 * 
 * Visualizes task statistics including:
 * - Summary cards (Total, Completed, Pending)
 * - Completion rate donut chart
 * - Priority breakdown progress bars
 * - Task distribution by day (bar chart)
 */

import { useMemo } from 'react';
import './Stats.css';

function Stats({ todos }) {
    // Calculate statistics
    const stats = useMemo(() => {
        const total = todos.length;
        const completed = todos.filter(t => t.completed).length;
        const pending = total - completed;
        const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

        // Priority breakdown
        const high = todos.filter(t => t.priority === 'high' && !t.completed).length;
        const medium = todos.filter(t => t.priority === 'medium' && !t.completed).length;
        const low = todos.filter(t => t.priority === 'low' && !t.completed).length;
        const totalPending = high + medium + low; // tasks with priority status (might differ from pending if data legacy)

        return { total, completed, pending, completionRate, high, medium, low };
    }, [todos]);

    // SVG Donut Chart Calculations
    const radius = 40;
    const circumference = 2 * Math.PI * radius;

    // Calculate stroke lengths
    const completedLength = stats.total > 0 ? (stats.completed / stats.total) * circumference : 0;
    const pendingLength = stats.total > 0 ? (stats.pending / stats.total) * circumference : 0;

    return (
        <div className="stats-container">
            <h2 className="stats-page-title">Dashboard & Statistics</h2>

            {/* Summary Grid */}
            <div className="stats-summary-grid">
                <div className="stat-summary-card total">
                    <div className="stat-card-icon">
                        <svg viewBox="0 0 24 24"><path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" /></svg>
                    </div>
                    <div className="stat-card-content">
                        <h3>{stats.total}</h3>
                        <p>Total Tasks</p>
                    </div>
                </div>

                <div className="stat-summary-card completed">
                    <div className="stat-card-icon">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg>
                    </div>
                    <div className="stat-card-content">
                        <h3>{stats.completed}</h3>
                        <p>Completed</p>
                    </div>
                </div>

                <div className="stat-summary-card pending">
                    <div className="stat-card-icon">
                        <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" /></svg>
                    </div>
                    <div className="stat-card-content">
                        <h3>{stats.pending}</h3>
                        <p>Pending</p>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="stats-charts-grid">

                {/* Task Distribution Chart (Completed vs Pending) */}
                <div className="chart-card">
                    <h3 className="chart-title">Status Overview</h3>
                    <div className="donut-chart-container">
                        <svg width="100%" height="100%" viewBox="0 0 100 100" className="donut-chart">
                            {/* Background Track */}
                            <circle
                                className="donut-bg"
                                cx="50" cy="50" r={radius}
                                strokeWidth="12"
                            />

                            {/* Pending Segment (Orange) */}
                            <circle
                                className="donut-segment pending"
                                cx="50" cy="50" r={radius}
                                strokeWidth="12"
                                strokeDasharray={`${pendingLength} ${circumference}`}
                                strokeDashoffset={-completedLength} /* Starts after completed */
                                transform="rotate(-90 50 50)"
                            />

                            {/* Completed Segment (Green) */}
                            <circle
                                className="donut-segment completed"
                                cx="50" cy="50" r={radius}
                                strokeWidth="12"
                                strokeDasharray={`${completedLength} ${circumference}`}
                                strokeDashoffset="0"
                                transform="rotate(-90 50 50)"
                            />

                            {/* Center Text */}
                            <text x="50" y="45" dy="0.3em" textAnchor="middle" className="donut-text">
                                {stats.total}
                            </text>
                            <text x="50" y="70" textAnchor="middle" className="donut-label">
                                Tasks
                            </text>
                        </svg>
                    </div>

                    {/* Legend */}
                    <div className="chart-legend">
                        <div className="legend-item">
                            <div className="legend-info">
                                <span className="legend-dot completed"></span>
                                <span className="legend-label">Completed</span>
                            </div>
                            <span className="legend-value">{stats.completed}</span>
                        </div>
                        <div className="legend-item">
                            <div className="legend-info">
                                <span className="legend-dot pending"></span>
                                <span className="legend-label">Pending</span>
                            </div>
                            <span className="legend-value">{stats.pending}</span>
                        </div>
                    </div>
                </div>

                {/* Priority Breakdown */}
                <div className="chart-card">
                    <h3 className="chart-title">Pending by Priority</h3>
                    <div className="priority-bars">
                        <div className="priority-bar-group">
                            <div className="priority-label">
                                <span>High</span>
                                <span>{stats.high}</span>
                            </div>
                            <div className="progress-bg">
                                <div
                                    className="progress-fill high"
                                    style={{ width: `${stats.pending ? (stats.high / stats.pending) * 100 : 0}%` }}
                                />
                            </div>
                        </div>

                        <div className="priority-bar-group">
                            <div className="priority-label">
                                <span>Medium</span>
                                <span>{stats.medium}</span>
                            </div>
                            <div className="progress-bg">
                                <div
                                    className="progress-fill medium"
                                    style={{ width: `${stats.pending ? (stats.medium / stats.pending) * 100 : 0}%` }}
                                />
                            </div>
                        </div>

                        <div className="priority-bar-group">
                            <div className="priority-label">
                                <span>Low</span>
                                <span>{stats.low}</span>
                            </div>
                            <div className="progress-bg">
                                <div
                                    className="progress-fill low"
                                    style={{ width: `${stats.pending ? (stats.low / stats.pending) * 100 : 0}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Stats;
