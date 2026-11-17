const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const addressSchema = new mongoose.Schema({
  country: { type: String, default: '' },
  city: { type: String, default: '' },
  street: { type: String, default: '' },
  postalCode: { type: String, default: '' },
  isDefault: { type: Boolean, default: true }
}, { _id: false });

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'Please provide first name'],
    trim: true
  },
  lastName: {
    type: String,
    default: '',
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 6,
    select: false
  },
  phone: {
    type: String,
    default: '',
    trim: true
  },
  customerId: {
    type: String,
    unique: true,
    sparse: true,
    trim: true
  },
  role: {
    type: String,
    enum: ['customer', 'admin', 'Super Administrator'],
    default: 'customer'
  },
  address: {
    type: addressSchema,
    default: () => ({
      country: '',
      city: '',
      street: '',
      postalCode: '',
      isDefault: true
    })
  },
  wishlist: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  lastLogin: {
    type: Date
  }
}, {
  timestamps: true
});

// Pre-save password hash and customerId generation
userSchema.pre('save', async function (next) {
  if (this.role === 'customer' && !this.customerId) {
    try {
      const lastCustomer = await mongoose.model('User').findOne({ 
        role: 'customer',
        customerId: { $regex: /^CUS\d+$/ } 
      }).sort({ customerId: -1 });

      let nextNum = 1;
      if (lastCustomer && lastCustomer.customerId) {
        const match = lastCustomer.customerId.match(/^CUS(\d+)$/);
        if (match) {
          nextNum = parseInt(match[1], 10) + 1;
        }
      }
      this.customerId = `CUS${String(nextNum).padStart(3, '0')}`;
    } catch (err) {
      console.warn('Error auto-generating customerId:', err);
    }
  }

  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Generate JWT token
userSchema.methods.generateAuthToken = function () {
  return jwt.sign(
    {
      id: this._id,
      email: this.email,
      role: this.role,
      name: `${this.firstName} ${this.lastName}`.trim()
    },
    process.env.JWT_SECRET || 'secret_jwt_key',
    { expiresIn: process.env.JWT_EXPIRE || '30d' }
  );
};

module.exports = mongoose.model('User', userSchema);

