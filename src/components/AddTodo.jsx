/**
 * Enhanced AddTodo Component
 *
 * Provides an input field for adding new todos with advanced features:
 * - Task text input with validation
 * - Due date picker (calendar integration)
 * - Due time picker (for reminders)
 * - Priority selection
 * - Keyboard support (Enter to submit)
 *
 * Props:
 * @param {function} onAdd - Callback function to add a new todo
 */

import { useState } from 'react';
import './AddTodo.css';

function AddTodo({ onAdd }) {
    const [inputValue, setInputValue] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [dueTime, setDueTime] = useState('');
    const [priority, setPriority] = useState('medium');
    const [showAdvanced, setShowAdvanced] = useState(false);

    /**
     * Handle form submission
     * Creates a new todo with all the provided details
     * @param {Event} e - Form submit event
     */
    const handleSubmit = (e) => {
        e.preventDefault();

        // Trim whitespace and validate
        const trimmedValue = inputValue.trim();
        if (trimmedValue === '') return; // Don't add empty todos

        // Create todo object with all fields
        const newTodo = {
            text: trimmedValue,
            dueDate: dueDate || null,
            dueTime: dueTime || null,
            priority: priority,
        };

        // Add the todo and reset form
        onAdd(newTodo);
        setInputValue('');
        setDueDate('');
        setDueTime('');
        setPriority('medium');
        setShowAdvanced(false);
    };

    /**
     * Get minimum date for date picker (today)
     * @returns {string} Date in YYYY-MM-DD format
     */
    const getMinDate = () => {
        const today = new Date();
        return today.toISOString().split('T')[0];
    };

    return (
        <form className="add-todo-form enhanced" onSubmit={handleSubmit}>
            <div className="input-wrapper">
                {/* Main Task Input */}
                <input
                    type="text"
                    className="todo-input"
                    placeholder="What needs to be done?"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    autoFocus
                />

                {/* Toggle Advanced Options Button */}
                <button
                    type="button"
                    className="toggle-advanced-btn"
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    title="Advanced options"
                >
                    <svg viewBox="0 0 24 24" className="toggle-icon">
                        <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                    </svg>
                </button>

                {/* Add Button */}
                <button
                    type="submit"
                    className="add-button"
                    disabled={inputValue.trim() === ''}
                >
                    <span className="button-icon">+</span>
                    <span className="button-text">Add Task</span>
                </button>
            </div>

            {/* Advanced Options Panel */}
            {showAdvanced && (
                <div className="advanced-options">
                    {/* Due Date Picker */}
                    <div className="form-group">
                        <label htmlFor="due-date" className="form-label">
                            <svg viewBox="0 0 24 24" className="label-icon">
                                <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
                            </svg>
                            Due Date
                        </label>
                        <input
                            type="date"
                            id="due-date"
                            className="form-input"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            min={getMinDate()}
                        />
                    </div>

                    {/* Due Time Picker */}
                    <div className="form-group">
                        <label htmlFor="due-time" className="form-label">
                            <svg viewBox="0 0 24 24" className="label-icon">
                                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                            </svg>
                            Due Time
                        </label>
                        <input
                            type="time"
                            id="due-time"
                            className="form-input"
                            value={dueTime}
                            onChange={(e) => setDueTime(e.target.value)}
                        />
                    </div>

                    {/* Priority Selector */}
                    <div className="form-group">
                        <label htmlFor="priority" className="form-label">
                            <svg viewBox="0 0 24 24" className="label-icon">
                                <path d="M12 2l-5.5 9h11z" />
                                <circle cx="12" cy="17" r="1.5" />
                            </svg>
                            Priority
                        </label>
                        <select
                            id="priority"
                            className="form-select"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>
                </div>
            )}
        </form>
    );
}

export default AddTodo;
