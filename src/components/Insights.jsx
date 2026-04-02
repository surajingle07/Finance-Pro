import { useFinanceStore } from '../store';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const InsightCard = ({ title, children, colorClass, icon }) => (
  <div className={`insight-card ${colorClass}`}>
    <div className="insight-card-header">
      <div className="insight-icon">{icon}</div>
      <h3 className="insight-card-title">{title}</h3>
    </div>
    <div className="insight-card-body">{children}</div>
  </div>
);

const Insights = () => {
  const { getInsights, getMonthlyData, getSpendingBreakdown } = useFinanceStore();
  const insights = getInsights();
  const monthlyData = getMonthlyData();
  const spendingBreakdown = getSpendingBreakdown();

  const spendingChange = insights.spendingChange;
  const spendingTrend = spendingChange > 0 ? 'up' : spendingChange < 0 ? 'down' : 'same';

  return (
    <div className="insights-page">
      <div className="section-header">
        <h2 className="section-title">Financial Insights</h2>
        <p className="section-subtitle">Smart analysis of your spending patterns</p>
      </div>

      <div className="insights-grid">
        <InsightCard
          title="Highest Spending Category"
          colorClass="insight-indigo"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
          }
        >
          {insights.highestSpendingCategory.category ? (
            <>
              <p className="insight-big-value">{insights.highestSpendingCategory.category}</p>
              <p className="insight-value">${insights.highestSpendingCategory.amount.toFixed(2)} total spent</p>
              <p className="insight-note">This is where most of your money goes.</p>
            </>
          ) : <p className="insight-empty">No expense data available.</p>}
        </InsightCard>

        <InsightCard
          title="Monthly Spending Trend"
          colorClass={spendingTrend === 'up' ? 'insight-red' : 'insight-green'}
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {spendingTrend === 'up'
                ? <><polyline points="23 18 13.5 8.5 8.5 13.5 1 6" /><polyline points="17 6 23 6 23 12" /></>
                : <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 18 23 18 23 12" /></>
              }
            </svg>
          }
        >
          <div className="comparison-row">
            <div className="comparison-col">
              <span className="comparison-label">This Month</span>
              <span className="comparison-value">${insights.monthlyComparison.thisMonth.toFixed(2)}</span>
            </div>
            <div className="comparison-divider" />
            <div className="comparison-col">
              <span className="comparison-label">Last Month</span>
              <span className="comparison-value">${insights.monthlyComparison.lastMonth.toFixed(2)}</span>
            </div>
          </div>
          <p className={`insight-note ${spendingTrend === 'up' ? 'text-red' : 'text-green'}`}>
            {spendingTrend === 'same' ? 'Spending unchanged month-over-month.'
              : `Spending ${spendingTrend === 'up' ? 'increased' : 'decreased'} by ${Math.abs(spendingChange).toFixed(1)}% vs last month.`}
          </p>
        </InsightCard>

        <InsightCard
          title="Savings Rate (This Month)"
          colorClass="insight-purple"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
            </svg>
          }
        >
          <p className="insight-big-value">{insights.savingsRate.toFixed(1)}%</p>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${Math.min(Math.max(insights.savingsRate, 0), 100)}%` }} />
          </div>
          <p className="insight-note">
            {insights.savingsRate >= 20 ? '✅ Great! You\'re saving 20%+ this month.'
              : insights.savingsRate >= 0 ? '⚠️ Try to save at least 20% of your income.'
                : '🔴 You\'re spending more than you earn this month.'}
          </p>
        </InsightCard>

        <InsightCard
          title="Average Monthly Expense"
          colorClass="insight-amber"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          }
        >
          <p className="insight-big-value">${insights.avgMonthlyExpense.toFixed(2)}</p>
          <p className="insight-note">Average monthly spending across all recorded months.</p>
          {insights.monthlyComparison.thisMonth > 0 && (
            <p className={`insight-note ${insights.monthlyComparison.thisMonth > insights.avgMonthlyExpense ? 'text-red' : 'text-green'}`}>
              This month is {insights.monthlyComparison.thisMonth > insights.avgMonthlyExpense ? 'above' : 'below'} average
              by ${Math.abs(insights.monthlyComparison.thisMonth - insights.avgMonthlyExpense).toFixed(2)}.
            </p>
          )}
        </InsightCard>
      </div>

      <div className="insights-bottom-grid">
        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Income vs Expenses</h3>
            <span className="chart-badge">Monthly</span>
          </div>
          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={monthlyData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false} tickFormatter={v => `$${v}`} />
                <Tooltip formatter={(val) => `$${val.toFixed(2)}`} />
                <Legend />
                <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <p className="insight-empty">No monthly data available.</p>}
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Top Spending Categories</h3>
            <span className="chart-badge">All-time</span>
          </div>
          {spendingBreakdown.length > 0 ? (
            <div className="category-bars">
              {spendingBreakdown.slice(0, 5).map((item, i) => {
                const max = spendingBreakdown[0].amount;
                const pct = (item.amount / max) * 100;
                return (
                  <div key={i} className="cat-bar-row">
                    <span className="cat-bar-label">{item.category}</span>
                    <div className="cat-bar-track">
                      <div className="cat-bar-fill" style={{ width: `${pct}%`, background: COLORS[i % COLORS.length] }} />
                    </div>
                    <span className="cat-bar-value">${item.amount.toFixed(0)}</span>
                  </div>
                );
              })}
            </div>
          ) : <p className="insight-empty">No spending data available.</p>}
        </div>
      </div>
    </div>
  );
};

export default Insights;