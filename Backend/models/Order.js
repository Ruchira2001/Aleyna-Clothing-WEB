const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  name: { type: String, required: true },
  code: { type: String, default: '' },
  size: { type: String, default: 'M' },
  color: { type: String, default: 'Black' },
  quantity: { type: Number, required: true, default: 1 },
  price: { type: Number, required: true },
  image: { type: String, default: '' }
}, { _id: false });

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true,
    required: true,
    index: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  customer: {
    firstName: { type: String, default: 'Vinod' },
    lastName: { type: String, default: 'Canda' },
    name: { type: String, default: 'Vinod Canda' },
    email: { type: String, default: 'vinodchand@gmail.com' },
    phone: { type: String, default: '+94 70 232 2222' }
  },
  shippingAddress: {
    country: { type: String, default: 'Sri Lanka' },
    city: { type: String, default: 'Colombo' },
    street: { type: String, default: 'Colombo 3, SL' },
    postalCode: { type: String, default: '12000' }
  },
  shippingMethod: {
    type: String,
    enum: ['standard', 'fast', 'FDR'],
    default: 'standard'
  },
  shippingCost: {
    type: Number,
    default: 0
  },
  items: [orderItemSchema],
  subtotal: {
    type: Number,
    required: true,
    default: 0
  },
  totalAmount: {
    type: Number,
    required: true,
    default: 0
  },
  payment: {
    method: {
      type: String,
      enum: ['credit', 'koko', 'minpay', 'cod'],
      default: 'credit'
    },
    status: {
      type: String,
      enum: ['Paid', 'Unpaid', 'Refunded'],
      default: 'Paid'
    },
    nameOnCard: { type: String, default: '' },
    cardNumber: { type: String, default: '' }
  },
  status: {
    type: String,
    enum: ['Pending', 'Processing', 'Delivering', 'Shipped', 'Completed', 'Cancelled', 'Refunded'],
    default: 'Processing'
  },
  deliveryTracking: {
    service: { type: String, default: 'FDR' },
    trackingId: { type: String, default: 'LK-9292-FDR' },
    shippedAt: { type: Date },
    deliveredAt: { type: Date }
  },
  notes: {
    type: String,
    default: ''
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Helper virtuals for frontend compatibility
orderSchema.virtual('itemsCount').get(function () {
  return this.items ? this.items.reduce((acc, item) => acc + item.quantity, 0) : 0;
});

module.exports = mongoose.model('Order', orderSchema);

