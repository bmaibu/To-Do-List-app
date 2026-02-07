/**
 * MobileMenu Component
 * 
 * Mobile and tablet overflow menu that displays sidebar navigation items.
 * Features:
 * - Hamburger/3-dot menu button
 * - Slide-in menu overlay
 * - All sidebar navigation items
 * - Click outside to close
 * - Only visible on mobile/tablet (< 1024px)
 * 
 * Props:
 * @param {string} activeFilter - Current active filter (all/pending/completed)
 * @param {function} onFilterChange - Callback when filter changes
 * @param {object} counts - Task counts {all, pending, completed}
 */

import { useState, useEffect, useRef } from 'react';
import './MobileMenu.css';

function MobileMenu({ activeFilter, onFilterChange, counts }) {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);

    /**
     * Toggle menu open/closed
     */
    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    /**
     * Close menu
     */
    const closeMenu = () => {
        setIsOpen(false);
    };

    /**
     * Handle filter selection
     * @param {string} filter - Selected filter
     */
    const handleFilterClick = (filter) => {
        onFilterChange(filter);
        closeMenu();
    };

    /**
     * Close menu when clicking outside
     */
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                closeMenu();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('touchstart', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, [isOpen]);

    /**
     * Prevent body scroll when menu is open
     */
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    return (
        <div className="mobile-menu-container" ref={menuRef}>
            {/* Menu Toggle Button */}
            <button
                className={`mobile-menu-toggle ${isOpen ? 'active' : ''}`}
                onClick={toggleMenu}
                aria-label="Toggle menu"
                aria-expanded={isOpen}
            >
                {/* Hamburger Icon */}
                <svg className="menu-icon" viewBox="0 0 24 24">
                    <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
                </svg>
            </button>

            {/* Menu Overlay */}
            {isOpen && <div className="mobile-menu-overlay" onClick={closeMenu} />}

            {/* Menu Panel */}
            <div className={`mobile-menu-panel ${isOpen ? 'open' : ''}`}>
                {/* Menu Header */}
                <div className="mobile-menu-header">
                    <h3 className="mobile-menu-title">Categories</h3>
                    <button
                        className="mobile-menu-close"
                        onClick={closeMenu}
                        aria-label="Close menu"
                    >
                        <svg viewBox="0 0 24 24">
                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                        </svg>
                    </button>
                </div>

                {/* Menu Items (Sidebar Navigation) */}
                <nav className="mobile-menu-nav">
                    {/* All Tasks */}
                    <button
                        className={`mobile-menu-item ${activeFilter === 'all' ? 'active' : ''}`}
                        onClick={() => handleFilterClick('all')}
                    >
                        <div className="menu-item-content">
                            <svg className="menu-item-icon" viewBox="0 0 24 24">
                                <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                            </svg>
                            <span className="menu-item-label">All Tasks</span>
                        </div>
                        <span className="menu-item-badge">{counts.all}</span>
                    </button>

                    {/* Pending Tasks */}
                    <button
                        className={`mobile-menu-item ${activeFilter === 'pending' ? 'active' : ''}`}
                        onClick={() => handleFilterClick('pending')}
                    >
                        <div className="menu-item-content">
                            <svg className="menu-item-icon" viewBox="0 0 24 24">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                            </svg>
                            <span className="menu-item-label">Pending</span>
                        </div>
                        <span className="menu-item-badge">{counts.pending}</span>
                    </button>

                    {/* Completed Tasks */}
                    <button
                        className={`mobile-menu-item ${activeFilter === 'completed' ? 'active' : ''}`}
                        onClick={() => handleFilterClick('completed')}
                    >
                        <div className="menu-item-content">
                            <svg className="menu-item-icon" viewBox="0 0 24 24">
                                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                            </svg>
                            <span className="menu-item-label">Completed</span>
                        </div>
                        <span className="menu-item-badge">{counts.completed}</span>
                    </button>
                </nav>

                {/* Quick Stats */}
                <div className="mobile-menu-stats">
                    <h4 className="stats-title">Quick Stats</h4>
                    <div className="stat-item">
                        <span className="stat-label">Total Tasks</span>
                        <span className="stat-value">{counts.all}</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">Completion Rate</span>
                        <span className="stat-value">
                            {counts.all > 0 ? Math.round((counts.completed / counts.all) * 100) : 0}%
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MobileMenu;
