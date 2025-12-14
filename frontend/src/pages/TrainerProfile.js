import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './TrainerProfile.css';

function TrainerProfile() {
  const { id } = useParams();
  const { user } = useAuth();
  const [trainerData, setTrainerData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchTrainerProfile();
  }, [id]);

  const fetchTrainerProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const response = await api.get(`/trainers/${id}`, { headers });
      setTrainerData(response.data.data);
    } catch (err) {
      setError('Failed to load trainer profile');
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    if (!user) {
      setError('Please login to follow trainers');
      return;
    }

    try {
      if (trainerData.isFollowing) {
        await api.delete(`/trainers/${id}/follow`);
        setSuccess('Unfollowed trainer successfully');
      } else {
        await api.post(`/trainers/${id}/follow`);
        setSuccess('Followed trainer successfully');
      }
      fetchTrainerProfile();
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed');
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  if (!trainerData) {
    return (
      <div className="container">
        <div className="error">Trainer not found</div>
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </div>
    );
  }

  const { trainer, plans, isFollowing } = trainerData;

  return (
    <div className="container">
      <div className="trainer-profile">
        <div className="profile-header">
          <div className="profile-info">
            <h1>{trainer.name}</h1>
            <p className="email">{trainer.email}</p>
            {trainer.isCertified && (
              <span className="certified-badge">✓ Certified Trainer</span>
            )}
          </div>
          {user && user.role === 'user' && user.id !== trainer._id && (
            <button
              onClick={handleFollow}
              className={`btn ${isFollowing ? 'btn-secondary' : 'btn-primary'}`}
            >
              {isFollowing ? 'Unfollow' : 'Follow'}
            </button>
          )}
        </div>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        <div className="trainer-plans">
          <h2>Plans by {trainer.name} ({plans.length})</h2>
          {plans.length === 0 ? (
            <div className="no-plans">
              <p>This trainer hasn't created any plans yet.</p>
            </div>
          ) : (
            <div className="plans-grid">
              {plans.map((plan) => (
                <div key={plan._id} className="plan-card">
                  <h3>{plan.title}</h3>
                  <p className="description">{plan.description}</p>
                  <div className="plan-info">
                    <span className="price">${plan.price}</span>
                    <span className="duration">{plan.duration} days</span>
                  </div>
                  <Link to={`/plans/${plan._id}`} className="btn btn-primary">
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="profile-actions">
          <Link to="/" className="btn btn-secondary">
            Back to Plans
          </Link>
        </div>
      </div>
    </div>
  );
}

export default TrainerProfile;

