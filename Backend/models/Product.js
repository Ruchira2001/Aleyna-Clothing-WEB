const mongoose = require('mongoose');

const colorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  hex: { type: String, default: '#000000' }
}, { _id: false });

const productDetailsSchema = new mongoose.Schema({
  productCode: { type: String, default: '' },
  material: { type: String, default: '100% Cotton / Silk' },
  weight: { type: String, default: '150g' },
  fit: { type: String, default: 'Relaxed Tailored Fit' },
  modelInfo: { type: String, default: 'Our Model is 172 cm Tall and Wears size S' },
  delivery: { type: String, default: 'Rs.350' }
}, { _id: false });

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide product name / title'],
    trim: true
  },
  code: {
    type: String,
    trim: true,
    index: true
  },
  category: {
    type: String,
    required: [true, 'Please provide category name'],
    trim: true,
    index: true
  },
  categoryRef: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  },
  collectionName: {
    type: String,
    default: 'New Arrivals',
    trim: true,
    index: true
  },
  collectionRef: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Collection'
  },
  price: {
    type: Number,
    required: [true, 'Please provide product price'],
    min: 0
  },
  cost: {
    type: Number,
    default: 0
  },
  discount: {
    type: Number,
    default: 0
  },
  formattedPrice: {
    type: String
  },
  status: {
    type: String,
    enum: ['Published', 'Draft', 'Active', 'Archived'],
    default: 'Published'
  },
  inventory: {
    type: Number,
    default: 12
  },
  images: [{
    type: String
  }],
  sizeChart: {
    type: String,
    default: null
  },
  sizes: [{
    type: String,
    trim: true
  }],
  colors: [colorSchema],
  stockQuantities: {
    type: Map,
    of: Number,
    default: {}
  },
  description: {
    type: String,
    default: ''
  },
  details: {
    type: productDetailsSchema,
    default: () => ({})
  },
  care: {
    type: String,
    default: 'Wash: Hand wash or gentle machine wash inside a garment bag. Dry in shade.'
  },
  shipping: {
    type: String,
    default: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days. Returns accepted within 7 days.'
  },
  tags: [{
    type: String,
    trim: true
  }],
  rating: {
    type: Number,
    default: 4.9,
    min: 0,
    max: 5
  },
  reviewsCount: {
    type: Number,
    default: 24
  },
  isBestseller: {
    type: Boolean,
    default: false
  },
  isNewArrival: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true,
  toJSON: {
    virtuals: true,
    transform: function (doc, ret) {
      ret.isNew = ret.isNewArrival;
      if (!ret.formattedPrice && ret.price !== undefined) {
        ret.formattedPrice = `LKR ${ret.price.toLocaleString('en-US')}`;
      }
      return ret;
    }
  },
  toObject: { virtuals: true }
});

productSchema.pre('save', function (next) {
  if (!this.formattedPrice && this.price !== undefined) {
    this.formattedPrice = `LKR ${this.price.toLocaleString('en-US')}`;
  }
  if (!this.details.productCode && this.code) {
    this.details.productCode = this.code;
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);

