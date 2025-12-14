import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import './LandingPage.css';

function LandingPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await api.get('/plans');
      setPlans(response.data.data);
    } catch (err) {
      setError('Failed to load plans');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <div className="landing-header">
        <h1>Welcome to FitPlanHub</h1>
        <p>Discover fitness plans from certified trainers</p>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="plans-grid">
        {plans.map((plan) => (
          <div key={plan._id} className="plan-card">
            <h3>{plan.title}</h3>
            <p className="trainer-name">By {plan.trainer?.name || 'Unknown'}</p>
            <p className="price">${plan.price}</p>
            <p className="duration">{plan.duration} days</p>
            <Link to={`/plans/${plan._id}`} className="btn btn-primary">
              View Details
            </Link>
          </div>
        ))}
      </div>

      {plans.length === 0 && (
        <div className="no-plans">
          <p>No fitness plans available yet. Be the first to create one!</p>
        </div>
      )}
    </div>
  );
}

export default LandingPage;

