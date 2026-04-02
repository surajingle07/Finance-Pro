import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const mockTransactions = [
  { id: 1, date: '2025-11-01', amount: 5000, category: 'Salary', type: 'income', description: 'Monthly salary' },
  { id: 2, date: '2025-11-03', amount: -200, category: 'Groceries', type: 'expense', description: 'Weekly groceries' },
  { id: 3, date: '2025-11-05', amount: -100, category: 'Utilities', type: 'expense', description: 'Electricity bill' },
  { id: 4, date: '2025-11-08', amount: 1000, category: 'Freelance', type: 'income', description: 'Web design project' },
  { id: 5, date: '2025-11-10', amount: -50, category: 'Entertainment', type: 'expense', description: 'Netflix subscription' },
  { id: 6, date: '2025-11-12', amount: -300, category: 'Rent', type: 'expense', description: 'Monthly rent share' },
  { id: 7, date: '2025-11-14', amount: -150, category: 'Dining', type: 'expense', description: 'Restaurant dinner' },
  { id: 8, date: '2025-11-18', amount: 2000, category: 'Bonus', type: 'income', description: 'Performance bonus' },
  { id: 9, date: '2025-11-20', amount: -80, category: 'Transportation', type: 'expense', description: 'Bus & cab rides' },
  { id: 10, date: '2025-11-22', amount: -250, category: 'Shopping', type: 'expense', description: 'Clothing & accessories' },
  { id: 11, date: '2025-12-01', amount: 5000, category: 'Salary', type: 'income', description: 'Monthly salary' },
  { id: 12, date: '2025-12-03', amount: -180, category: 'Groceries', type: 'expense', description: 'Weekly groceries' },
  { id: 13, date: '2025-12-06', amount: -120, category: 'Utilities', type: 'expense', description: 'Water & electricity' },
  { id: 14, date: '2025-12-10', amount: -300, category: 'Rent', type: 'expense', description: 'Monthly rent' },
  { id: 15, date: '2025-12-12', amount: -200, category: 'Shopping', type: 'expense', description: 'Holiday shopping' },
  { id: 16, date: '2025-12-15', amount: 800, category: 'Freelance', type: 'income', description: 'Side project payment' },
  { id: 17, date: '2025-12-18', amount: -90, category: 'Dining', type: 'expense', description: 'Lunch meetings' },
  { id: 18, date: '2025-12-20', amount: -60, category: 'Entertainment', type: 'expense', description: 'Movie tickets' },
  { id: 19, date: '2026-01-01', amount: 5000, category: 'Salary', type: 'income', description: 'Monthly salary' },
  { id: 20, date: '2026-01-05', amount: -220, category: 'Groceries', type: 'expense', description: 'Weekly groceries' },
  { id: 21, date: '2026-01-07', amount: -110, category: 'Utilities', type: 'expense', description: 'Electricity' },
  { id: 22, date: '2026-01-10', amount: -300, category: 'Rent', type: 'expense', description: 'Monthly rent' },
  { id: 23, date: '2026-01-15', amount: 1200, category: 'Freelance', type: 'income', description: 'App development' },
  { id: 24, date: '2026-01-18', amount: -75, category: 'Transportation', type: 'expense', description: 'Monthly pass' },
  { id: 25, date: '2026-01-22', amount: -160, category: 'Dining', type: 'expense', description: 'Team lunch' },
  { id: 26, date: '2026-02-01', amount: 5000, category: 'Salary', type: 'income', description: 'Monthly salary' },
  { id: 27, date: '2026-02-03', amount: -190, category: 'Groceries', type: 'expense', description: 'Weekly groceries' },
  { id: 28, date: '2026-02-06', amount: -300, category: 'Rent', type: 'expense', description: 'Monthly rent' },
  { id: 29, date: '2026-02-12', amount: -140, category: 'Shopping', type: 'expense', description: 'Valentine gifts' },
  { id: 30, date: '2026-02-15', amount: 600, category: 'Freelance', type: 'income', description: 'Logo design' },
  { id: 31, date: '2026-03-01', amount: 5500, category: 'Salary', type: 'income', description: 'Salary + increment' },
  { id: 32, date: '2026-03-04', amount: -170, category: 'Groceries', type: 'expense', description: 'Weekly groceries' },
  { id: 33, date: '2026-03-08', amount: -300, category: 'Rent', type: 'expense', description: 'Monthly rent' },
  { id: 34, date: '2026-03-12', amount: -95, category: 'Utilities', type: 'expense', description: 'Internet bill' },
  { id: 35, date: '2026-03-15', amount: 900, category: 'Freelance', type: 'income', description: 'Consulting' },
  { id: 36, date: '2026-03-20', amount: -120, category: 'Dining', type: 'expense', description: 'Birthday dinner' },
  { id: 37, date: '2026-04-01', amount: 5500, category: 'Salary', type: 'income', description: 'Monthly salary' },
  { id: 38, date: '2026-04-02', amount: -210, category: 'Groceries', type: 'expense', description: 'Weekly groceries' },
];

