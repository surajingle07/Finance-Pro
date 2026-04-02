import { useState } from 'react';
import { useFinanceStore } from '../store';

const CATEGORIES = ['Salary', 'Freelance', 'Bonus', 'Groceries', 'Utilities', 'Rent', 'Dining', 'Entertainment', 'Transportation', 'Shopping', 'Other'];

const EmptyState = ({ filtered }) => (
  <div className="empty-state">
    <svg viewBox="0 0 64 64" fill="none" className="empty-state-icon">
      <rect x="8" y="16" width="48" height="36" rx="4" stroke="currentColor" strokeWidth="2" />
      <path d="M8 24h48" stroke="currentColor" strokeWidth="2" />
      <path d="M20 36h8M20 42h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
    <h3>{filtered ? 'No matching transactions' : 'No transactions yet'}</h3>
    <p>{filtered ? 'Try adjusting your filters.' : 'Add your first transaction above.'}</p>
  </div>
);

const Transactions = () => {
  const { role, filters, setFilters, resetFilters, getFilteredTransactions, addTransaction, updateTransaction, deleteTransaction, exportCSV, exportJSON } = useFinanceStore();
  const transactions = getFilteredTransactions();
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newTransaction, setNewTransaction] = useState({ date: '', amount: '', category: 'Salary', type: 'income', description: '' });
  const [formError, setFormError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const isAdmin = role === 'admin';

  const validateForm = () => {
    if (!newTransaction.date) return 'Date is required.';
    if (!newTransaction.amount || isNaN(parseFloat(newTransaction.amount))) return 'Valid amount is required.';
    if (!newTransaction.category) return 'Category is required.';
    return '';
  };

  const handleAdd = () => {
    const err = validateForm();
    if (err) { setFormError(err); return; }
    const amount = parseFloat(newTransaction.amount);
    addTransaction({ ...newTransaction, amount: newTransaction.type === 'expense' ? -Math.abs(amount) : Math.abs(amount) });
    setNewTransaction({ date: '', amount: '', category: 'Salary', type: 'income', description: '' });
    setFormError('');
    setShowForm(false);
  };

  const handleEdit = (id) => {
    const transaction = getFilteredTransactions().find(t => t.id === id) ||
      useFinanceStore.getState().transactions.find(t => t.id === id);
    setEditing(id);
    setNewTransaction({ ...transaction, amount: Math.abs(transaction.amount).toString() });
    setShowForm(true);
    setFormError('');
  };

  const handleUpdate = () => {
    const err = validateForm();
    if (err) { setFormError(err); return; }
    const amount = parseFloat(newTransaction.amount);
    updateTransaction(editing, { ...newTransaction, amount: newTransaction.type === 'expense' ? -Math.abs(amount) : Math.abs(amount) });
    setEditing(null);
    setNewTransaction({ date: '', amount: '', category: 'Salary', type: 'income', description: '' });
    setShowForm(false);
    setFormError('');
  };

  const handleDelete = (id) => {
    deleteTransaction(id);
    setDeleteConfirm(null);
  };

  const handleCancelForm = () => {
    setEditing(null);
    setNewTransaction({ date: '', amount: '', category: 'Salary', type: 'income', description: '' });
    setShowForm(false);
    setFormError('');
  };

  const handleSort = (col) => {
    const isSame = filters.sortBy === col;
    setFilters({ ...filters, sortBy: col, sortOrder: isSame && filters.sortOrder === 'asc' ? 'desc' : 'asc' });
  };

  const SortIcon = ({ col }) => {
    if (filters.sortBy !== col) return <span className="sort-icon">↕</span>;
    return <span className="sort-icon active">{filters.sortOrder === 'asc' ? '↑' : '↓'}</span>;
  };

  const activeFiltersCount = [filters.category, filters.type, filters.search, filters.dateFrom, filters.dateTo]
    .filter(Boolean).length;

  return (
    <div className="transactions-page">
      <div className="section-header">
        <div>
          <h2 className="section-title">Transactions</h2>
          <p className="section-subtitle">{transactions.length} transaction{transactions.length !== 1 ? 's' : ''} {activeFiltersCount > 0 ? `(filtered)` : ''}</p>
        </div>
        <div className="transactions-actions">
          {isAdmin && (
            <button className="btn btn-primary" onClick={() => { setEditing(null); setShowForm(!showForm); }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16">
                <path d="M12 5v14M5 12h14" />
              </svg>
              {showForm && !editing ? 'Cancel' : 'Add Transaction'}
            </button>
          )}
          <div className="export-group">
            <button className="btn btn-outline" onClick={exportCSV} title="Export as CSV">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              CSV
            </button>
            <button className="btn btn-outline" onClick={exportJSON} title="Export as JSON">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              JSON
            </button>
          </div>
        </div>
      </div>

      {isAdmin && showForm && (
        <div className="form-card">
          <h3 className="form-card-title">{editing ? 'Edit Transaction' : 'New Transaction'}</h3>
          {formError && <div className="form-error-banner">{formError}</div>}
          <div className="form-grid">
            <div className="form-field">
              <label>Date</label>
              <input type="date" value={newTransaction.date}
                onChange={(e) => setNewTransaction({ ...newTransaction, date: e.target.value })} className="field-input" />
            </div>
            <div className="form-field">
              <label>Type</label>
              <select value={newTransaction.type}
                onChange={(e) => setNewTransaction({ ...newTransaction, type: e.target.value })} className="field-input">
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
            <div className="form-field">
              <label>Category</label>
              <select value={newTransaction.category}
                onChange={(e) => setNewTransaction({ ...newTransaction, category: e.target.value })} className="field-input">
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label>Amount ($)</label>
              <input type="number" placeholder="0.00" min="0" step="0.01" value={newTransaction.amount}
                onChange={(e) => setNewTransaction({ ...newTransaction, amount: e.target.value })} className="field-input" />
            </div>
            <div className="form-field form-field-wide">
              <label>Description</label>
              <input type="text" placeholder="Optional note..." value={newTransaction.description || ''}
                onChange={(e) => setNewTransaction({ ...newTransaction, description: e.target.value })} className="field-input" />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn btn-primary" onClick={editing ? handleUpdate : handleAdd}>
              {editing ? 'Update Transaction' : 'Add Transaction'}
            </button>
            <button className="btn btn-ghost" onClick={handleCancelForm}>Cancel</button>
          </div>
        </div>
      )}

      <div className="filters-card">
        <div className="filters-row">
          <div className="filter-field">
            <label>Search</label>
            <div className="input-with-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              <input type="text" placeholder="Search transactions..." value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })} className="field-input" />
            </div>
          </div>
          <div className="filter-field">
            <label>Type</label>
            <select value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })} className="field-input">
              <option value="">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div className="filter-field">
            <label>Category</label>
            <select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })} className="field-input">
              <option value="">All Categories</option>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="filter-field">
            <label>From Date</label>
            <input type="date" value={filters.dateFrom}
              onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })} className="field-input" />
          </div>
          <div className="filter-field">
            <label>To Date</label>
            <input type="date" value={filters.dateTo}
              onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })} className="field-input" />
          </div>
          {activeFiltersCount > 0 && (
            <button className="btn btn-ghost reset-btn" onClick={resetFilters}>
              Clear Filters ({activeFiltersCount})
            </button>
          )}
        </div>
      </div>

      {deleteConfirm && (
        <div className="confirm-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="confirm-dialog" onClick={e => e.stopPropagation()}>
            <h3>Delete Transaction?</h3>
            <p>This action cannot be undone.</p>
            <div className="confirm-actions">
              <button className="btn btn-danger" onClick={() => handleDelete(deleteConfirm)}>Delete</button>
              <button className="btn btn-ghost" onClick={() => setDeleteConfirm(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div className="table-card">
        {transactions.length === 0 ? (
          <EmptyState filtered={activeFiltersCount > 0} />
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th onClick={() => handleSort('date')}>
                    <span className="th-content">Date <SortIcon col="date" /></span>
                  </th>
                  <th onClick={() => handleSort('category')}>
                    <span className="th-content">Category <SortIcon col="category" /></span>
                  </th>
                  <th>Description</th>
                  <th>Type</th>
                  <th onClick={() => handleSort('amount')}>
                    <span className="th-content">Amount <SortIcon col="amount" /></span>
                  </th>
                  {isAdmin && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {transactions.map(t => (
                  <tr key={t.id} className="table-row">
                    <td className="td-date">{t.date}</td>
                    <td>
                      <span className="category-badge">{t.category}</span>
                    </td>
                    <td className="td-desc">{t.description || '—'}</td>
                    <td>
                      <span className={`type-badge ${t.type}`}>{t.type}</span>
                    </td>
                    <td className={`td-amount ${t.type}`}>
                      {t.type === 'income' ? '+' : ''}${Math.abs(t.amount).toFixed(2)}
                    </td>
                    {isAdmin && (
                      <td className="td-actions">
                        <button className="btn-icon edit" onClick={() => handleEdit(t.id)} title="Edit">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>
                        <button className="btn-icon delete" onClick={() => setDeleteConfirm(t.id)} title="Delete">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                            <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" />
                            <path d="M10 11v6M14 11v6" /><path d="M9 6V4h6v2" />
                          </svg>
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions;