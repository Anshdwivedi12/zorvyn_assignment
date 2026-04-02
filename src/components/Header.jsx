import React from 'react';
import { Bell, Search, User, Shield, Eye, Sun, Moon, IndianRupee, Menu } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { motion, AnimatePresence } from 'framer-motion';

const Header = ({ activeTab, onMenuClick }) => {
  const { role, setRole, theme, toggleTheme, searchQuery, setSearchQuery, notifications, removeNotification } = useDashboard();
  const [showNotifications, setShowNotifications] = React.useState(false);

  const notificationRef = React.useRef(null);

  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Financial Overview';
      case 'transactions': return 'Transaction History';
      case 'insights': return 'Intelligence Hub';
      default: return 'Dashboard';
    }
  };

  return (
    <header className="header animate-fade-in">
      <div className="header-left">
        <button className="icon-btn mobile-menu-btn" onClick={onMenuClick}>
          <Menu size={24} />
        </button>
        <div className="title-group">
          <h1>{getTitle()}</h1>
          <p className="text-secondary subtitle">Namaste, Ansh Dwivedi!</p>
        </div>
      </div>
      
      <div className="header-right">
        <div className="search-bar">
          <Search size={18} className="text-muted" />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <button className="icon-btn theme-toggle" onClick={toggleTheme} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <div className="role-switcher">
          <div className="switcher-wrapper glass-card">
            <button 
              className={`switcher-btn ${role === 'ADMIN' ? 'active' : ''}`}
              onClick={() => setRole('ADMIN')}
            >
              <Shield size={14} />
              Admin
            </button>
            <button 
              className={`switcher-btn ${role === 'VIEWER' ? 'active' : ''}`}
              onClick={() => setRole('VIEWER')}
            >
              <Eye size={14} />
              Viewer
            </button>
          </div>
        </div>
        
        <div className="notification-wrapper" ref={notificationRef}>
          <button 
            className={`icon-btn ${showNotifications ? 'active' : ''}`}
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            {notifications.length > 0 && <span className="badge">{notifications.length}</span>}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="notification-dropdown glass-card"
              >
                <div className="dropdown-header">
                  <h3>Notifications</h3>
                  {notifications.length > 0 && (
                    <span className="count">{notifications.length} New</span>
                  )}
                </div>
                <div className="dropdown-content">
                  {notifications.length === 0 ? (
                    <div className="empty-notifications">
                      <Bell size={32} className="text-muted" />
                      <p>No new notifications</p>
                    </div>
                  ) : (
                    notifications.map(n => (
                      <div key={n.id} className={`dropdown-item ${n.type}`}>
                        <div className="item-icon">
                          {n.type === 'success' ? '✅' : n.type === 'warning' ? '⚠️' : 'ℹ️'}
                        </div>
                        <div className="item-body">
                          <p>{n.message}</p>
                          <span className="time">Just now</span>
                        </div>
                        <button className="item-close" onClick={() => removeNotification(n.id)}>✕</button>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className="user-profile" title="Ansh Dwivedi Profile">
          <div className="avatar">AD</div>
        </div>
      </div>

      <style>{`
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 0;
          margin-bottom: 20px;
          transition: all var(--transition-normal);
        }
        
        .header-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        
        .header-left h1 {
          font-size: 1.8rem;
          font-weight: 700;
          letter-spacing: -0.5px;
        }
        
        .subtitle {
          font-size: 0.95rem;
        }
        
        .header-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        
        .search-bar {
          display: flex;
          align-items: center;
          gap: 10px;
          background: var(--bg-card);
          padding: 8px 16px;
          border-radius: 12px;
          border: 1px solid var(--border-color);
          width: 240px;
          transition: all var(--transition-fast);
        }
        
        .search-bar:focus-within {
          border-color: var(--primary);
        }
        
        .search-bar input {
          background: transparent;
          border: none;
          padding: 0;
          width: 100%;
          font-size: 0.9rem;
          color: var(--text-primary);
          outline: none;
        }
        
        .icon-btn {
          position: relative;
          background: var(--glass-bg);
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }
        
        .icon-btn:hover {
          color: var(--primary);
          border-color: var(--primary);
          background: var(--primary-light);
        }

        .mobile-menu-btn {
          display: none;
        }
        
        .badge {
          position: absolute;
          top: 8px;
          right: 8px;
          width: 18px;
          height: 18px;
          background: var(--danger);
          border-radius: 50%;
          border: 2px solid var(--bg-main);
          color: white;
          font-size: 0.65rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .notification-wrapper {
          position: relative;
        }

        .notification-dropdown {
          position: absolute;
          top: calc(100% + 12px);
          right: 0;
          width: 320px;
          max-height: 400px;
          z-index: 1000;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 0 10px 40px rgba(0,0,0,0.3);
        }

        .dropdown-header {
          padding: 16px;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .dropdown-header h3 {
          font-size: 1rem;
          margin: 0;
        }

        .dropdown-header .count {
          font-size: 0.75rem;
          background: var(--primary-light);
          color: var(--primary);
          padding: 2px 8px;
          border-radius: 12px;
          font-weight: 600;
        }

        .dropdown-content {
          overflow-y: auto;
          flex: 1;
        }

        .empty-notifications {
          padding: 40px 20px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          color: var(--text-muted);
        }

        .dropdown-item {
          padding: 12px 16px;
          display: flex;
          gap: 12px;
          border-bottom: 1px solid var(--border-color);
          transition: background 0.2s;
          position: relative;
        }

        .dropdown-item:hover {
          background: rgba(255, 255, 255, 0.03);
        }

        .item-icon {
          font-size: 1.1rem;
          padding-top: 2px;
        }

        .item-body {
          flex: 1;
        }

        .item-body p {
          font-size: 0.85rem;
          margin: 0;
          color: var(--text-primary);
        }

        .item-body .time {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .item-close {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 0.8rem;
          padding: 4px;
          height: fit-content;
        }

        .item-close:hover {
          color: var(--danger);
        }
        
        .role-switcher {
          display: flex;
          align-items: center;
        }
        
        .switcher-wrapper {
          display: flex;
          padding: 4px;
          border-radius: 10px;
          gap: 2px;
        }
        
        .switcher-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 0.8rem;
          color: var(--text-secondary);
          background: transparent;
          transition: all var(--transition-fast);
        }
        
        .switcher-btn.active {
          background: var(--primary);
          color: white;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2);
        }
        
        .user-profile {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
          color: white;
        }

        @media (max-width: 1200px) {
          .search-bar { width: 180px; }
        }

        @media (max-width: 1024px) {
          .mobile-menu-btn {
            display: flex;
          }
          
          .search-bar {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .header {
            padding: 16px 0;
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }

          .header-right {
            width: 100%;
            justify-content: space-between;
          }

          .role-switcher {
            flex: 1;
          }

          .switcher-wrapper {
            width: 100%;
          }

          .switcher-btn {
            flex: 1;
            justify-content: center;
          }

          .header-left h1 {
            font-size: 1.4rem;
          }

          .notification-dropdown {
            position: fixed;
            top: 80px;
            left: 16px;
            right: 16px;
            width: auto;
            max-height: 70vh;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
