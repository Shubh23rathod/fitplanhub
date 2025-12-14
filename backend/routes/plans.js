const express = require('express');
const Plan = require('../models/Plan');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/plans
// @desc    Get all fitness plans (with preview for non-subscribers)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const plans = await Plan.find()
      .populate('trainer', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: plans.length,
      data: plans
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/plans/:id
// @desc    Get single plan by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.id)
      .populate('trainer', 'name email');

    if (!plan) {
      return res.status(404).json({
        success: false,
        message: 'Plan not found'
      });
    }

    res.json({
      success: true,
      data: plan
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/plans
// @desc    Create a new fitness plan
// @access  Private (Trainer only)
router.post('/', protect, authorize('trainer'), async (req, res) => {
  try {
    const { title, description, price, duration } = req.body;

    // Validation
    if (!title || !description || !price || !duration) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, description, price, and duration'
      });
    }

    const plan = await Plan.create({
      title,
      description,
      price,
      duration,
      trainer: req.user._id
    });

    await plan.populate('trainer', 'name email');

    res.status(201).json({
      success: true,
      data: plan
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   PUT /api/plans/:id
// @desc    Update a fitness plan
// @access  Private (Trainer - owner only)
router.put('/:id', protect, authorize('trainer'), async (req, res) => {
  try {
    let plan = await Plan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({
        success: false,
        message: 'Plan not found'
      });
    }

    // Check if plan belongs to the trainer
    if (plan.trainer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this plan'
      });
    }

    plan = await Plan.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('trainer', 'name email');

    res.json({
      success: true,
      data: plan
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/plans/:id
// @desc    Delete a fitness plan
// @access  Private (Trainer - owner only)
router.delete('/:id', protect, authorize('trainer'), async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({
        success: false,
        message: 'Plan not found'
      });
    }

    // Check if plan belongs to the trainer
    if (plan.trainer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this plan'
      });
    }

    await plan.deleteOne();

    res.json({
      success: true,
      message: 'Plan deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/plans/trainer/my-plans
// @desc    Get all plans created by logged in trainer
// @access  Private (Trainer only)
router.get('/trainer/my-plans', protect, authorize('trainer'), async (req, res) => {
  try {
    const plans = await Plan.find({ trainer: req.user._id })
      .populate('trainer', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: plans.length,
      data: plans
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;

