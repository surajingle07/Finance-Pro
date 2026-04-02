import { useEffect } from 'react';
import { useFinanceStore } from '../store';

const RoleSelector = () => {
  const { role, currentUser, setRole } = useFinanceStore();

  useEffect(() => {
    if (currentUser) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find((u) => u.email === currentUser.email);
      if (user && user.role) {
        setRole(user.role);
      }
    }
  }, [currentUser, setRole]);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
      <span>Role:</span>
      <span className={`role-badge ${role}`}>{role}</span>
    </div>
  );
};

export default RoleSelector;