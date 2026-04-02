import React, { useState, useEffect } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { motion, AnimatePresence } from 'framer-motion';

const NotificationSystem = () => {
  const { notifications } = useDashboard();
  const [activeToasts, setActiveToasts] = useState([]);

  // When a new notification comes in, add it to active toasts
  useEffect(() => {
    if (notifications.length > 0) {
      const latest = notifications[0];
      // Only toast if it was created in the last 2 seconds
      if (Date.now() - latest.id < 2000) {
        setActiveToasts(prev => [latest, ...prev]);
        setTimeout(() => {
          setActiveToasts(prev => prev.filter(t => t.id !== latest.id));
        }, 5000);
      }
    }
  }, [notifications]);

  const getIcon = (type) => {
    switch (type) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'danger': return '❌';
      default: return 'ℹ️';
    }
  };

  return (
    <div className="notification-container">
      <AnimatePresence>
        {activeToasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
            className={`notification-toast ${toast.type}`}
          >
            <div className="notification-icon">{getIcon(toast.type)}</div>
            <div className="notification-content">
              <div className="notification-message">{toast.message}</div>
            </div>
            <button 
              className="notification-close"
              onClick={() => setActiveToasts(prev => prev.filter(t => t.id !== toast.id))}
            >
              ✕
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default NotificationSystem;
