const express = require('express');
const User = require('../models/User');
const Plan = require('../models/Plan');
const Follow = require('../models/Follow');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/trainers
// @desc    Get all trainers
// @access  Public
router.get('/', async (req, res) => {
  try {
    const trainers = await User.find({ role: 'trainer' })
      .select('name email isCertified createdAt');

    res.json({
      success: true,
      count: trainers.length,
      data: trainers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/trainers/:id
// @desc    Get trainer profile with plans
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const trainer = await User.findById(req.params.id)
      .select('name email isCertified createdAt');

    if (!trainer || trainer.role !== 'trainer') {
      return res.status(404).json({
        success: false,
        message: 'Trainer not found'
      });
    }

    const plans = await Plan.find({ trainer: trainer._id })
      .sort({ createdAt: -1 });

    // Check if current user follows this trainer
    let isFollowing = false;
    if (req.headers.authorization) {
      try {
        const FollowModel = require('../models/Follow');
        const jwt = require('jsonwebtoken');
        const token = req.headers.authorization.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const follow = await FollowModel.findOne({
          follower: decoded.id,
          trainer: trainer._id
        });
        isFollowing = !!follow;
      } catch (error) {
        // User not authenticated or invalid token
      }
    }

    res.json({
      success: true,
      data: {
        trainer,
        plans,
        isFollowing
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/trainers/:id/follow
// @desc    Follow a trainer
// @access  Private (User only)
router.post('/:id/follow', protect, async (req, res) => {
  try {
    const trainer = await User.findById(req.params.id);

    if (!trainer || trainer.role !== 'trainer') {
      return res.status(404).json({
        success: false,
        message: 'Trainer not found'
      });
    }

    if (trainer._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'You cannot follow yourself'
      });
    }

    // Check if already following
    const existingFollow = await Follow.findOne({
      follower: req.user._id,
      trainer: trainer._id
    });

    if (existingFollow) {
      return res.status(400).json({
        success: false,
        message: 'You are already following this trainer'
      });
    }

    const follow = await Follow.create({
      follower: req.user._id,
      trainer: trainer._id
    });

    await follow.populate('trainer', 'name email');
    await follow.populate('follower', 'name email');

    res.status(201).json({
      success: true,
      message: 'Successfully followed trainer',
      data: follow
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'You are already following this trainer'
      });
    }
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/trainers/:id/follow
// @desc    Unfollow a trainer
// @access  Private (User only)
router.delete('/:id/follow', protect, async (req, res) => {
  try {
    const follow = await Follow.findOneAndDelete({
      follower: req.user._id,
      trainer: req.params.id
    });

    if (!follow) {
      return res.status(404).json({
        success: false,
        message: 'You are not following this trainer'
      });
    }

    res.json({
      success: true,
      message: 'Successfully unfollowed trainer'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/trainers/following/list
// @desc    Get list of trainers the user follows
// @access  Private (User only)
router.get('/following/list', protect, async (req, res) => {
  try {
    const follows = await Follow.find({ follower: req.user._id })
      .populate('trainer', 'name email isCertified')
      .sort({ followedAt: -1 });

    res.json({
      success: true,
      count: follows.length,
      data: follows.map(f => f.trainer)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;