export const useFinanceStore = create(
  persist(
    (set, get) => ({
      transactions: mockTransactions,
      role: 'viewer',
      currentUser: null,
      darkMode: false,
      filters: {
        category: '',
        type: '',
        search: '',
        dateFrom: '',
        dateTo: '',
        sortBy: 'date',
        sortOrder: 'desc',
      },

      setDarkMode: (val) => set({ darkMode: val }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

      setRole: (role) => {
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
        if (currentUser && currentUser.email) {
          const users = JSON.parse(localStorage.getItem('users') || '[]');
          const user = users.find((u) => u.email === currentUser.email);
          if (user) {
            set({ role: user.role });
            return;
          }
        }
        set({ role });
      },
      setCurrentUser: (user) => set({ currentUser: user }),
      isAdmin: () => {
        const { role, currentUser } = get();
        return role === 'admin' || (currentUser && JSON.parse(localStorage.getItem('users') || '[]').find((u) => u.email === currentUser.email)?.role === 'admin');
      },
      getAccessibleUsers: () => {
        const { role, currentUser } = get();
        const allUsers = JSON.parse(localStorage.getItem('users') || '[]').map(u => ({ ...u, password: undefined }));
        if (role === 'admin') return allUsers;
        if (role === 'viewer' && currentUser) return allUsers.filter((u) => u.email === currentUser.email);
        return [];
      },
      getUsers: () => JSON.parse(localStorage.getItem('users') || '[]'),
      deleteUser: (email) => {
        const { role } = get();
        if (role !== 'admin') return false;
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        localStorage.setItem('users', JSON.stringify(users.filter((u) => u.email !== email)));
        return true;
      },
      updateUser: (email, updatedFields) => {
        const { role, currentUser } = get();
        if (role !== 'admin' && (!currentUser || currentUser.email !== email)) return false;
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const updated = users.map((u) => u.email === email ? { ...u, ...updatedFields } : u);
        localStorage.setItem('users', JSON.stringify(updated));
        if (currentUser && currentUser.email === email) {
          const newCurrent = { ...currentUser, ...updatedFields };
          localStorage.setItem('currentUser', JSON.stringify(newCurrent));
          set({ currentUser: newCurrent, role: updatedFields.role || get().role });
        }
        return true;
      },

      addTransaction: (transaction) => set((state) => ({
        transactions: [...state.transactions, { ...transaction, id: Date.now() }]
      })),
      updateTransaction: (id, updatedTransaction) => set((state) => ({
        transactions: state.transactions.map(t => t.id === id ? { ...t, ...updatedTransaction } : t)
      })),
      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter(t => t.id !== id)
      })),

      setFilters: (filters) => set({ filters }),
      resetFilters: () => set({
        filters: { category: '', type: '', search: '', dateFrom: '', dateTo: '', sortBy: 'date', sortOrder: 'desc' }
      }),

      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        let result = transactions.filter(t => {
          const matchesCategory = !filters.category || t.category.toLowerCase().includes(filters.category.toLowerCase());
          const matchesType = !filters.type || t.type === filters.type;
          const matchesSearch = !filters.search ||
            t.category.toLowerCase().includes(filters.search.toLowerCase()) ||
            (t.description || '').toLowerCase().includes(filters.search.toLowerCase()) ||
            Math.abs(t.amount).toString().includes(filters.search);
          const matchesDateFrom = !filters.dateFrom || new Date(t.date) >= new Date(filters.dateFrom);
          const matchesDateTo = !filters.dateTo || new Date(t.date) <= new Date(filters.dateTo);
          return matchesCategory && matchesType && matchesSearch && matchesDateFrom && matchesDateTo;
        });

        const { sortBy = 'date', sortOrder = 'desc' } = filters;
        result.sort((a, b) => {
          let valA, valB;
          if (sortBy === 'date') { valA = new Date(a.date); valB = new Date(b.date); }
          else if (sortBy === 'amount') { valA = Math.abs(a.amount); valB = Math.abs(b.amount); }
          else if (sortBy === 'category') { valA = a.category.toLowerCase(); valB = b.category.toLowerCase(); }
          else { valA = a[sortBy]; valB = b[sortBy]; }
          if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
          if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
          return 0;
        });
        return result;
      },

      getSummary: () => {
        const { transactions } = get();
        const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
        const expenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + Math.abs(t.amount), 0);
        const totalBalance = income - expenses;
        const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;
        return { totalBalance, income, expenses, savingsRate };
      },

      getBalanceTrend: () => {
        const { transactions } = get();
        const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
        let balance = 0;
        return sorted.map(t => {
          balance += t.amount;
          return { date: t.date, balance: parseFloat(balance.toFixed(2)) };
        });
      },

      getMonthlyData: () => {
        const { transactions } = get();
        const monthly = {};
        transactions.forEach(t => {
          const key = t.date.slice(0, 7);
          if (!monthly[key]) monthly[key] = { month: key, income: 0, expenses: 0 };
          if (t.type === 'income') monthly[key].income += t.amount;
          else monthly[key].expenses += Math.abs(t.amount);
        });
        return Object.values(monthly).sort((a, b) => a.month.localeCompare(b.month)).slice(-6);
      },

      getSpendingBreakdown: () => {
        const { transactions } = get();
        const expenses = transactions.filter(t => t.type === 'expense');
        const categories = {};
        expenses.forEach(t => {
          categories[t.category] = (categories[t.category] || 0) + Math.abs(t.amount);
        });
        return Object.entries(categories)
          .map(([category, amount]) => ({ category, amount: parseFloat(amount.toFixed(2)) }))
          .sort((a, b) => b.amount - a.amount);
      },

      getInsights: () => {
        const { transactions } = get();
        const expenses = transactions.filter(t => t.type === 'expense');
        const income = transactions.filter(t => t.type === 'income');

        const categories = {};
        expenses.forEach(t => {
          categories[t.category] = (categories[t.category] || 0) + Math.abs(t.amount);
        });
        const highestCategory = Object.entries(categories).reduce((max, [cat, amt]) =>
          amt > max.amount ? { category: cat, amount: amt } : max, { category: '', amount: 0 });

        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();
        const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        const lastYear = currentMonth === 0 ? currentYear - 1 : currentYear;

        const thisMonthExpenses = expenses.filter(t => {
          const d = new Date(t.date);
          return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
        }).reduce((sum, t) => sum + Math.abs(t.amount), 0);

        const lastMonthExpenses = expenses.filter(t => {
          const d = new Date(t.date);
          return d.getMonth() === lastMonth && d.getFullYear() === lastYear;
        }).reduce((sum, t) => sum + Math.abs(t.amount), 0);

        const thisMonthIncome = income.filter(t => {
          const d = new Date(t.date);
          return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
        }).reduce((sum, t) => sum + t.amount, 0);

        const avgMonthlyExpense = (() => {
          const monthGroups = {};
          expenses.forEach(t => {
            const key = t.date.slice(0, 7);
            monthGroups[key] = (monthGroups[key] || 0) + Math.abs(t.amount);
          });
          const vals = Object.values(monthGroups);
          return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
        })();

        const topCategories = Object.entries(categories)
          .map(([cat, amt]) => ({ category: cat, amount: amt }))
          .sort((a, b) => b.amount - a.amount)
          .slice(0, 3);

        const savingsRate = thisMonthIncome > 0 ? ((thisMonthIncome - thisMonthExpenses) / thisMonthIncome) * 100 : 0;
        const spendingChange = lastMonthExpenses > 0 ? ((thisMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100 : 0;

        return {
          highestSpendingCategory: highestCategory,
          monthlyComparison: { thisMonth: thisMonthExpenses, lastMonth: lastMonthExpenses },
          thisMonthIncome,
          avgMonthlyExpense,
          topCategories,
          savingsRate,
          spendingChange,
        };
      },

      exportCSV: () => {
        const { transactions } = get();
        const headers = ['ID', 'Date', 'Amount', 'Category', 'Type', 'Description'];
        const rows = transactions.map(t =>
          [t.id, t.date, t.amount, t.category, t.type, t.description || ''].join(',')
        );
        const csv = [headers.join(','), ...rows].join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'transactions.csv';
        a.click();
        URL.revokeObjectURL(url);
      },

      exportJSON: () => {
        const { transactions } = get();
        const blob = new Blob([JSON.stringify(transactions, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'transactions.json';
        a.click();
        URL.revokeObjectURL(url);
      },
    }),
    {
      name: 'finance-store',
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        currentUser: state.currentUser,
        darkMode: state.darkMode,
      }),
    }
  )
);