/**
 * Navbar Component
 * 
 * Fixed navigation bar at the top of the application.
 * Features:
 * - App branding and title
 * - Navigation links
 * - Dark mode toggle
 * - Mobile menu toggle
 * 
 * Props:
 * @param {boolean} isDarkMode - Current theme state
 * @param {function} toggleTheme - Function to toggle dark mode
 * @param {function} onCalendarClick - Function to toggle calendar view
 * @param {function} onHomeClick - Function to go home
 * @param {function} onTasksClick - Function to go to tasks
 * @param {function} onMenuClick - Function to toggle sidebar
 */

import ThemeToggle from './ThemeToggle';
import './Navbar.css';

function Navbar({ isDarkMode, toggleTheme, onCalendarClick, onHomeClick, onTasksClick, onMenuClick }) {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Brand & Toggle */}
                <div className="navbar-left">
                    <button
                        className="menu-toggle-btn"
                        onClick={onMenuClick}
                        aria-label="Toggle Menu"
                    >
                        <svg viewBox="0 0 24 24">
                            <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
                        </svg>
                    </button>

                    <div className="navbar-brand">
                        <span className="navbar-icon">✓</span>
                        <h1 className="navbar-title">TaskMaster</h1>
                    </div>
                </div>

                {/* Navigation Links */}
                <div className="navbar-links">
                    <button
                        onClick={onHomeClick}
                        className="nav-link nav-link-button active"
                    >
                        <svg className="nav-icon" viewBox="0 0 24 24">
                            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                        </svg>
                        <span>Home</span>
                    </button>
                    <button
                        onClick={onTasksClick}
                        className="nav-link nav-link-button"
                    >
                        <svg className="nav-icon" viewBox="0 0 24 24">
                            <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                        </svg>
                        <span>Tasks</span>
                    </button>
                    <button
                        onClick={onCalendarClick}
                        className="nav-link nav-link-button"
                    >
                        <svg className="nav-icon" viewBox="0 0 24 24">
                            <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
                        </svg>
                        <span>Calendar</span>
                    </button>
                </div>

                {/* Actions */}
                <div className="navbar-actions">
                    <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
                </div>
            </div>
        </nav>
    );
}

export default Navbar;