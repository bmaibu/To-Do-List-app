/**
 * Calendar Component
 * 
 * Displays a monthly calendar view with tasks shown on their respective dates.
 * Features:
 * - Month navigation (previous/next)
 * - Current day highlighting
 * - Tasks displayed on their due dates
 * - Click on date to filter tasks
 * - Visual indicators for task counts
 * - Color coding for overdue/today/upcoming tasks
 * 
 * Props:
 * @param {Array} todos - Array of all todo items
 * @param {function} onDateSelect - Callback when a date is selected
 * @param {string} selectedDate - Currently selected date (YYYY-MM-DD)
 */

import { useState, useMemo } from 'react';
import './Calendar.css';

function Calendar({ todos, onDateSelect, selectedDate }) {
    const [currentDate, setCurrentDate] = useState(new Date());

    /**
     * Get the first day of the month
     * @returns {Date}
     */
    const getFirstDayOfMonth = () => {
        return new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    };

    /**
     * Get the last day of the month
     * @returns {Date}
     */
    const getLastDayOfMonth = () => {
        return new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    };

    /**
     * Get number of days in the month
     * @returns {number}
     */
    const getDaysInMonth = () => {
        return getLastDayOfMonth().getDate();
    };

    /**
     * Get the day of week for the first day (0 = Sunday)
     * @returns {number}
     */
    const getFirstDayOfWeek = () => {
        return getFirstDayOfMonth().getDay();
    };

    /**
     * Navigate to previous month
     */
    const previousMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    /**
     * Navigate to next month
     */
    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    /**
     * Navigate to today
     */
    const goToToday = () => {
        setCurrentDate(new Date());
    };

    /**
     * Get tasks for a specific date
     * @param {number} day - Day of the month
     * @returns {Array} Tasks for that date
     */
    const getTasksForDate = (day) => {
        const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return todos.filter(todo => todo.dueDate === dateStr);
    };

    /**
     * Check if a date is today
     * @param {number} day - Day of the month
     * @returns {boolean}
     */
    const isToday = (day) => {
        const today = new Date();
        return day === today.getDate() &&
            currentDate.getMonth() === today.getMonth() &&
            currentDate.getFullYear() === today.getFullYear();
    };

    /**
     * Check if a date is selected
     * @param {number} day - Day of the month
     * @returns {boolean}
     */
    const isSelected = (day) => {
        if (!selectedDate) return false;
        const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return dateStr === selectedDate;
    };

    /**
     * Check if a date is in the past
     * @param {number} day - Day of the month
     * @returns {boolean}
     */
    const isPast = (day) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const checkDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        return checkDate < today;
    };

    /**
     * Handle date click
     * @param {number} day - Day of the month
     */
    const handleDateClick = (day) => {
        const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        onDateSelect(dateStr);
    };

    /**
     * Generate calendar days array
     * @returns {Array} Array of day objects
     */
    const calendarDays = useMemo(() => {
        const days = [];
        const daysInMonth = getDaysInMonth();
        const firstDayOfWeek = getFirstDayOfWeek();

        // Add empty cells for days before the first day of the month
        for (let i = 0; i < firstDayOfWeek; i++) {
            days.push({ day: null, isEmpty: true });
        }

        // Add all days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            days.push({
                day,
                isEmpty: false,
                isToday: isToday(day),
                isSelected: isSelected(day),
                isPast: isPast(day),
                tasks: getTasksForDate(day)
            });
        }

        return days;
    }, [currentDate, todos, selectedDate]);

    // Month and year display
    const monthYear = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    // Days of week
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <div className="calendar-container">
            {/* Calendar Header */}
            <div className="calendar-header">
                <h3 className="calendar-title">
                    <svg viewBox="0 0 24 24" className="calendar-title-icon">
                        <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
                    </svg>
                    Calendar View
                </h3>
            </div>

            {/* Month Navigation */}
            <div className="calendar-nav">
                <div className="nav-controls">
                    <button className="nav-btn" onClick={previousMonth} title="Previous month">
                        <svg viewBox="0 0 24 24">
                            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                        </svg>
                    </button>
                    <span className="month-text">{monthYear}</span>
                    <button className="nav-btn" onClick={nextMonth} title="Next month">
                        <svg viewBox="0 0 24 24">
                            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                        </svg>
                    </button>
                </div>

                <button className="today-btn" onClick={goToToday}>Today</button>
            </div>

            {/* Calendar Grid */}
            <div className="calendar-grid">
                {/* Days of week header */}
                {daysOfWeek.map(day => (
                    <div key={day} className="calendar-day-header">
                        {day}
                    </div>
                ))}

                {/* Calendar days */}
                {calendarDays.map((dayObj, index) => (
                    <div
                        key={index}
                        className={`calendar-day ${dayObj.isEmpty ? 'empty' : ''} ${dayObj.isToday ? 'today' : ''} ${dayObj.isSelected ? 'selected' : ''} ${dayObj.isPast ? 'past' : ''}`}
                        onClick={() => !dayObj.isEmpty && handleDateClick(dayObj.day)}
                    >
                        {!dayObj.isEmpty && (
                            <>
                                <span className="day-number">{dayObj.day}</span>

                                {/* Task indicators */}
                                {dayObj.tasks.length > 0 && (
                                    <div className="task-indicators">
                                        <span className="task-count">{dayObj.tasks.length}</span>
                                        <div className="task-dots">
                                            {dayObj.tasks.slice(0, 3).map((task, i) => (
                                                <span
                                                    key={i}
                                                    className={`task-dot ${task.completed ? 'completed' : ''} priority-${task.priority}`}
                                                    title={task.text}
                                                ></span>
                                            ))}
                                            {dayObj.tasks.length > 3 && (
                                                <span className="task-dot more">+{dayObj.tasks.length - 3}</span>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                ))}
            </div>

            {/* Legend */}
            <div className="calendar-legend">
                <div className="legend-item">
                    <span className="legend-dot today-dot"></span>
                    <span className="legend-label">Today</span>
                </div>
                <div className="legend-item">
                    <span className="legend-dot selected-dot"></span>
                    <span className="legend-label">Selected</span>
                </div>
                <div className="legend-item">
                    <span className="legend-dot priority-high"></span>
                    <span className="legend-label">High Priority</span>
                </div>
                <div className="legend-item">
                    <span className="legend-dot priority-medium"></span>
                    <span className="legend-label">Medium</span>
                </div>
                <div className="legend-item">
                    <span className="legend-dot priority-low"></span>
                    <span className="legend-label">Low</span>
                </div>
            </div>
        </div>
    );
}

export default Calendar;
