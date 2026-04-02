import { useState, useEffect } from 'react';
import { useFinanceStore } from '../store';
import './UserManagement.css';

const UserManagement = () => {
  const { role, currentUser } = useFinanceStore();
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    const allUsers = JSON.parse(localStorage.getItem('users') || '[]');
    setUsers(allUsers);
  };

  const handleEdit = (user) => {
    setEditingUser(user.email);
    setEditForm({ ...user });
  };

  const handleSaveEdit = () => {
    const allUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const updated = allUsers.map((u) =>
      u.email === editingUser ? { ...u, ...editForm } : u
    );
    localStorage.setItem('users', JSON.stringify(updated));

    if (currentUser && currentUser.email === editingUser) {
      const updatedCurrent = { ...currentUser, name: editForm.name, role: editForm.role };
      localStorage.setItem('currentUser', JSON.stringify(updatedCurrent));
    }

    loadUsers();
    setEditingUser(null);
    setEditForm({});
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
    setEditForm({});
  };

  const handleDelete = (email) => {
    const allUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const updated = allUsers.filter((u) => u.email !== email);
    localStorage.setItem('users', JSON.stringify(updated));
    setShowDeleteConfirm(null);
    loadUsers();
  };

  if (role !== 'admin') {
    return (
      <div className="access-denied">
        <h2>Access Denied</h2>
        <p>Only administrators can access user management. Your role is: <strong>{role}</strong></p>
      </div>
    );
  }

  return (
    <div className="user-management">
      <h2 className="section-title">User Management</h2>
      <p className="subtitle">Manage all users in the system (Admin only)</p>

      {users.length === 0 ? (
        <div className="no-users">
          <p>No users found in the system.</p>
        </div>
      ) : (
        <div className="users-table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.email}>
                  {editingUser === user.email ? (
                    <>
                      <td>
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) =>
                            setEditForm({ ...editForm, name: e.target.value })
                          }
                          className="edit-input"
                        />
                      </td>
                      <td>{user.email}</td>
                      <td>
                        <select
                          value={editForm.role}
                          onChange={(e) =>
                            setEditForm({ ...editForm, role: e.target.value })
                          }
                          className="edit-select"
                        >
                          <option value="viewer">Viewer</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td className="actions-cell">
                        <button
                          onClick={handleSaveEdit}
                          className="btn btn-save"
                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="btn btn-cancel"
                        >
                          Cancel
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span
                          className={`role-badge role-${user.role}`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="actions-cell">
                        <button
                          onClick={() => handleEdit(user)}
                          className="btn btn-edit"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setShowDeleteConfirm(user.email)}
                          className="btn btn-delete"
                        >
                          Delete
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showDeleteConfirm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Confirm Delete</h3>
            <p>
              Are you sure you want to delete this user? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                onClick={() => handleDelete(showDeleteConfirm)}
                className="btn btn-delete"
              >
                Delete
              </button>
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="btn btn-cancel"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
