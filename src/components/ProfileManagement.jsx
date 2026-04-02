import { useState, useEffect } from 'react';
import { useFinanceStore } from '../store';
import './UserManagement.css';

const ProfileManagement = () => {
  const { currentUser, role } = useFinanceStore();
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadProfile();
  }, [currentUser]);

  const loadProfile = () => {
    if (currentUser) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find((u) => u.email === currentUser.email);
      if (user) {
        setProfile(user);
        setEditForm({ name: user.name });
      }
    }
  };

  const handleEditProfile = () => {
    setIsEditing(true);
    setEditForm({ name: profile.name });
  };

  const handleSaveProfile = () => {
    if (!editForm.name.trim()) {
      setMessage('Name cannot be empty');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updated = users.map((u) =>
      u.email === currentUser.email ? { ...u, name: editForm.name } : u
    );
    localStorage.setItem('users', JSON.stringify(updated));

    const updatedCurrent = { ...currentUser, name: editForm.name };
    localStorage.setItem('currentUser', JSON.stringify(updatedCurrent));

    setProfile({ ...profile, name: editForm.name });
    setIsEditing(false);
    setMessage('Profile updated successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleChangePassword = () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setMessage('New passwords do not match');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u) => u.email === currentUser.email);

    if (user.password !== passwordForm.currentPassword) {
      setMessage('Current password is incorrect');
      return;
    }

    const updated = users.map((u) =>
      u.email === currentUser.email
        ? { ...u, password: passwordForm.newPassword }
        : u
    );
    localStorage.setItem('users', JSON.stringify(updated));

    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    setShowPasswordChange(false);
    setMessage('Password changed successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  if (!profile) {
    return <div className="loading">Loading profile...</div>;
  }

  return (
    <div className="profile-management">
      <h2 className="section-title">My Profile</h2>
      <p className="subtitle">Manage your account information</p>

      {message && <div className="message-banner">{message}</div>}

      <div className="profile-card">
        <div className="profile-section">
          <h3>Account Information</h3>
          <div className="profile-info">
            <div className="info-group">
              <label>Email</label>
              <p className="info-value">{profile.email}</p>
            </div>

            <div className="info-group">
              <label>Role</label>
              <p className="info-value">
                <span className={`role-badge role-${profile.role}`}>
                  {profile.role}
                </span>
              </p>
            </div>

            <div className="info-group">
              <label>Name</label>
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm({ ...editForm, name: e.target.value })
                  }
                  className="edit-input"
                />
              ) : (
                <p className="info-value">{profile.name}</p>
              )}
            </div>
          </div>

          <div className="profile-actions">
            {isEditing ? (
              <>
                <button
                  onClick={handleSaveProfile}
                  className="btn btn-save"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="btn btn-cancel"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={handleEditProfile}
                className="btn btn-edit"
              >
                Edit Name
              </button>
            )}
          </div>
        </div>

        <div className="profile-section">
          <h3>Security</h3>
          {showPasswordChange ? (
            <div className="password-form">
              <div className="form-group">
                <label>Current Password</label>
                <input
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) =>
                    setPasswordForm({
                      ...passwordForm,
                      currentPassword: e.target.value,
                    })
                  }
                  className="form-input"
                  placeholder="Enter your current password"
                />
              </div>

              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) =>
                    setPasswordForm({
                      ...passwordForm,
                      newPassword: e.target.value,
                    })
                  }
                  className="form-input"
                  placeholder="Enter your new password"
                />
              </div>

              <div className="form-group">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) =>
                    setPasswordForm({
                      ...passwordForm,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="form-input"
                  placeholder="Confirm your new password"
                />
              </div>

              <div className="form-actions">
                <button
                  onClick={handleChangePassword}
                  className="btn btn-save"
                >
                  Change Password
                </button>
                <button
                  onClick={() => setShowPasswordChange(false)}
                  className="btn btn-cancel"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowPasswordChange(true)}
              className="btn btn-secondary"
            >
              Change Password
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileManagement;
