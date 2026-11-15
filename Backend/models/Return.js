const mongoose = require('mongoose');

const returnItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, default: '' },
  size: { type: String, default: 'M' },
  color: { type: String, default: 'Black' },
  quantity: { type: Number, default: 1 },
  price: { type: Number, default: 0 },
  image: { type: String, default: '' }
}, { _id: false });

const returnSchema = new mongoose.Schema({
  returnId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  orderId: {
    type: String,
    default: 'AL11025'
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  customer: {
    name: { type: String, default: 'Vinod Canda' },
    email: { type: String, default: 'vinodchand@gmail.com' },
    phone: { type: String, default: '+94 70 232 2222' }
  },
  items: [returnItemSchema],
  totalRefund: {
    type: Number,
    default: 12400
  },
  reason: {
    type: String,
    default: 'Size does not fit / Exchange requested'
  },
  status: {
    type: String,
    enum: ['Awaiting Product', 'Inspecting', 'Completed', 'Rejected'],
    default: 'Awaiting Product'
  },
  inspectionNotes: {
    type: String,
    default: ''
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Return', returnSchema);

