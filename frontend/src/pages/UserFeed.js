import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import './UserFeed.css';

function UserFeed() {
  const [feedItems, setFeedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFeed();
  }, []);

  const fetchFeed = async () => {
    try {
      const response = await api.get('/feed');
      setFeedItems(response.data.data);
    } catch (err) {
      setError('Failed to load feed');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <div className="feed-header">
        <h1>My Personalized Feed</h1>
        <p>Plans from trainers you follow</p>
      </div>

      {error && <div className="error">{error}</div>}

      {feedItems.length === 0 ? (
        <div className="no-feed">
          <p>Your feed is empty. Start following trainers to see their plans here!</p>
          <Link to="/" className="btn btn-primary">Browse All Plans</Link>
        </div>
      ) : (
        <div className="feed-grid">
          {feedItems.map((plan) => (
            <div key={plan._id} className="feed-card">
              <div className="feed-card-header">
                <h3>{plan.title}</h3>
                {plan.isSubscribed && (
                  <span className="subscribed-badge">Subscribed</span>
                )}
              </div>
              <p className="trainer-name">By {plan.trainer?.name || 'Unknown'}</p>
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
  );
}

export default UserFeed;

