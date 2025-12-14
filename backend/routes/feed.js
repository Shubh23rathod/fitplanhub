const express = require('express');
const Plan = require('../models/Plan');
const Follow = require('../models/Follow');
const Subscription = require('../models/Subscription');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/feed
// @desc    Get personalized feed for user (plans from followed trainers + purchased plans)
// @access  Private (User only)
router.get('/', protect, authorize('user'), async (req, res) => {
  try {
    // Get all trainers the user follows
    const follows = await Follow.find({ follower: req.user._id });
    const trainerIds = follows.map(f => f.trainer);

    // Get all plans from followed trainers
    const plansFromFollowedTrainers = await Plan.find({
      trainer: { $in: trainerIds }
    })
      .populate('trainer', 'name email isCertified')
      .sort({ createdAt: -1 });

    // Get all user's subscriptions
    const subscriptions = await Subscription.find({
      user: req.user._id,
      status: 'active'
    }).populate('plan');

    const subscribedPlanIds = subscriptions
      .filter(sub => sub.expiryDate > new Date())
      .map(sub => sub.plan._id.toString());

    // Enrich plans with subscription status
    const feedItems = plansFromFollowedTrainers.map(plan => {
      const planObj = plan.toObject();
      planObj.isSubscribed = subscribedPlanIds.includes(plan._id.toString());
      return planObj;
    });

    res.json({
      success: true,
      count: feedItems.length,
      data: feedItems
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;

