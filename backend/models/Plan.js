const mongoose = require('mongoose');

const planSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a plan title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a plan description'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Please provide a plan price'],
    min: 0
  },
  duration: {
    type: Number,
    required: [true, 'Please provide plan duration in days'],
    min: 1
  },
  trainer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

planSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Plan', planSchema);

