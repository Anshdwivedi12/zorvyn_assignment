import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

const DashboardContext = createContext();

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};

// Notification Toast System
const NOTIFICATION_TIMEOUT = 5000;

// Updated Indian Initial Mock Data
const INITIAL_TRANSACTIONS = [
  { id: '1', date: '2024-03-25', amount: 85000, category: 'Salary', type: 'income', description: 'Monthly Payroll - Ansh Dwivedi' },
  { id: '2', date: '2024-03-26', amount: 1200, category: 'Food', type: 'expense', description: 'Lunch with Pushkar Dwivedi' },
  { id: '3', date: '2024-03-27', amount: 4500, category: 'Groceries', type: 'expense', description: 'Big Bazaar Groceries' },
  { id: '4', date: '2024-03-28', amount: 25000, category: 'Rent', type: 'expense', description: 'Apartment Rent - Ankur' },
  { id: '5', date: '2024-03-29', amount: 1500, category: 'Entertainment', type: 'expense', description: 'PVR Movie with Kuldeep' },
  { id: '6', date: '2024-03-30', amount: 2000, category: 'Transport', type: 'expense', description: 'Petrol Refill' },
  { id: '7', date: '2024-03-31', amount: 500, category: 'Other', type: 'expense', description: 'Chai & Snacks' },
  { id: '8', date: '2024-04-01', amount: 1800, category: 'Utilities', type: 'expense', description: 'Jio Fiber Bill' },
  { id: '9', date: '2024-04-02', amount: 15000, category: 'Freelance', type: 'income', description: 'UI Design - Mobile App' },
];

export const DashboardProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [transactions, setTransactions] = useState([]);
  
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved || 'dark';
  });

  const [role, setRole] = useState(() => {
    const saved = localStorage.getItem('user_role');
    return saved || 'ADMIN';
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [notifications, setNotifications] = useState([]);

  const addNotification = (message, type = 'info') => {
    const id = Date.now().toString();
    const newNotification = { id, message, type, timestamp: new Date(), read: false };
    setNotifications(prev => [newNotification, ...prev]);
  };

  // Simulate Mock API Fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      const saved = localStorage.getItem('finance_transactions');
      setTransactions(saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS);
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Persistence
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('finance_transactions', JSON.stringify(transactions));
    }
  }, [transactions, isLoading]);

  useEffect(() => {
    localStorage.setItem('user_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Listen for changes from other tabs (e.g. Admin changes in another tab)
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'finance_transactions') {
        const newData = JSON.parse(e.newValue);
        setTransactions(newData);
        addNotification('Data updated by Admin', 'info');
      }
      if (e.key === 'user_role') {
        setRole(e.newValue);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Actions
  const addTransaction = (transaction) => {
    if (role !== 'ADMIN') return;
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
    addNotification('Transaction added successfully', 'success');
  };

  const deleteTransaction = (id) => {
    if (role !== 'ADMIN') return;
    setTransactions(prev => prev.filter(t => t.id !== id));
    addNotification('Transaction deleted', 'warning');
  };

  const updateTransaction = (updated) => {
    if (role !== 'ADMIN') return;
    setTransactions(prev => prev.map(t => t.id === updated.id ? updated : t));
    addNotification('Transaction updated successfully', 'success');
  };

  const exportTransactions = (format) => {
    const data = transactions;
    let content = '';
    let mimeType = '';
    let filename = `transactions_${new Date().toISOString().split('T')[0]}`;

    if (format === 'csv') {
      const headers = ['Date', 'Description', 'Category', 'Amount', 'Type'];
      const rows = data.map(t => [t.date, t.description, t.category, t.amount, t.type]);
      content = [headers, ...rows].map(e => e.join(",")).join("\n");
      mimeType = 'text/csv';
      filename += '.csv';
    } else {
      content = JSON.stringify(data, null, 2);
      mimeType = 'application/json';
      filename += '.json';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Derived State
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            t.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || t.category === categoryFilter;
      
      const matchesDate = (!dateRange.start || t.date >= dateRange.start) && 
                          (!dateRange.end || t.date <= dateRange.end);
                          
      return matchesSearch && matchesCategory && matchesDate;
    });
  }, [transactions, searchQuery, categoryFilter, dateRange]);

  const stats = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      totalBalance: income - expenses,
      totalIncome: income,
      totalExpenses: expenses,
    };
  }, [transactions]);

  const value = {
    transactions,
    filteredTransactions,
    isLoading,
    role,
    setRole,
    theme,
    toggleTheme: () => setTheme(prev => prev === 'dark' ? 'light' : 'dark'),
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    dateRange,
    setDateRange,
    stats,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    exportTransactions,
    notifications,
    addNotification,
    removeNotification: (id) => setNotifications(prev => prev.filter(n => n.id !== id))
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};
