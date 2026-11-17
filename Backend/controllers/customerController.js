const User = require('../models/User');
const Order = require('../models/Order');

// @desc    Get all customers with orders count and total spent
// @route   GET /api/customers
// @access  Private (Admin)
exports.getCustomers = async (req, res, next) => {
  try {
    const customers = await User.find({ role: 'customer' }).sort({ createdAt: -1 });
    const orders = await Order.find({}).sort({ createdAt: -1 });

    // Build orders lookup by user ID and by email
    const ordersByUserId = {};
    const ordersByEmail = {};

    orders.forEach(order => {
      if (order.user) {
        const uId = order.user.toString();
        if (!ordersByUserId[uId]) ordersByUserId[uId] = [];
        ordersByUserId[uId].push(order);
      }
      if (order.customer && order.customer.email) {
        const emailKey = order.customer.email.toLowerCase();
        if (!ordersByEmail[emailKey]) ordersByEmail[emailKey] = [];
        ordersByEmail[emailKey].push(order);
      }
    });

    let totalCustomerSpend = 0;
    let totalCustomerOrders = 0;
    let activeCustomersCount = 0;

    const mappedCustomers = customers.map((c, index) => {
      const cId = c._id.toString();
      const email = (c.email || '').toLowerCase();

      // Combine orders matched by user ID and email (avoiding duplicate IDs)
      const matchedOrdersMap = new Map();
      (ordersByUserId[cId] || []).forEach(o => matchedOrdersMap.set(o._id.toString(), o));
      (ordersByEmail[email] || []).forEach(o => matchedOrdersMap.set(o._id.toString(), o));
      const userOrders = Array.from(matchedOrdersMap.values());

      const orderCount = userOrders.length;
      const spent = userOrders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);

      totalCustomerOrders += orderCount;
      totalCustomerSpend += spent;
      if (orderCount > 0) activeCustomersCount++;

      // Find latest order date
      let lastOrderDate = 'No orders yet';
      if (userOrders.length > 0) {
        const sorted = [...userOrders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        lastOrderDate = new Date(sorted[0].createdAt).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        });
      }

      // Status
      let status = 'New';
      if (orderCount >= 3) {
        status = 'VIP';
      } else if (orderCount > 0) {
        status = 'Active';
      } else {
        status = 'New';
      }

      // Customer ID format fallback
      const customerId = c.customerId || `CUS${String(index + 1).padStart(3, '0')}`;

      const name = `${c.firstName || ''} ${c.lastName || ''}`.trim() || 'Valued Customer';

      return {
        _id: c._id,
        id: c._id,
        customerId,
        name,
        firstName: c.firstName,
        lastName: c.lastName,
        email: c.email,
        phone: c.phone || 'N/A',
        contact: c.phone || 'N/A',
        ordersCount: orderCount,
        orders: `${orderCount} Order${orderCount === 1 ? '' : 's'}`,
        totalSpent: spent,
        formattedSpent: `Rs.${spent.toLocaleString()}`,
        status,
        lastOrderDate,
        address: c.address || {},
        city: c.address?.city || 'Colombo',
        country: c.address?.country || 'Sri Lanka',
        createdAt: c.createdAt,
        joinedDate: c.createdAt ? new Date(c.createdAt).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        }) : 'Recent'
      };
    });

    res.status(200).json({
      success: true,
      count: mappedCustomers.length,
      customers: mappedCustomers,
      stats: {
        totalCustomers: mappedCustomers.length,
        activeCustomers: activeCustomersCount,
        totalOrders: totalCustomerOrders,
        totalSpend: `Rs.${totalCustomerSpend.toLocaleString()}`
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single customer details with order history
// @route   GET /api/customers/:id
// @access  Private (Admin)
exports.getCustomerById = async (req, res, next) => {
  try {
    const customer = await User.findById(req.params.id);
    if (!customer || customer.role !== 'customer') {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    const cId = customer._id.toString();
    const email = (customer.email || '').toLowerCase();

    const orders = await Order.find({
      $or: [
        { user: customer._id },
        { 'customer.email': email }
      ]
    }).sort({ createdAt: -1 });

    const totalSpent = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);

    res.status(200).json({
      success: true,
      customer: {
        _id: customer._id,
        id: customer._id,
        customerId: customer.customerId || 'CUS001',
        name: `${customer.firstName} ${customer.lastName}`.trim(),
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        phone: customer.phone,
        contact: customer.phone,
        address: customer.address,
        createdAt: customer.createdAt,
        ordersCount: orders.length,
        totalSpent,
        formattedSpent: `Rs.${totalSpent.toLocaleString()}`,
        orders
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new customer
// @route   POST /api/customers
// @access  Private (Admin)
exports.createCustomer = async (req, res, next) => {
  try {
    const { firstName, lastName, email, phone, password, country, city, street, postalCode } = req.body;

    if (!firstName || !lastName || !email) {
      return res.status(400).json({
        success: false,
        message: 'First name, last name, and email are required'
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'A customer with this email already exists'
      });
    }

    // Auto-generate CUS###
    const lastCustomer = await User.findOne({ 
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
    const customerId = `CUS${String(nextNum).padStart(3, '0')}`;

    const newCustomer = await User.create({
      firstName,
      lastName,
      email: email.toLowerCase(),
      phone: phone || '',
      password: password || 'customer123',
      role: 'customer',
      customerId,
      address: {
        country: country || 'Sri Lanka',
        city: city || 'Colombo',
        street: street || '',
        postalCode: postalCode || ''
      }
    });

    // Real-Time Socket.io sync
    const io = req.app.get('io');
    if (io) {
      io.emit('customers:changed', { action: 'created', customerId: newCustomer._id });
      io.emit('dashboard:changed');
    }

    res.status(201).json({
      success: true,
      message: 'Customer created successfully',
      customer: {
        _id: newCustomer._id,
        id: newCustomer._id,
        customerId: newCustomer.customerId,
        name: `${newCustomer.firstName} ${newCustomer.lastName}`.trim(),
        firstName: newCustomer.firstName,
        lastName: newCustomer.lastName,
        email: newCustomer.email,
        phone: newCustomer.phone,
        contact: newCustomer.phone,
        address: newCustomer.address,
        ordersCount: 0,
        orders: '0 Orders',
        totalSpent: 0,
        formattedSpent: 'Rs.0',
        status: 'New',
        joinedDate: 'Just now'
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update customer details
// @route   PUT /api/customers/:id
// @access  Private (Admin)
exports.updateCustomer = async (req, res, next) => {
  try {
    const { firstName, lastName, email, phone, country, city, street, postalCode } = req.body;

    const customer = await User.findById(req.params.id);
    if (!customer || customer.role !== 'customer') {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    if (firstName) customer.firstName = firstName.trim();
    if (lastName) customer.lastName = lastName.trim();
    if (phone !== undefined) customer.phone = phone.trim();

    if (email && email.toLowerCase() !== customer.email) {
      const existing = await User.findOne({ email: email.toLowerCase() });
      if (existing && existing._id.toString() !== customer._id.toString()) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email already exists'
        });
      }
      customer.email = email.toLowerCase();
    }

    const currentAddr = customer.address || {};
    customer.address = {
      country: country !== undefined ? country : (currentAddr.country || 'Sri Lanka'),
      city: city !== undefined ? city : (currentAddr.city || ''),
      street: street !== undefined ? street : (currentAddr.street || ''),
      postalCode: postalCode !== undefined ? postalCode : (currentAddr.postalCode || ''),
      isDefault: true
    };

    await customer.save();

    // Real-Time Socket.io sync
    const io = req.app.get('io');
    if (io) {
      io.emit('customers:changed', { action: 'updated', customerId: customer._id });
    }

    res.status(200).json({
      success: true,
      message: 'Customer updated successfully',
      customer: {
        _id: customer._id,
        id: customer._id,
        customerId: customer.customerId,
        name: `${customer.firstName} ${customer.lastName}`.trim(),
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        phone: customer.phone,
        contact: customer.phone,
        address: customer.address
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a customer
// @route   DELETE /api/customers/:id
// @access  Private (Admin)
exports.deleteCustomer = async (req, res, next) => {
  try {
    const customer = await User.findById(req.params.id);
    if (!customer || customer.role !== 'customer') {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    await customer.deleteOne();

    // Real-Time Socket.io sync
    const io = req.app.get('io');
    if (io) {
      io.emit('customers:changed', { action: 'deleted', customerId: req.params.id });
      io.emit('dashboard:changed');
    }

    res.status(200).json({
      success: true,
      message: 'Customer deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

