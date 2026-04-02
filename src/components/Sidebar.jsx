import React from 'react';
import { LayoutDashboard, ReceiptText, PieChart as PieChartIcon, Settings, LogOut, Wallet } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, isMobileOpen, setIsMobileOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ReceiptText },
    { id: 'insights', label: 'Insights', icon: PieChartIcon },
  ];

  return (
    <aside className={`sidebar glass-card ${isMobileOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-logo">
        <Wallet className="text-primary" size={28} />
        <span className="logo-text">FinancePro</span>
        {isMobileOpen && (
          <button className="close-btn" onClick={() => setIsMobileOpen(false)}>✕</button>
        )}
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      
      <div className="sidebar-footer">
        <button className="nav-item text-muted">
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <button className="nav-item text-danger">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>

      <style>{`
        .sidebar {
          width: 260px;
          height: calc(100vh - 40px);
          margin: 20px;
          display: flex;
          flex-direction: column;
          padding: 24px;
          position: sticky;
          top: 20px;
          z-index: 1000;
          transition: all 0.3s ease;
        }
        
        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 40px;
          padding-left: 8px;
          position: relative;
        }

        .close-btn {
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          color: var(--text-primary);
          font-size: 1.5rem;
          padding: 8px;
        }
        
        .logo-text {
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.5px;
        }
        
        .sidebar-nav {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          border-radius: 12px;
          color: var(--text-secondary);
          background: transparent;
          width: 100%;
          text-align: left;
          transition: all var(--transition-fast);
        }
        
        .nav-item:hover {
          background: var(--primary-light);
          color: var(--primary);
        }
        
        .nav-item.active {
          background: var(--primary);
          color: white;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
        }
        
        .sidebar-footer {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding-top: 20px;
        }

        @media (max-width: 1024px) {
          .sidebar {
            position: fixed;
            left: -300px;
            top: 0;
            bottom: 0;
            margin: 0;
            height: 100vh;
            border-radius: 0;
            background: var(--bg-sidebar);
            box-shadow: 10px 0 30px rgba(0,0,0,0.5);
          }

          .sidebar.mobile-open {
            left: 0;
          }
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;
