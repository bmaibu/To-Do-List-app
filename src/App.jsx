/**
 * Main App Component (Enhanced with Calendar & Fixed Notifications)
 * 
 * This is the root component of the To-Do List application.
 * It manages the global state including:
 * - List of todos with due dates, times, and priorities
 * - Dark mode theme
 * - Active filter (All, Pending, Completed)
 * - Calendar view toggle
 * - Notification system
 * 
 * Features:
 * - Fixed navbar with navigation
 * - Sidebar with category filtering
 * - Calendar view to see tasks by date
 * - Add, edit, delete, and toggle todos
 * - Filter todos by status and date
 * - Dark mode toggle
 * - LocalStorage persistence
 * - Calendar integration for due dates
 * - Fixed timer/reminder notifications with audio alerts
 * - Priority management
 */

import { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import TodoList from './components/TodoList';
import AddTodo from './components/AddTodo';
import Calendar from './components/Calendar';
import Stats from './components/Stats';
import NotificationManager from './components/NotificationManager';

function App() {
  // State for todos - initialized from localStorage or empty array
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  // State for dark mode - initialized from localStorage or default to false
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('darkMode');
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  // State for active filter (all, completed, pending, stats)
  const [filter, setFilter] = useState('all');

  // State for calendar view toggle
  const [showCalendar, setShowCalendar] = useState(false);

  // State for selected date from calendar
  const [selectedDate, setSelectedDate] = useState(null);

  // State for mobile sidebar toggle
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Persist todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Persist dark mode preference to localStorage
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    // Apply dark mode class to document root
    if (isDarkMode) {
      document.documentElement.classList.add('dark-mode');
    } else {
      document.documentElement.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  /**
   * Add a new todo to the list
   * @param {object} todoData - Object containing text, dueDate, dueTime, priority
   */
  const addTodo = (todoData) => {
    const newTodo = {
      id: Date.now(), // Simple unique ID using timestamp
      text: todoData.text,
      completed: false,
      createdAt: new Date().toISOString(),
      dueDate: todoData.dueDate || null,
      dueTime: todoData.dueTime || null,
      priority: todoData.priority || 'medium'
    };
    setTodos([newTodo, ...todos]); // Add new todo at the beginning
  };

  /**
   * Toggle the completed status of a todo
   * @param {number} id - The ID of the todo to toggle
   */
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  /**
   * Delete a todo from the list
   * @param {number} id - The ID of the todo to delete
   */
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  /**
   * Edit the text of an existing todo
   * @param {number} id - The ID of the todo to edit
   * @param {string} newText - The new text content
   */
  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  /**
   * Handle date selection from calendar
   * @param {string} date - Selected date in YYYY-MM-DD format
   */
  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setShowCalendar(false); // Close calendar and show filtered tasks
  };

  /**
   * Handle task due notification
   * @param {object} task - The task that is due
   */
  const handleTaskDue = (task) => {
    console.log('Task due callback:', task.text);
    // You can add additional logic here if needed
  };

  /**
   * Filter todos based on the active filter and selected date
   * @returns {Array} Filtered array of todos
   */
  const getFilteredTodos = () => {
    let filtered = todos;

    // Filter by completion status
    switch (filter) {
      case 'completed':
        filtered = filtered.filter(todo => todo.completed);
        break;
      case 'pending':
        filtered = filtered.filter(todo => !todo.completed);
        break;
      case 'stats':
        return []; // Not used for list rendering
      default:
        // 'all' - no filtering by completion
        break;
    }

    // Filter by selected date if applicable
    if (selectedDate) {
      filtered = filtered.filter(todo => todo.dueDate === selectedDate);
    }

    return filtered;
  };

  /**
   * Sort todos by priority and due date
   * @param {Array} todosArray - Array of todos to sort
   * @returns {Array} Sorted array of todos
   */
  const sortTodos = (todosArray) => {
    return [...todosArray].sort((a, b) => {
      // Completed tasks go to the bottom
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }

      // Sort by priority (high > medium > low)
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
      if (priorityDiff !== 0) return priorityDiff;

      // Sort by due date (earliest first)
      if (a.dueDate && b.dueDate) {
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      if (a.dueDate) return -1;
      if (b.dueDate) return 1;

      // Finally, sort by creation date (newest first)
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  };

  // Calculate statistics
  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const pendingTodos = totalTodos - completedTodos;

  // Get overdue tasks count
  const overdueTodos = todos.filter(todo => {
    if (todo.completed || !todo.dueDate) return false;
    const now = new Date();
    const dueDateTime = new Date(todo.dueDate);
    if (todo.dueTime) {
      const [hours, minutes] = todo.dueTime.split(':');
      dueDateTime.setHours(parseInt(hours), parseInt(minutes));
    } else {
      dueDateTime.setHours(23, 59, 59);
    }
    return now > dueDateTime;
  }).length;

  // Get filtered and sorted todos
  const displayTodos = sortTodos(getFilteredTodos());

  /**
   * Format selected date for display
   * @returns {string}
   */
  const getSelectedDateDisplay = () => {
    if (!selectedDate) return '';
    const date = new Date(selectedDate);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="app">
      {/* Notification Manager - Runs in background */}
      <NotificationManager todos={todos} onTaskDue={handleTaskDue} />

      {/* Fixed Navbar */}
      <Navbar
        isDarkMode={isDarkMode}
        toggleTheme={() => setIsDarkMode(!isDarkMode)}
        onCalendarClick={() => {
          setShowCalendar(!showCalendar);
          setIsSidebarOpen(false);
          if (showCalendar) { // If closing calendar, verify filter isn't trapped
            // Optional logic
          }
        }}
        onHomeClick={() => {
          setShowCalendar(false);
          setSelectedDate(null);
          setFilter('all');
          setIsSidebarOpen(false);
        }}
        onTasksClick={() => {
          setShowCalendar(false);
          setSelectedDate(null);
          setFilter('all'); // Go to list view
          setIsSidebarOpen(false);
        }}
        onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeFilter={filter}
        onFilterChange={(newFilter) => {
          setFilter(newFilter);
          setSelectedDate(null); // Clear date filter when changing category
          setIsSidebarOpen(false); // Close sidebar on mobile selection
          setShowCalendar(false); // Ensure calendar is closed
        }}
        counts={{ all: totalTodos, completed: completedTodos, pending: pendingTodos }}
      />

      {/* Main Content */}
      <main className="app-main with-sidebar">
        <div className="container">

          {/* Calendar View */}
          {showCalendar && (
            <div className="calendar-section">
              <Calendar
                todos={todos}
                onDateSelect={handleDateSelect}
                selectedDate={selectedDate}
              />
            </div>
          )}

          {/* Stats View */}
          {!showCalendar && filter === 'stats' && (
            <Stats todos={todos} />
          )}

          {/* Standard List View */}
          {!showCalendar && filter !== 'stats' && (
            <>
              {/* Page Header */}
              <header className="page-header">
                <div>
                  <h2 className="page-title">
                    {selectedDate ? `Tasks for ${getSelectedDateDisplay()}` :
                      filter === 'all' ? 'All Tasks' :
                        filter === 'pending' ? 'Pending Tasks' :
                          'Completed Tasks'}
                  </h2>
                  <p className="page-subtitle">
                    {selectedDate ? `${displayTodos.length} tasks scheduled` :
                      filter === 'all' ? `Manage all your ${totalTodos} tasks` :
                        filter === 'pending' ? `${pendingTodos} tasks waiting to be completed` :
                          `${completedTodos} tasks completed`}
                  </p>
                </div>
              </header>

              {/* Statistics Cards (Only show on 'All Tasks' view) */}
              {filter === 'all' && !selectedDate && totalTodos > 0 && (
                <div className="stats-grid">
                  <div className="stat-card total">
                    <div className="stat-icon">
                      <svg viewBox="0 0 24 24">
                        <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                      </svg>
                    </div>
                    <div className="stat-content">
                      <span className="stat-number">{totalTodos}</span>
                      <span className="stat-label">Total Tasks</span>
                    </div>
                  </div>

                  <div className="stat-card pending">
                    <div className="stat-icon">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                    </div>
                    <div className="stat-content">
                      <span className="stat-number">{pendingTodos}</span>
                      <span className="stat-label">Pending</span>
                    </div>
                  </div>

                  <div className="stat-card completed">
                    <div className="stat-icon">
                      <svg viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </div>
                    <div className="stat-content">
                      <span className="stat-number">{completedTodos}</span>
                      <span className="stat-label">Completed</span>
                    </div>
                  </div>

                  <div className="stat-card overdue">
                    <div className="stat-icon">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z" />
                      </svg>
                    </div>
                    <div className="stat-content">
                      <span className="stat-number">{overdueTodos}</span>
                      <span className="stat-label">Overdue</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Clear Date Filter Button */}
              {selectedDate && (
                <div className="date-filter-banner">
                  <span>Showing tasks for {getSelectedDateDisplay()}</span>
                  <button
                    className="clear-filter-btn"
                    onClick={() => setSelectedDate(null)}
                  >
                    Clear Filter
                  </button>
                </div>
              )}

              {/* Add Todo Section */}
              <AddTodo onAdd={addTodo} />

              {/* Todo List */}
              <TodoList
                todos={displayTodos}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />

              {/* Empty State */}
              {totalTodos === 0 && (
                <div className="empty-state">
                  <div className="empty-icon">📝</div>
                  <h3>No tasks yet</h3>
                  <p>Add your first task to get started!</p>
                </div>
              )}

              {/* No Results State */}
              {totalTodos > 0 && displayTodos.length === 0 && (
                <div className="empty-state">
                  <div className="empty-icon">🔍</div>
                  <h3>No {selectedDate ? 'tasks for this date' : `${filter} tasks`}</h3>
                  <p>{selectedDate ? 'Try selecting a different date.' : 'Try a different filter to see your tasks.'}</p>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer with-sidebar">
        <p>Built with React & ❤️ ||B MAIBU|| Tasks saved locally with audio reminders enabled 🔔</p>
      </footer>
    </div>
  );
}

export default App;
