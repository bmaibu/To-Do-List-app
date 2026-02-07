/**
 * NotificationManager Component (Enhanced with Continuous Alarm)
 * 
 * Manages timer/reminder notifications and audio alerts for tasks.
 * Features:
 * - Real-time checking of due tasks
 * - Browser notifications
 * - Continuous audio alert (5 seconds)
 * - Triggers 5 seconds BEFORE due time
 * - Visual alert in UI
 * - Prevents duplicate notifications
 * 
 * This component runs in the background and monitors all tasks.
 * 
 * Props:
 * @param {Array} todos - Array of all todo items
 * @param {function} onTaskDue - Callback when a task becomes due
 */

import { useEffect, useRef, useState } from 'react';
import './NotificationManager.css';

function NotificationManager({ todos, onTaskDue }) {
    const [dueTask, setDueTask] = useState(null);
    const notifiedTasks = useRef(new Set());
    const checkIntervalRef = useRef(null);
    const audioContextRef = useRef(null);

    /**
     * Play continuous alarm sound for 5 seconds
     * Uses Web Audio API to create a reliable, continuous tone
     */
    const playAlarmSound = () => {
        try {
            // Create audio context
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            audioContextRef.current = audioContext;

            // Create oscillator for the alarm tone
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            // Connect nodes
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            // Set alarm frequency (880Hz - A5 note, pleasant but attention-grabbing)
            oscillator.frequency.value = 880;
            oscillator.type = 'sine';

            // Set volume (0.4 = 40% volume - audible but not too loud)
            gainNode.gain.setValueAtTime(0.4, audioContext.currentTime);

            // Create pulsing effect (fade in/out every 0.5 seconds)
            const now = audioContext.currentTime;
            for (let i = 0; i < 10; i++) { // 10 pulses over 5 seconds
                const time = now + (i * 0.5);
                gainNode.gain.setValueAtTime(0.4, time);
                gainNode.gain.exponentialRampToValueAtTime(0.1, time + 0.25);
                gainNode.gain.exponentialRampToValueAtTime(0.4, time + 0.5);
            }

            // Start the oscillator
            oscillator.start(audioContext.currentTime);

            // Stop after exactly 5 seconds
            oscillator.stop(audioContext.currentTime + 5);

            console.log('🔔 Continuous alarm started - will play for 5 seconds');

            // Clean up after 5 seconds
            setTimeout(() => {
                if (audioContext.state !== 'closed') {
                    audioContext.close();
                }
                console.log('🔕 Alarm stopped after 5 seconds');
            }, 5000);

        } catch (error) {
            console.error('Error playing alarm sound:', error);
            // Fallback: try to play a simpler beep
            try {
                const audioContext = new AudioContext();
                const oscillator = audioContext.createOscillator();
                oscillator.connect(audioContext.destination);
                oscillator.frequency.value = 880;
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 5);
                setTimeout(() => audioContext.close(), 5000);
            } catch (fallbackError) {
                console.error('Fallback alarm also failed:', fallbackError);
            }
        }
    };

    /**
     * Show browser notification
     * @param {object} task - The task that is due
     */
    const showNotification = (task) => {
        if ('Notification' in window && Notification.permission === 'granted') {
            const notification = new Notification('⏰ Task Due in 5 Seconds!', {
                body: `"${task.text}" is about to be due!`,
                icon: '/vite.svg',
                tag: `todo-due-${task.id}`,
                requireInteraction: true,
                vibrate: [200, 100, 200, 100, 200]
            });

            notification.onclick = () => {
                window.focus();
                notification.close();
                if (onTaskDue) {
                    onTaskDue(task);
                }
            };

            console.log('📬 Browser notification shown for task:', task.text);
        }
    };

    /**
     * Show visual alert in UI
     * @param {object} task - The task that is due
     */
    const showVisualAlert = (task) => {
        setDueTask(task);
        console.log('👁️ Visual alert shown for task:', task.text);

        // Auto-hide after 10 seconds
        setTimeout(() => {
            setDueTask(null);
        }, 10000);
    };

    /**
     * Check if a task is due within 5 seconds
     * @param {object} task - Task to check
     * @returns {boolean}
     */
    const isTaskDueSoon = (task) => {
        if (!task.dueDate || !task.dueTime || task.completed) {
            return false;
        }

        const now = new Date();
        const dueDateTime = new Date(task.dueDate);
        const [hours, minutes] = task.dueTime.split(':');
        dueDateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);

        // Calculate time difference in milliseconds
        const timeDiff = dueDateTime.getTime() - now.getTime();

        // Trigger if task is due within the next 5 seconds (5000ms)
        // We use a range of -1000ms to +6000ms to ensure we catch it
        // -1000ms: in case we're slightly past due
        // +6000ms: trigger up to 6 seconds early to ensure we don't miss it
        return timeDiff >= -1000 && timeDiff <= 6000;
    };

    /**
     * Check all tasks for due notifications
     */
    const checkDueTasks = () => {
        todos.forEach(task => {
            // Skip if already notified or completed
            if (notifiedTasks.current.has(task.id) || task.completed) {
                return;
            }

            // Check if task is due within 5 seconds
            if (isTaskDueSoon(task)) {
                console.log('⏰ Task due in 5 seconds:', task.text);

                // Mark as notified
                notifiedTasks.current.add(task.id);

                // Trigger all alerts
                playAlarmSound();
                showNotification(task);
                showVisualAlert(task);

                // Call callback if provided
                if (onTaskDue) {
                    onTaskDue(task);
                }
            }
        });
    };

    /**
     * Request notification permission
     */
    useEffect(() => {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission().then(permission => {
                console.log('Notification permission:', permission);
            });
        }
    }, []);

    /**
     * Set up interval to check for due tasks
     * Checks every 2 seconds for better responsiveness
     */
    useEffect(() => {
        // Check immediately
        checkDueTasks();

        // Then check every 2 seconds (more frequent for 5-second window)
        checkIntervalRef.current = setInterval(checkDueTasks, 2000);

        return () => {
            if (checkIntervalRef.current) {
                clearInterval(checkIntervalRef.current);
            }
            // Clean up audio context if still running
            if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
                audioContextRef.current.close();
            }
        };
    }, [todos]);

    /**
     * Clean up notified tasks when tasks are completed or deleted
     */
    useEffect(() => {
        const currentTaskIds = new Set(todos.map(t => t.id));
        const notifiedTaskIds = Array.from(notifiedTasks.current);

        notifiedTaskIds.forEach(id => {
            const task = todos.find(t => t.id === id);
            if (!task || task.completed) {
                notifiedTasks.current.delete(id);
            }
        });
    }, [todos]);

    return (
        <>
            {/* Visual Alert Popup */}
            {dueTask && (
                <div className="alert-popup">
                    <div className="alert-content">
                        <div className="alert-icon">⏰</div>
                        <div className="alert-text">
                            <h4 className="alert-title">Task Due in 5 Seconds!</h4>
                            <p className="alert-message">{dueTask.text}</p>
                            <p className="alert-time">Get ready! 🚀</p>
                        </div>
                        <button
                            className="alert-close"
                            onClick={() => setDueTask(null)}
                            aria-label="Close alert"
                        >
                            ×
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}

export default NotificationManager;
