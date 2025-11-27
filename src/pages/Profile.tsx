import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="profile-container">
      {/* Header */}
      <div className="page-header">
        <div className="header-content">
          <button onClick={() => navigate(-1)} className="back-btn">
            <span className="text-2xl">←</span>
          </button>
          <h1 className="header-title">Profile</h1>
        </div>
      </div>

      {/* Profile Info */}
      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {user?.name.charAt(0).toUpperCase()}
            </div>
            <div className="profile-info">
              <h2 className="text-2xl font-bold text-gray-800">{user?.name}</h2>
              <p className="text-gray-600">{user?.phoneNumber}</p>
            </div>
          </div>

          <div className="info-grid">
            <div className="info-row">
              <span className="info-label">Email</span>
              <span className="info-value">{user?.email}</span>
            </div>
            <div className="info-row">
              <span className="info-label">UPI ID</span>
              <span className="info-value">{user?.upiId}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Wallet Balance</span>
              <span className="info-value font-bold text-phonepe-purple">₹{user?.balance.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Menu Options */}
        <div className="menu-card">
          <button className="menu-item">
            <div className="menu-item-left">
              <span className="menu-icon">🔔</span>
              <span className="menu-label">Notifications</span>
            </div>
            <span className="menu-arrow">→</span>
          </button>
          <button className="menu-item">
            <div className="menu-item-left">
              <span className="menu-icon">🔒</span>
              <span className="menu-label">Privacy & Security</span>
            </div>
            <span className="menu-arrow">→</span>
          </button>
          <button className="menu-item">
            <div className="menu-item-left">
              <span className="menu-icon">💳</span>
              <span className="menu-label">Payment Methods</span>
            </div>
            <span className="menu-arrow">→</span>
          </button>
          <button className="menu-item">
            <div className="menu-item-left">
              <span className="menu-icon">❓</span>
              <span className="menu-label">Help & Support</span>
            </div>
            <span className="menu-arrow">→</span>
          </button>
          <button className="menu-item">
            <div className="menu-item-left">
              <span className="menu-icon">ℹ️</span>
              <span className="menu-label">About</span>
            </div>
            <span className="menu-arrow">→</span>
          </button>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="btn btn-danger"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
