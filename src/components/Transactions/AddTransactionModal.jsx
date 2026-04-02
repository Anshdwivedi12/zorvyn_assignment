import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { motion, AnimatePresence } from 'framer-motion';

const AddTransactionModal = ({ isOpen, onClose, editingTransaction }) => {
  const { addTransaction, updateTransaction, role } = useDashboard();
  
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    amount: '',
    category: 'Other',
    type: 'expense'
  });

  const [error, setError] = useState('');

  useEffect(() => {
    if (editingTransaction) {
      setFormData({
        ...editingTransaction,
        amount: Math.abs(editingTransaction.amount).toString()
      });
    } else {
      setFormData({
        date: new Date().toISOString().split('T')[0],
        description: '',
        amount: '',
        category: 'Other',
        type: 'expense'
      });
    }
  }, [editingTransaction, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.description || !formData.amount || !formData.date) {
      setError('Please fill in all required fields.');
      return;
    }

    const transactionData = {
      ...formData,
      amount: parseFloat(formData.amount)
    };

    if (editingTransaction) {
      updateTransaction(transactionData);
    } else {
      addTransaction(transactionData);
    }
    
    onClose();
  };

  const categories = ['Salary', 'Food', 'Groceries', 'Rent', 'Entertainment', 'Transport', 'Utilities', 'Freelance', 'Other'];

  return (
    <AnimatePresence>
      {isOpen && role === 'ADMIN' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-overlay"
        >
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
            className="modal-container glass-card"
          >
            <div className="modal-header">
              <h2>{editingTransaction ? 'Edit Transaction' : 'Add Transaction'}</h2>
              <button className="close-btn" onClick={onClose}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              {error && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="error-alert">
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </motion.div>
              )}

              <div className="form-group">
                <label>Date</label>
                <input 
                  type="date" 
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <input 
                  type="text" 
                  placeholder="e.g. Monthly rent" 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label>Amount (₹)</label>
                  <input 
                    type="number" 
                    placeholder="0.00" 
                    step="0.01" 
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: e.target.value})}
                    required
                  />
                </div>
                
                <div className="form-group flex-1">
                  <label>Type</label>
                  <select 
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Category</label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="modal-footer">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button" 
                  className="btn-secondary" 
                  onClick={onClose}
                >
                  Cancel
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05, boxShadow: '0 4px 12px rgba(99,102,241,0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  type="submit" 
                  className="btn-primary-with-icon"
                >
                  <Save size={18} />
                  <span>{editingTransaction ? 'Save Changes' : 'Add Transaction'}</span>
                </motion.button>
              </div>
            </form>
          </motion.div>

          <style>{`
            .modal-overlay {
              position: fixed;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: rgba(0, 0, 0, 0.6);
              backdrop-filter: blur(4px);
              display: flex;
              align-items: center;
              justify-content: center;
              z-index: 1000;
              padding: 20px;
            }
            
            .modal-container {
              width: 100%;
              max-width: 480px;
              padding: 32px;
              display: flex;
              flex-direction: column;
              gap: 24px;
              background: var(--bg-card);
              border: 1px solid var(--border-color);
              box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
            }
            
            .modal-header {
              display: flex;
              justify-content: space-between;
              align-items: center;
            }
            
            .modal-header h2 {
              font-size: 1.6rem;
              font-weight: 700;
              letter-spacing: -0.5px;
            }
            
            .close-btn {
              background: transparent;
              color: var(--text-muted);
              padding: 6px;
              border-radius: 8px;
              display: flex;
              align-items: center;
              justify-content: center;
              border: 1px solid transparent;
            }
            
            .close-btn:hover {
              color: var(--danger);
              background: rgba(239, 68, 68, 0.1);
              border-color: rgba(239, 68, 68, 0.2);
            }
            
            .modal-form {
              display: flex;
              flex-direction: column;
              gap: 20px;
            }
            
            .form-group {
              display: flex;
              flex-direction: column;
              gap: 8px;
            }
            
            .form-group label {
              font-size: 0.9rem;
              font-weight: 500;
              color: var(--text-secondary);
            }
            
            .modal-form input, .modal-form select {
              background: var(--bg-main);
              border: 1px solid var(--border-color);
              border-radius: 8px;
              color: var(--text-primary);
              padding: 12px 14px;
              outline: none;
              font-size: 0.95rem;
              transition: all 0.2s ease;
            }
            
            .modal-form input:hover, .modal-form select:hover {
              border-color: rgba(99, 102, 241, 0.4);
            }
            
            .modal-form input:focus, .modal-form select:focus {
              border-color: var(--primary);
              box-shadow: 0 0 0 3px var(--primary-light);
            }
            
            .form-row {
              display: flex;
              gap: 20px;
            }
            
            .flex-1 { flex: 1; }
            
            .error-alert {
              background: rgba(239, 68, 68, 0.1);
              color: var(--danger);
              padding: 12px;
              border-radius: 8px;
              display: flex;
              align-items: center;
              gap: 10px;
              font-size: 0.85rem;
            }
            
            .modal-footer {
              display: flex;
              justify-content: flex-end;
              gap: 12px;
              margin-top: 10px;
            }
            
            .btn-secondary {
              background: transparent;
              color: var(--text-secondary);
              border: 1px solid var(--border-color);
              padding: 10px 20px;
              border-radius: 8px;
              font-weight: 600;
              cursor: pointer;
            }
            
            .btn-secondary:hover {
              background: var(--bg-main);
              color: var(--text-primary);
            }
            
            .btn-primary-with-icon {
              display: flex;
              align-items: center;
              gap: 8px;
              background: var(--primary);
              color: white;
              padding: 10px 20px;
              border-radius: 8px;
              font-weight: 600;
              border: none;
              cursor: pointer;
            }

            @media (max-width: 480px) {
              .form-row {
                flex-direction: column;
                gap: 20px;
              }
              
              .modal-container {
                padding: 24px 16px;
                gap: 16px;
              }

              .modal-footer {
                flex-direction: column-reverse;
              }

              .modal-footer button {
                width: 100%;
                justify-content: center;
              }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddTransactionModal;
