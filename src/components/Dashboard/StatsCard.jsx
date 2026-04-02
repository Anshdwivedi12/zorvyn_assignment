import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, ArrowUpRight, ArrowDownRight, IndianRupee } from 'lucide-react';

const StatsCard = ({ title, amount, type, percentage, trend }) => {
  const isIncome = type === 'income';
  const isBalance = type === 'balance';
  
  const Icon = isBalance ? IndianRupee : (isIncome ? TrendingUp : TrendingDown);
  const TrendIcon = trend === 'up' ? ArrowUpRight : ArrowDownRight;

  return (
    <div className="stats-card glass-card animate-fade-in">
      <div className="card-header">
        <div className={`icon-wrapper ${type}`}>
          <Icon size={24} />
        </div>
        <div className={`trend-badge ${trend}`}>
          <TrendIcon size={14} />
          <span>{percentage}%</span>
        </div>
      </div>
      
      <div className="card-content">
        <p className="card-title text-muted">{title}</p>
        <h2 className="card-amount">
          ₹{amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
        </h2>
      </div>
      
      <div className="card-footer">
        <span className="text-muted">vs last month</span>
      </div>

      <style>{`
        .stats-card {
          padding: 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: transform var(--transition-fast), border-color var(--transition-fast);
        }
        
        .stats-card:hover {
          transform: translateY(-4px);
          border-color: var(--primary);
        }
        
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .icon-wrapper.balance { background: var(--primary-light); color: var(--primary); }
        .icon-wrapper.income { background: rgba(16, 185, 129, 0.1); color: var(--success); }
        .icon-wrapper.expense { background: rgba(239, 68, 68, 0.1); color: var(--danger); }
        
        .trend-badge {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 4px 8px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 500;
        }
        
        .trend-badge.up { background: rgba(16, 185, 129, 0.1); color: var(--success); }
        .trend-badge.down { background: rgba(239, 68, 68, 0.1); color: var(--danger); }
        
        .card-title {
          font-size: 0.9rem;
          font-weight: 500;
          margin-bottom: 4px;
        }
        
        .card-amount {
          font-size: 1.75rem;
          font-weight: 700;
          letter-spacing: -0.5px;
        }
        
        .card-footer {
          font-size: 0.8rem;
        }
      `}</style>
    </div>
  );
};

export default StatsCard;
