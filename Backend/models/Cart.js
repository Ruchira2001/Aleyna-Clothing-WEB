const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  key: { type: String, required: true },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  name: { type: String, required: true },
  code: { type: String, default: '' },
  category: { type: String, default: '' },
  price: { type: Number, required: true },
  formattedPrice: { type: String },
  image: { type: String, default: '' },
  size: { type: String, default: 'S' },
  color: { type: String, default: 'Default' },
  quantity: { type: Number, required: true, min: 1, default: 1 }
}, { _id: false });

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    unique: true
  },
  guestSessionId: {
    type: String,
    index: true
  },
  items: [cartItemSchema]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

cartSchema.virtual('cartCount').get(function () {
  return this.items ? this.items.reduce((sum, item) => sum + item.quantity, 0) : 0;
});

cartSchema.virtual('cartSubtotal').get(function () {
  return this.items ? this.items.reduce((sum, item) => sum + item.price * item.quantity, 0) : 0;
});

module.exports = mongoose.model('Cart', cartSchema);

