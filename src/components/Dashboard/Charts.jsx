import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useDashboard } from '../../context/DashboardContext';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const Charts = () => {
  const { transactions } = useDashboard();

  // Prepare Balance Data (Last 7 days)
  const balanceData = useMemo(() => {
    const dates = [...new Set(transactions.map(t => t.date))].sort();
    let currentBalance = 0;
    return dates.map(date => {
      const dailyTransactions = transactions.filter(t => t.date === date);
      const dayNet = dailyTransactions.reduce((acc, t) => 
        t.type === 'income' ? acc + t.amount : acc - t.amount, 0
      );
      currentBalance += dayNet;
      return { 
        date: new Date(date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }), 
        balance: currentBalance 
      };
    });
  }, [transactions]);

  // Prepare Category Data
  const categoryData = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const categories = {};
    expenses.forEach(t => {
      categories[t.category] = (categories[t.category] || 0) + t.amount;
    });
    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  return (
    <div className="charts-container animate-fade-in">
      <div className="chart-card glass-card balance-chart">
        <h3 className="chart-title">Balance Trend</h3>
        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={balanceData}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <XAxis 
                dataKey="date" 
                stroke="var(--text-muted)" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
              />
              <YAxis 
                stroke="var(--text-muted)" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                tickFormatter={(val) => `₹${val >= 1000 ? (val/1000) + 'k' : val}`}
              />
              <Tooltip 
                formatter={(val) => [`₹${val.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, 'Balance']}
                contentStyle={{ 
                  backgroundColor: 'var(--bg-card)', 
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  color: 'var(--text-primary)',
                  backdropFilter: 'blur(8px)'
                }} 
              />
              <Area 
                type="monotone" 
                dataKey="balance" 
                stroke="var(--primary)" 
                fillOpacity={1} 
                fill="url(#colorBalance)" 
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-card glass-card category-chart">
        <h3 className="chart-title">Spending Breakdown</h3>
        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(val) => `₹${val.toLocaleString('en-IN')}`}
                contentStyle={{ 
                  backgroundColor: 'var(--bg-card)', 
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  color: 'var(--text-primary)',
                  backdropFilter: 'blur(8px)'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="legend">
            {categoryData.map((entry, index) => (
              <div key={entry.name} className="legend-item">
                <span className="dot" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                <span className="name">{entry.name}</span>
                <span className="value">₹{entry.value.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .charts-container {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 20px;
          margin-top: 20px;
        }
        
        .chart-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .chart-title {
          font-size: 1.1rem;
          font-weight: 700;
        }
        
        .chart-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          gap: 20px;
        }
        
        .category-chart .chart-wrapper {
          flex-direction: column;
        }
        
        .legend {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          justify-content: center;
          width: 100%;
          margin-top: 10px;
        }
        
        .legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          color: var(--text-secondary);
        }
        
        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
        
        .legend-item .value {
          font-weight: 600;
          color: var(--text-primary);
        }

        @media (max-width: 1024px) {
          .charts-container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Charts;
