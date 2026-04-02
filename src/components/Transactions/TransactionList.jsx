import React, { useState } from 'react';
import { Trash2, Edit2, Plus, ArrowUpCircle, ArrowDownCircle, Search, Filter, Download, Calendar, IndianRupee, Group } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { motion, AnimatePresence } from 'framer-motion';

const TransactionList = ({ onAddClick, onEditClick }) => {
  const { 
    filteredTransactions, 
    role, 
    deleteTransaction, 
    categoryFilter, 
    setCategoryFilter, 
    dateRange, 
    setDateRange,
    exportTransactions 
  } = useDashboard();

  const [groupBy, setGroupBy] = useState('none'); // 'none', 'category', 'type'

  const categories = ['All', 'Salary', 'Food', 'Groceries', 'Rent', 'Entertainment', 'Transport', 'Utilities', 'Freelance', 'Other'];

  const handleExport = (format) => {
    exportTransactions(format);
  };

  const groupedData = React.useMemo(() => {
    if (groupBy === 'none') return [{ title: 'Recent Transactions', data: filteredTransactions }];
    
    const groups = {};
    filteredTransactions.forEach(t => {
      const key = groupBy === 'category' ? t.category : t.type;
      if (!groups[key]) groups[key] = [];
      groups[key].push(t);
    });
    
    return Object.entries(groups).map(([title, data]) => ({ 
      title: title.charAt(0).toUpperCase() + title.slice(1), 
      data 
    }));
  }, [filteredTransactions, groupBy]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="transaction-container"
    >
      <div className="list-toolbar glass-card">
        <div className="toolbar-left">
          <div className="filter-item">
            <Filter size={16} className="text-muted" />
            <select 
              value={categoryFilter} 
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="custom-select"
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          
          <div className="filter-item">
            <Calendar size={16} className="text-muted" />
            <div className="date-inputs">
              <input 
                type="date" 
                value={dateRange.start} 
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                title="Start Date"
              />
              <span className="text-muted">to</span>
              <input 
                type="date" 
                value={dateRange.end} 
                onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                title="End Date"
              />
            </div>
          </div>

          <div className="filter-item">
            <Group size={16} className="text-muted" />
            <select value={groupBy} onChange={(e) => setGroupBy(e.target.value)} className="custom-select">
              <option value="none">No Grouping</option>
              <option value="category">Group by Category</option>
              <option value="type">Group by Type</option>
            </select>
          </div>
        </div>
        
        <div className="toolbar-right">
          <div className="export-options">
            <button className="icon-btn-text" onClick={() => handleExport('csv')}>
              <Download size={16} />
              <span>CSV</span>
            </button>
            <button className="icon-btn-text" onClick={() => handleExport('json')}>
              <Download size={16} />
              <span>JSON</span>
            </button>
          </div>
          
          {role === 'ADMIN' && (
            <button className="btn-primary add-btn" onClick={onAddClick}>
              <Plus size={18} />
              <span>Add Transaction</span>
            </button>
          )}
        </div>
      </div>

      <div className="table-sections">
        {groupedData.flatMap(group => [
          groupBy !== 'none' && (
            <div key={`header-${group.title}`} className="group-header animate-fade-in">
              <h3>{group.title}</h3>
              <span className="text-muted">{group.data.length} transactions</span>
            </div>
          ),
          <div key={`table-${group.title}`} className="table-wrapper glass-card">
            <table className="transaction-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Type</th>
                  {role === 'ADMIN' && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                <AnimatePresence mode="popLayout">
                  {group.data.length > 0 ? (
                    group.data.map((t) => (
                      <motion.tr 
                        layout
                        key={t.id} 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="transaction-row"
                      >
                        <td className="date-cell">
                          {new Date(t.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </td>
                        <td className="desc-cell">
                          <span className="desc-text">{t.description}</span>
                        </td>
                        <td>
                          <span className={`category-badge ${t.category.toLowerCase().replace(/\s+/g, '-')}`}>
                            {t.category}
                          </span>
                        </td>
                        <td className={`amount-cell ${t.type}`}>
                          ₹{Math.abs(t.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </td>
                        <td>
                          <div className={`type-badge ${t.type}`}>
                            {t.type === 'income' ? <ArrowUpCircle size={14} /> : <ArrowDownCircle size={14} />}
                            <span>{t.type.charAt(0).toUpperCase() + t.type.slice(1)}</span>
                          </div>
                        </td>
                        {role === 'ADMIN' && (
                          <td className="actions-cell">
                            <motion.button 
                              whileHover={{ scale: 1.1, backgroundColor: 'var(--primary-light)' }}
                              whileTap={{ scale: 0.9 }}
                              className="action-btn edit" 
                              onClick={() => onEditClick(t)}
                              title="Edit Transaction"
                            >
                              <Edit2 size={16} />
                            </motion.button>
                            <motion.button 
                              whileHover={{ scale: 1.1, backgroundColor: 'rgba(239, 68, 68, 0.15)' }}
                              whileTap={{ scale: 0.9 }}
                              className="action-btn delete" 
                              onClick={() => {
                                if (window.confirm('Delete this transaction?')) deleteTransaction(t.id);
                              }}
                              title="Delete Transaction"
                            >
                              <Trash2 size={16} />
                            </motion.button>
                          </td>
                        )}
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={role === 'ADMIN' ? 6 : 5} className="empty-state">
                        <div className="empty-content">
                          <Search size={48} className="text-muted" />
                          <p>No transactions found matching your filters.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        ])}
      </div>

      <style>{`
        .transaction-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .list-toolbar {
          padding: 16px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }
        
        .toolbar-left, .toolbar-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        
        .filter-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 6px 12px;
          background: rgba(125, 125, 125, 0.05);
          border-radius: 10px;
          border: 1px solid var(--border-color);
        }
        
        .date-inputs {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .date-inputs input {
          background: transparent;
          border: none;
          color: var(--text-primary);
          font-size: 0.8rem;
          outline: none;
        }
        
        .export-options {
          display: flex;
          gap: 8px;
          padding-right: 16px;
          border-right: 1px solid var(--border-color);
        }
        
        .icon-btn-text {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 12px;
          background: var(--glass-bg);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          color: var(--text-secondary);
          font-size: 0.85rem;
          transition: all var(--transition-fast);
        }
        
        .icon-btn-text:hover {
          color: var(--primary);
          border-color: var(--primary);
        }
        
        .group-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 32px 0 12px;
          padding-left: 8px;
        }
        
        .group-header h3 {
          font-size: 1.1rem;
          font-weight: 700;
        }
        
        .table-sections {
          display: flex;
          flex-direction: column;
        }
        
        .table-wrapper {
          overflow-x: auto;
          margin-bottom: 20px;
        }
        
        .transaction-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        
        .transaction-table th {
          padding: 18px 24px;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 1px solid var(--border-color);
        }
        
        .transaction-table td {
          padding: 18px 24px;
          border-bottom: 1px solid var(--border-color);
        }
        
        .amount-cell {
          font-family: inherit;
          font-weight: 700;
        }
        
        .amount-cell.income { color: var(--success); }
        .amount-cell.expense { color: var(--danger); }

        .actions-cell {
          display: flex;
          gap: 8px;
        }
        
        .action-btn {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          background: var(--glass-bg);
          border: 1px solid var(--border-color);
          transition: all var(--transition-fast);
        }
        
        .action-btn.edit:hover { 
          color: var(--primary); 
          border-color: var(--primary); 
        }
        
        .action-btn.delete:hover { 
          color: var(--danger); 
          border-color: var(--danger); 
        }
        
        /* Dropdown Screenshot Fix - Specificity to ensure override */
        select.custom-select {
          background-color: transparent !important;
          color: var(--text-primary) !important;
          border: none !important;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          outline: none;
          max-width: 140px;
          padding-right: 24px;
        }
        
        select.custom-select option {
          background-color: var(--bg-sidebar);
          color: var(--text-primary);
        }
        
        @media (max-width: 768px) {
          .list-toolbar {
            flex-direction: column;
            align-items: flex-start;
          }
          .toolbar-left, .toolbar-right {
            width: 100%;
            justify-content: space-between;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default TransactionList;
