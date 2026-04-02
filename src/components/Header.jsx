import React from 'react';
import { Bell, Search, User, Shield, Eye, Sun, Moon, IndianRupee } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';

const Header = ({ activeTab }) => {
  const { role, setRole, theme, toggleTheme, searchQuery, setSearchQuery } = useDashboard();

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
        <h1>{getTitle()}</h1>
        <p className="text-secondary subtitle">Namaste, Ansh Dwivedi!</p>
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
        
        <button className="icon-btn">
          <Bell size={20} />
          <span className="badge"></span>
        </button>
        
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
        
        .badge {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 8px;
          height: 8px;
          background: var(--danger);
          border-radius: 50%;
          border: 2px solid var(--bg-main);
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
      `}</style>
    </header>
  );
};

export default Header;
