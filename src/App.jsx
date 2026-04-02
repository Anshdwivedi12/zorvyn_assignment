import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatsCard from './components/Dashboard/StatsCard';
import Charts from './components/Dashboard/Charts';
import TransactionList from './components/Transactions/TransactionList';
import AddTransactionModal from './components/Transactions/AddTransactionModal';
import InsightsPanel from './components/Insights/InsightsPanel';
import NotificationSystem from './components/NotificationSystem';
import { useDashboard } from './context/DashboardContext';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const { stats, role, isLoading } = useDashboard();

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="loading-overlay">
          <div className="spinner"></div>
          <p className="loading-text">Fetching Indian Financial Data...</p>
        </div>
      );
    }

    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          className="content-wrapper"
        >
          {(() => {
            switch (activeTab) {
              case 'dashboard':
                return (
                  <div className="dashboard-view">
                    <div className="stats-grid">
                      <StatsCard 
                        title="Total Balance" 
                        amount={stats.totalBalance} 
                        type="balance" 
                        percentage={12.5} 
                        trend="up" 
                      />
                      <StatsCard 
                        title="Monthly Income" 
                        amount={stats.totalIncome} 
                        type="income" 
                        percentage={8.2} 
                        trend="up" 
                      />
                      <StatsCard 
                        title="Total Expenses" 
                        amount={stats.totalExpenses} 
                        type="expense" 
                        percentage={4.1} 
                        trend="down" 
                      />
                    </div>
                    <Charts />
                  </div>
                );
              case 'transactions':
                return (
                  <TransactionList 
                    onAddClick={handleAdd}
                    onEditClick={handleEdit}
                  />
                );
              case 'insights':
                return <InsightsPanel />;
              default:
                return <div>Select a tab</div>;
            }
          })()}
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <div className="app-container">
      <NotificationSystem />
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setIsMobileMenuOpen(false);
        }} 
        isMobileOpen={isMobileMenuOpen}
        setIsMobileOpen={setIsMobileMenuOpen}
      />
      
      <main className="main-content">
        <Header 
          activeTab={activeTab} 
          onMenuClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />
        
        <div className="content-area">
          {renderContent()}
        </div>
      </main>

      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        editingTransaction={editingTransaction}
      />

      <style>{`
        .app-container {
          display: flex;
          width: 100vw;
          min-height: 100vh;
          background: var(--bg-main);
          overflow: hidden;
          transition: background-color var(--transition-normal);
        }
        
        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          padding: 0 40px 40px;
          height: 100vh;
          overflow-y: auto;
          position: relative;
        }
        
        .content-area {
          flex: 1;
          padding-bottom: 40px;
          position: relative;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          width: 100%;
        }

        .loading-text {
          margin-top: 16px;
          font-weight: 600;
          color: var(--text-secondary);
        }
        
        @media (max-width: 1024px) {
          .app-container {
            flex-direction: row; /* Keep sidebar side-by-side but hidden/overlayed if needed */
          }
          
          .main-content {
            padding: 0 20px 80px;
            height: 100vh;
            overflow-y: auto;
          }
        }

        @media (max-width: 768px) {
          .main-content {
            padding: 0 16px 80px;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
