/**
 * Enhanced TodoItem Component
 * 
 * Represents a single todo item with advanced features:
 * - Checkbox to mark as complete/incomplete
 * - Inline editing capability
 * - Delete button
 * - Due date and time display
 * - Priority indicator
 * - Reminder notification system
 * - Visual feedback for completed state
 * - Overdue task highlighting
 * - Smooth animations
 * 
 * Props:
 * @param {object} todo - Todo object with text, completed, dueDate, dueTime, priority
 * @param {function} onToggle - Callback to toggle completion
 * @param {function} onDelete - Callback to delete todo
 * @param {function} onEdit - Callback to edit todo
 */

import { useState, useEffect } from 'react';
import './TodoItem.css';

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(todo.text);
    const [isOverdue, setIsOverdue] = useState(false);
    const [timeUntilDue, setTimeUntilDue] = useState('');

    /**
     * Check if task is overdue and calculate time until due
     * Runs on mount and every minute
     */
    useEffect(() => {
        const checkDueStatus = () => {
            if (!todo.dueDate || todo.completed) {
                setIsOverdue(false);
                setTimeUntilDue('');
                return;
            }

            const now = new Date();
            const dueDateTime = new Date(todo.dueDate);

            // If time is set, add it to the date
            if (todo.dueTime) {
                const [hours, minutes] = todo.dueTime.split(':');
                dueDateTime.setHours(parseInt(hours), parseInt(minutes));
            } else {
                // If no time set, use end of day
                dueDateTime.setHours(23, 59, 59);
            }

            // Check if overdue
            if (now > dueDateTime) {
                setIsOverdue(true);
                setTimeUntilDue('Overdue');
            } else {
                setIsOverdue(false);

                // Calculate time remaining
                const diff = dueDateTime - now;
                const hours = Math.floor(diff / (1000 * 60 * 60));
                const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                const days = Math.floor(hours / 24);

                if (days > 0) {
                    setTimeUntilDue(`${days}d ${hours % 24}h`);
                } else if (hours > 0) {
                    setTimeUntilDue(`${hours}h ${minutes}m`);
                } else {
                    setTimeUntilDue(`${minutes}m`);
                }

                // Show notification if due within 5 minutes
                if (hours === 0 && minutes <= 5 && minutes > 0) {
                    showDueNotification();
                }
            }
        };

        checkDueStatus();
        const interval = setInterval(checkDueStatus, 60000); // Check every minute

        return () => clearInterval(interval);
    }, [todo.dueDate, todo.dueTime, todo.completed]);

    /**
     * Show browser notification when task is due soon
     */
    const showDueNotification = () => {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Task Due Soon!', {
                body: `"${todo.text}" is due in less than 5 minutes!`,
                icon: '/vite.svg',
                tag: `todo-${todo.id}` // Prevent duplicate notifications
            });
        }
    };

    /**
     * Request notification permission on component mount
     */
    useEffect(() => {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }, []);

    /**
     * Handle saving the edited todo
     */
    const handleSave = () => {
        const trimmedValue = editValue.trim();
        if (trimmedValue === '') {
            setEditValue(todo.text);
            setIsEditing(false);
            return;
        }

        onEdit(todo.id, trimmedValue);
        setIsEditing(false);
    };

    /**
     * Handle canceling the edit
     */
    const handleCancel = () => {
        setEditValue(todo.text);
        setIsEditing(false);
    };

    /**
     * Handle keyboard events in edit mode
     */
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSave();
        } else if (e.key === 'Escape') {
            handleCancel();
        }
    };

    /**
     * Format date for display
     * @param {string} dateString - Date in YYYY-MM-DD format
     * @returns {string} Formatted date
     */
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        // Check if today or tomorrow
        if (date.toDateString() === today.toDateString()) {
            return 'Today';
        } else if (date.toDateString() === tomorrow.toDateString()) {
            return 'Tomorrow';
        } else {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }
    };

    /**
     * Get priority color class
     * @returns {string} CSS class name
     */
    const getPriorityClass = () => {
        switch (todo.priority) {
            case 'high': return 'priority-high';
            case 'low': return 'priority-low';
            default: return 'priority-medium';
        }
    };

    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''} ${getPriorityClass()}`}>
            {/* Priority Indicator */}
            <div className="priority-indicator" title={`${todo.priority} priority`}></div>

            {/* Checkbox */}
            <div className="todo-checkbox-wrapper">
                <input
                    type="checkbox"
                    className="todo-checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo.id)}
                    id={`todo-${todo.id}`}
                />
                <label htmlFor={`todo-${todo.id}`} className="checkbox-label">
                    <span className="checkbox-custom">
                        <svg className="checkbox-icon" viewBox="0 0 24 24">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                        </svg>
                    </span>
                </label>
            </div>

            {/* Todo Content */}
            <div className="todo-content">
                {isEditing ? (
                    <input
                        type="text"
                        className="todo-edit-input"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onBlur={handleSave}
                        autoFocus
                    />
                ) : (
                    <>
                        <span
                            className="todo-text"
                            onDoubleClick={() => !todo.completed && setIsEditing(true)}
                            title="Double-click to edit"
                        >
                            {todo.text}
                        </span>

                        {/* Due Date and Time Info */}
                        {(todo.dueDate || todo.dueTime) && (
                            <div className="todo-meta">
                                {todo.dueDate && (
                                    <span className="meta-item due-date">
                                        <svg viewBox="0 0 24 24" className="meta-icon">
                                            <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
                                        </svg>
                                        {formatDate(todo.dueDate)}
                                    </span>
                                )}
                                {todo.dueTime && (
                                    <span className="meta-item due-time">
                                        <svg viewBox="0 0 24 24" className="meta-icon">
                                            <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                                        </svg>
                                        {todo.dueTime}
                                    </span>
                                )}
                                {timeUntilDue && !todo.completed && (
                                    <span className={`meta-item time-remaining ${isOverdue ? 'overdue-text' : ''}`}>
                                        <svg viewBox="0 0 24 24" className="meta-icon">
                                            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z" />
                                        </svg>
                                        {timeUntilDue}
                                    </span>
                                )}
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Action Buttons */}
            <div className="todo-actions">
                {!isEditing && !todo.completed && (
                    <button
                        className="action-button edit-button"
                        onClick={() => setIsEditing(true)}
                        title="Edit task"
                    >
                        <svg viewBox="0 0 24 24" className="action-icon">
                            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                        </svg>
                    </button>
                )}
                <button
                    className="action-button delete-button"
                    onClick={() => onDelete(todo.id)}
                    title="Delete task"
                >
                    <svg viewBox="0 0 24 24" className="action-icon">
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                    </svg>
                </button>
            </div>
        </div>
    );
}

export default TodoItem;
