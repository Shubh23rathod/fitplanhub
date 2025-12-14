const express = require('express');
const Subscription = require('../models/Subscription');
const Plan = require('../models/Plan');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/subscriptions
// @desc    Subscribe to a fitness plan (simulate payment)
// @access  Private (User only)
router.post('/', protect, authorize('user'), async (req, res) => {
  try {
    const { planId } = req.body;

    if (!planId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a plan ID'
      });
    }

    // Check if plan exists
    const plan = await Plan.findById(planId);
    if (!plan) {
      return res.status(404).json({
        success: false,
        message: 'Plan not found'
      });
    }

    // Check if already subscribed
    const existingSubscription = await Subscription.findOne({
      user: req.user._id,
      plan: planId
    });

    if (existingSubscription) {
      return res.status(400).json({
        success: false,
        message: 'You are already subscribed to this plan'
      });
    }

    // Calculate expiry date
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + plan.duration);

    // Create subscription (simulate payment - no real gateway)
    const subscription = await Subscription.create({
      user: req.user._id,
      plan: planId,
      expiryDate,
      status: 'active'
    });

    await subscription.populate('plan');
    await subscription.populate('user', 'name email');

    res.status(201).json({
      success: true,
      message: 'Subscription successful!',
      data: subscription
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/subscriptions/my-subscriptions
// @desc    Get all subscriptions of logged in user
// @access  Private (User only)
router.get('/my-subscriptions', protect, authorize('user'), async (req, res) => {
  try {
    const subscriptions = await Subscription.find({ user: req.user._id })
      .populate({
        path: 'plan',
        populate: {
          path: 'trainer',
          select: 'name email'
        }
      })
      .sort({ purchaseDate: -1 });

    // Check and update expired subscriptions
    const now = new Date();
    for (let sub of subscriptions) {
      if (sub.expiryDate < now && sub.status === 'active') {
        sub.status = 'expired';
        await sub.save();
      }
    }

    res.json({
      success: true,
      count: subscriptions.length,
      data: subscriptions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/subscriptions/check/:planId
// @desc    Check if user is subscribed to a plan
// @access  Private
router.get('/check/:planId', protect, async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      user: req.user._id,
      plan: req.params.planId,
      status: 'active'
    });

    if (subscription) {
      // Check if expired
      if (subscription.expiryDate < new Date()) {
        subscription.status = 'expired';
        await subscription.save();
        return res.json({
          success: true,
          subscribed: false,
          message: 'Subscription expired'
        });
      }

      return res.json({
        success: true,
        subscribed: true,
        data: subscription
      });
    }

    res.json({
      success: true,
      subscribed: false
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;

