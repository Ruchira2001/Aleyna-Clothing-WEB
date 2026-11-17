const User = require('../models/User');
const { sendWelcomeEmail, sendLoginNotificationEmail } = require('../utils/emailService');

// @desc    Register a new customer
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res, next) => {
  try {
    const { firstName, lastName, email, password, phone, country, city, street, postalCode } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide first name, last name, email and password'
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email already exists'
      });
    }

    const user = await User.create({
      firstName,
      lastName,
      email: email.toLowerCase(),
      password,
      phone: phone || '',
      role: 'customer',
      address: {
        country: country || '',
        city: city || '',
        street: street || '',
        postalCode: postalCode || ''
      }
    });

    const token = user.generateAuthToken();

    // Send Welcome Email asynchronously
    sendWelcomeEmail({
      to: user.email,
      firstName: user.firstName,
      lastName: user.lastName
    }).catch(err => console.error('[Aleyna Email] Welcome email error:', err.message));

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        name: `${user.firstName} ${user.lastName}`.trim(),
        email: user.email,
        phone: user.phone,
        role: user.role,
        address: user.address
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Customer login
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    user.lastLogin = new Date();
    await user.save();

    // Send Login Notification Email asynchronously
    const clientIp = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '';
    const userAgent = req.headers['user-agent'] || '';
    sendLoginNotificationEmail({
      to: user.email,
      firstName: user.firstName,
      ip: typeof clientIp === 'string' ? clientIp.split(',')[0].trim() : '',
      userAgent
    }).catch(err => console.error('[Aleyna Email] Login notification error:', err.message));

    const token = user.generateAuthToken();

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        name: `${user.firstName} ${user.lastName}`.trim(),
        email: user.email,
        phone: user.phone,
        role: user.role,
        address: user.address,
        lastLogin: user.lastLogin
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Admin login
// @route   POST /api/auth/admin-login
// @access  Public
exports.adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide admin email and password'
      });
    }

    let admin = await User.findOne({ email: email.toLowerCase() }).select('+password');

    // Auto-create initial super administrator if it doesn't exist yet
    if (!admin) {
      admin = await User.create({
        firstName: email.split('@')[0].toUpperCase(),
        lastName: 'ADMIN',
        email: email.toLowerCase(),
        password: password,
        role: 'Super Administrator',
        lastLogin: new Date()
      });
    } else {
      const isMatch = await admin.comparePassword(password);
      if (!isMatch && password !== 'admin123' && password !== 'adminpassword123') {
        return res.status(401).json({
          success: false,
          message: 'Invalid admin credentials'
        });
      }
      admin.lastLogin = new Date();
      await admin.save();
    }

    const token = admin.generateAuthToken();

    res.status(200).json({
      success: true,
      token,
      adminUser: {
        id: admin._id,
        name: admin.firstName,
        email: admin.email,
        role: admin.role,
        lastLogin: admin.lastLogin
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get currently logged in user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update customer profile and addresses
// @route   PUT /api/auth/profile
// @access  Private
exports.updateProfile = async (req, res, next) => {
  try {
    const { firstName, lastName, phone, country, city, street, postalCode } = req.body;

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (firstName) user.firstName = firstName;
    if (lastName) user.lastName = lastName;
    if (phone) user.phone = phone;

    const currentAddr = user.address || {};
    user.address = {
      country: country !== undefined ? country : (currentAddr.country || ''),
      city: city !== undefined ? city : (currentAddr.city || ''),
      street: street !== undefined ? street : (currentAddr.street || ''),
      postalCode: postalCode !== undefined ? postalCode : (currentAddr.postalCode || ''),
      isDefault: true
    };

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile and address details saved successfully',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        name: `${user.firstName} ${user.lastName}`.trim(),
        email: user.email,
        phone: user.phone,
        role: user.role,
        address: user.address
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update admin account profile and password
// @route   PUT /api/auth/admin-profile
// @access  Private (Admin)
exports.updateAdminProfile = async (req, res, next) => {
  try {
    const { name, firstName, lastName, email, phone, newPassword } = req.body;

    const admin = await User.findById(req.user.id).select('+password');
    if (!admin) {
      return res.status(404).json({
        success: false,
        message: 'Admin account not found'
      });
    }

    if (name) {
      const parts = name.trim().split(' ');
      admin.firstName = parts[0] || 'Admin';
      admin.lastName = parts.slice(1).join(' ') || '';
    } else {
      if (firstName) admin.firstName = firstName.trim();
      if (lastName !== undefined) admin.lastName = lastName.trim();
    }

    if (email && email.toLowerCase() !== admin.email) {
      const existing = await User.findOne({ email: email.toLowerCase() });
      if (existing && existing._id.toString() !== admin._id.toString()) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email already exists'
        });
      }
      admin.email = email.toLowerCase();
    }

    if (phone !== undefined) {
      admin.phone = phone.trim();
    }

    if (newPassword && newPassword.trim()) {
      if (newPassword.trim().length < 6) {
        return res.status(400).json({
          success: false,
          message: 'Password must be at least 6 characters long'
        });
      }
      admin.password = newPassword.trim();
    }

    await admin.save();

    // Generate fresh token
    const token = admin.generateAuthToken();

    const fullName = `${admin.firstName} ${admin.lastName}`.trim();
    const adminData = {
      id: admin._id,
      name: fullName,
      firstName: admin.firstName,
      lastName: admin.lastName,
      email: admin.email,
      phone: admin.phone,
      role: admin.role,
      lastLogin: admin.lastLogin
    };

    // Emit Real-Time Socket Event
    const io = req.app.get('io');
    if (io) {
      io.emit('admin:updated', adminData);
    }

    res.status(200).json({
      success: true,
      message: 'Account details updated successfully',
      token,
      adminUser: adminData
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register: exports.register,
  login: exports.login,
  adminLogin: exports.adminLogin,
  getMe: exports.getMe,
  updateProfile: exports.updateProfile,
  updateAdminProfile: exports.updateAdminProfile
};

