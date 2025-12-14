import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './PlanDetails.css';

function PlanDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [plan, setPlan] = useState(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchPlan();
    if (user) {
      checkSubscription();
    }
  }, [id, user]);

  const fetchPlan = async () => {
    try {
      const response = await api.get(`/plans/${id}`);
      setPlan(response.data.data);
    } catch (err) {
      setError('Failed to load plan');
    } finally {
      setLoading(false);
    }
  };

  const checkSubscription = async () => {
    try {
      const response = await api.get(`/subscriptions/check/${id}`);
      setIsSubscribed(response.data.subscribed);
    } catch (err) {
      // User not subscribed
      setIsSubscribed(false);
    }
  };

  const handleSubscribe = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const response = await api.post('/subscriptions', { planId: id });
      setSuccess('Successfully subscribed to this plan!');
      setIsSubscribed(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Subscription failed');
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  if (!plan) {
    return (
      <div className="container">
        <div className="error">Plan not found</div>
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </div>
    );
  }

  const canViewFullDetails = user && isSubscribed;

  return (
    <div className="container">
      <div className="plan-details">
        <div className="plan-header">
          <h1>{plan.title}</h1>
          <Link to={`/trainers/${plan.trainer._id}`} className="trainer-link">
            By {plan.trainer.name}
          </Link>
        </div>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        <div className="plan-preview">
          <div className="preview-item">
            <span className="label">Price:</span>
            <span className="value price">${plan.price}</span>
          </div>
          <div className="preview-item">
            <span className="label">Duration:</span>
            <span className="value">{plan.duration} days</span>
          </div>
        </div>

        {canViewFullDetails ? (
          <div className="plan-full-details">
            <h2>Plan Description</h2>
            <p className="description">{plan.description}</p>
            <div className="subscription-badge">
              <span>✓ You are subscribed to this plan</span>
            </div>
          </div>
        ) : (
          <div className="plan-preview-details">
            <h2>Plan Description</h2>
            <p className="preview-text">
              Subscribe to view the full plan description and access all features.
            </p>
            {user ? (
              <button
                onClick={handleSubscribe}
                className="btn btn-success btn-large"
                disabled={isSubscribed}
              >
                {isSubscribed ? 'Already Subscribed' : 'Subscribe Now'}
              </button>
            ) : (
              <div>
                <p>Please login to subscribe to this plan.</p>
                <Link to="/login" className="btn btn-primary btn-large">
                  Login to Subscribe
                </Link>
              </div>
            )}
          </div>
        )}

        <div className="plan-actions">
          <Link to="/" className="btn btn-secondary">
            Back to Plans
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PlanDetails;

