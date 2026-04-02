import React, { useMemo } from 'react';
import { Lightbulb, TrendingUp, TrendingDown, Wallet, Target, Info, IndianRupee } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';

const InsightsPanel = () => {
  const { transactions, stats } = useDashboard();

  const insights = useMemo(() => {
    if (transactions.length === 0) return [];

    const result = [];
    
    // 1. Highest Spending Category
    const expenses = transactions.filter(t => t.type === 'expense');
    const categories = {};
    expenses.forEach(t => {
      categories[t.category] = (categories[t.category] || 0) + t.amount;
    });
    
    const sortedCategories = Object.entries(categories).sort((a, b) => b[1] - a[1]);
    if (sortedCategories.length > 0) {
      const [name, value] = sortedCategories[0];
      result.push({
        title: 'Top Expenditure',
        value: name,
        description: `You've spent ₹${value.toLocaleString('en-IN')} on ${name} this month.`,
        type: 'warning',
        icon: TrendingUp
      });
    }

    // 2. Savings Rate
    const savingsRate = stats.totalIncome > 0 
      ? ((stats.totalIncome - stats.totalExpenses) / stats.totalIncome * 100).toFixed(1)
      : 0;

    result.push({
      title: 'Savings Rate',
      value: `${savingsRate}%`,
      description: savingsRate > 20 
        ? "Excellent! You're following the 20% savings rule for financial stability." 
        : "Consider reducing non-essential spending to hit the 20% target.",
      type: savingsRate > 20 ? 'success' : 'info',
      icon: Wallet
    });

    // 3. Largest Transaction
    const largestTransaction = [...transactions].sort((a, b) => b.amount - a.amount)[0];
    if (largestTransaction) {
      result.push({
        title: 'Largest Movement',
        value: `₹${largestTransaction.amount.toLocaleString('en-IN')}`,
        description: `The single biggest entry was "${largestTransaction.description}".`,
        type: 'info',
        icon: Target
      });
    }

    return result;
  }, [transactions, stats]);

  return (
    <div className="insights-container animate-fade-in">
      <div className="insights-header">
        <Lightbulb className="text-warning" size={28} />
        <h2>Intelligence & Insights</h2>
      </div>

      <div className="insights-grid">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <div key={index} className={`insight-card glass-card ${insight.type}`}>
              <div className="insight-icon-wrapper">
                <Icon size={24} />
              </div>
              <div className="insight-content">
                <p className="insight-title text-muted">{insight.title}</p>
                <h3 className="insight-value">{insight.value}</h3>
                <p className="insight-description">{insight.description}</p>
              </div>
              <div className="insight-info-trigger">
                <Info size={16} className="text-muted" />
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .insights-container {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }
        
        .insights-header {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        
        .insights-header h2 {
          font-size: 1.6rem;
          font-weight: 800;
        }
        
        .insights-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 24px;
        }
        
        .insight-card {
          padding: 28px;
          display: flex;
          gap: 20px;
          position: relative;
          overflow: hidden;
          transition: transform var(--transition-fast), border-color var(--transition-fast);
        }
        
        .insight-card:hover {
          transform: translateY(-4px);
          border-color: var(--primary);
        }
        
        .insight-icon-wrapper {
          width: 60px;
          height: 60px;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          flex-shrink: 0;
        }
        
        .insight-card.success .insight-icon-wrapper { color: var(--success); border-color: rgba(16, 185, 129, 0.2); }
        .insight-card.warning .insight-icon-wrapper { color: var(--warning); border-color: rgba(245, 158, 11, 0.2); }
        .insight-card.info .insight-icon-wrapper { color: var(--primary); border-color: rgba(99, 102, 241, 0.2); }
        
        .insight-content {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        
        .insight-title {
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .insight-value {
          font-size: 1.6rem;
          font-weight: 800;
          letter-spacing: -0.5px;
        }
        
        .insight-description {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-top: 4px;
        }
        
        .insight-info-trigger {
          position: absolute;
          top: 20px;
          right: 20px;
        }
      `}</style>
    </div>
  );
};

export default InsightsPanel;
