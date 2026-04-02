import { useFinanceStore } from '../store';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell,
  BarChart, Bar
} from 'recharts';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#14b8a6'];

const SummaryCard = ({ title, value, subtitle, icon, colorClass }) => (
  <div className={`summary-card ${colorClass}`}>
    <div className="summary-card-icon">{icon}</div>
    <div className="summary-card-content">
      <p className="summary-card-title">{title}</p>
      <p className="summary-card-value">{value}</p>
      {subtitle && <p className="summary-card-subtitle">{subtitle}</p>}
    </div>
  </div>
);

const EmptyChart = ({ message }) => (
  <div className="empty-chart">
    <svg viewBox="0 0 64 64" fill="none" className="empty-chart-icon">
      <rect x="8" y="40" width="10" height="16" rx="2" fill="currentColor" opacity="0.3" />
      <rect x="22" y="28" width="10" height="28" rx="2" fill="currentColor" opacity="0.5" />
      <rect x="36" y="16" width="10" height="40" rx="2" fill="currentColor" opacity="0.7" />
      <rect x="50" y="24" width="10" height="32" rx="2" fill="currentColor" opacity="0.4" />
    </svg>
    <p>{message || 'No data available'}</p>
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="tooltip-label">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} style={{ color: entry.color }}>
            {entry.name}: ${Number(entry.value).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Dashboard = () => {
  const { getSummary, getBalanceTrend, getSpendingBreakdown, getMonthlyData } = useFinanceStore();
  const summary = getSummary();
  const balanceTrend = getBalanceTrend();
  const spendingBreakdown = getSpendingBreakdown();
  const monthlyData = getMonthlyData();

  const fmt = (n) => '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2 });

  return (
    <div className="dashboard">
      <div className="section-header">
        <h2 className="section-title">Dashboard Overview</h2>
        <p className="section-subtitle">Your financial summary at a glance</p>
      </div>

      <div className="summary-cards">
        <SummaryCard
          title="Total Balance"
          value={fmt(summary.totalBalance)}
          subtitle="Net across all time"
          colorClass="card-blue"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
            </svg>
          }
        />
        <SummaryCard
          title="Total Income"
          value={fmt(summary.income)}
          subtitle="All-time earnings"
          colorClass="card-green"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              <polyline points="17 6 23 6 23 12" />
            </svg>
          }
        />
        <SummaryCard
          title="Total Expenses"
          value={fmt(summary.expenses)}
          subtitle="All-time spending"
          colorClass="card-red"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
              <polyline points="17 18 23 18 23 12" />
            </svg>
          }
        />
        <SummaryCard
          title="Savings Rate"
          value={summary.savingsRate.toFixed(1) + '%'}
          subtitle="Income saved overall"
          colorClass="card-purple"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          }
        />
      </div>

      <div className="charts-grid">
        <div className="chart-card chart-wide">
          <div className="chart-header">
            <h3 className="chart-title">Balance Trend</h3>
            <span className="chart-badge">All-time</span>
          </div>
          {balanceTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={balanceTrend} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="balance" name="Balance" stroke="#6366f1" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: '#6366f1' }} />
              </LineChart>
            </ResponsiveContainer>
          ) : <EmptyChart message="No transactions yet" />}
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Spending Breakdown</h3>
            <span className="chart-badge">By Category</span>
          </div>
          {spendingBreakdown.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={spendingBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="amount"
                  >
                    {spendingBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val) => `$${val.toFixed(2)}`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pie-legend">
                {spendingBreakdown.map((entry, i) => (
                  <div key={i} className="pie-legend-item">
                    <span className="pie-legend-dot" style={{ background: COLORS[i % COLORS.length] }} />
                    <span className="pie-legend-label">{entry.category}</span>
                    <span className="pie-legend-value">${entry.amount.toFixed(0)}</span>
                  </div>
                ))}
              </div>
            </>
          ) : <EmptyChart message="No expense data" />}
        </div>

        <div className="chart-card chart-wide">
          <div className="chart-header">
            <h3 className="chart-title">Monthly Overview</h3>
            <span className="chart-badge">Last 6 months</span>
          </div>
          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={monthlyData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <EmptyChart message="Not enough monthly data" />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;