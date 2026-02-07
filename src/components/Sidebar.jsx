/**
 * Sidebar Component
 * 
 * Navigation sidebar for task category filtering.
 * Features:
 * - Category navigation (All, Pending, Completed)
 * - Task count badges
 * - Active state highlighting
 * - Collapsible on mobile with overlay
 */

import { useEffect } from 'react';
import './Sidebar.css';

function Sidebar({ isOpen, onClose, activeFilter, onFilterChange, counts }) {
    // Close sidebar when clicking outside (handled by overlay) or pressing Escape
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    // Prevent body scroll when sidebar is open on mobile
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

    // Sidebar menu items with icons and labels
    const menuItems = [
        {
            id: 'all',
            label: 'All Tasks',
            icon: (
                <svg viewBox="0 0 24 24" className="nav-item-icon">
                    <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                </svg>
            ),
            count: counts.all
        },
        {
            id: 'pending',
            label: 'Pending Tasks',
            icon: (
                <svg viewBox="0 0 24 24" className="nav-item-icon">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
            ),
            count: counts.pending
        },
        {
            id: 'completed',
            label: 'Completed Tasks',
            icon: (
                <svg viewBox="0 0 24 24" className="nav-item-icon">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
            ),
            count: counts.completed
        },
        {
            id: 'stats',
            label: 'Statistics',
            icon: (
                <svg viewBox="0 0 24 24" className="nav-item-icon">
                    <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z" />
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z" />
                </svg>
            ),
            count: null // No badge needed for Stats
        }
    ];

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`sidebar-overlay ${isOpen ? 'open' : ''}`}
                onClick={onClose}
                aria-hidden="true"
            />

            <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <h2 className="sidebar-title">Categories</h2>
                    <button className="close-sidebar-btn" onClick={onClose} aria-label="Close menu">
                        <svg viewBox="0 0 24 24">
                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                        </svg>
                    </button>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map(item => (
                        <button
                            key={item.id}
                            className={`nav-item ${activeFilter === item.id ? 'active' : ''}`}
                            onClick={() => onFilterChange(item.id)}
                        >
                            <div className="nav-item-content">
                                {item.icon}
                                <span className="nav-item-label">{item.label}</span>
                            </div>
                            <span className="nav-item-badge">{item.count}</span>
                        </button>
                    ))}
                </nav>

                {/* Quick Stats Section */}
                <div className="sidebar-stats">
                    <h3 className="stats-title">Quick Stats</h3>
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
            </aside>
        </>
    );
}

export default Sidebar;
