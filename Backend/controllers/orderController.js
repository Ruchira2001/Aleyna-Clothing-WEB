const Order = require('../models/Order');
const { sendOrderConfirmationEmail, sendOrderStatusEmail } = require('../utils/emailService');
const { sendOrderConfirmationSms, sendOrderStatusSms } = require('../utils/smsService');

// @desc    Create new order (from customer checkout)
// @route   POST /api/orders
// @access  Public (supports logged-in or guest checkout)
exports.createOrder = async (req, res, next) => {
  try {
    const {
      form,
      items,
      subtotal,
      shippingMethod,
      shippingCost,
      totalAmount,
      paymentMethod,
      paymentForm,
      notes
    } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No order items provided'
      });
    }

    const orderNumber = `AL${Math.floor(10000 + Math.random() * 90000)}`;

    const formattedItems = items.map(item => ({
      product: item.id && item.id.match(/^[0-9a-fA-F]{24}$/) ? item.id : undefined,
      name: item.name,
      code: item.code || '',
      size: item.size || 'M',
      color: item.color || 'Default',
      quantity: item.quantity || 1,
      price: item.price || 0,
      image: item.image || ''
    }));

    const calculatedSubtotal = subtotal !== undefined
      ? subtotal
      : formattedItems.reduce((acc, i) => acc + (i.price * i.quantity), 0);

    const calculatedTotal = totalAmount !== undefined
      ? totalAmount
      : calculatedSubtotal + (shippingCost || 0);

    const customerEmail = (form?.email || req.user?.email || '').trim().toLowerCase();
    const newOrder = await Order.create({
      orderNumber,
      user: req.user ? req.user.id : undefined,
      customer: {
        firstName: form?.firstName || req.user?.firstName || '',
        lastName: form?.lastName || req.user?.lastName || '',
        name: `${form?.firstName || req.user?.firstName || ''} ${form?.lastName || req.user?.lastName || ''}`.trim(),
        email: customerEmail,
        phone: form?.phone || req.user?.phone || ''
      },
      shippingAddress: {
        country: form?.country || '',
        city: form?.city || '',
        street: form?.street || '',
        postalCode: form?.postalCode || ''
      },
      shippingMethod: shippingMethod || 'standard',
      shippingCost: shippingCost || 0,
      items: formattedItems,
      subtotal: calculatedSubtotal,
      totalAmount: calculatedTotal,
      payment: {
        method: paymentMethod || 'credit',
        status: paymentMethod === 'cod' ? 'Unpaid' : 'Paid',
        nameOnCard: paymentForm?.nameOnCard || '',
        cardNumber: paymentForm?.cardNumber ? `**** **** **** ${paymentForm.cardNumber.slice(-4)}` : ''
      },
      status: 'Processing',
      deliveryTracking: {
        service: 'FDR',
        trackingId: `LK-${Math.floor(1000 + Math.random() * 9000)}-FDR`
      },
      notes: notes || ''
    });

    // Real-Time Socket Broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('orders:changed', { action: 'created', order: newOrder });
      io.emit('dashboard:changed', { action: 'order_created' });
    }

    // Send Order Confirmation Notifications (Email + SMS) asynchronously to customer
    sendOrderConfirmationEmail({ order: newOrder })
      .catch(err => console.error('[Aleyna Email] Order confirmation email error:', err.message));
    sendOrderConfirmationSms({ order: newOrder })
      .catch(err => console.error('[Aleyna SMS] Order confirmation SMS error:', err.message));

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      order: newOrder
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders (Admin with filters, search, pagination)
// @route   GET /api/orders
// @access  Private/Admin
exports.getAllOrders = async (req, res, next) => {
  try {
    const { search, status, payment, page = 1, limit = 20 } = req.query;
    const query = {};

    if (status && status !== 'All') {
      query.status = status;
    }

    if (payment && payment !== 'All') {
      query['payment.status'] = payment;
    }

    if (search) {
      query.$or = [
        { orderNumber: { $regex: search, $options: 'i' } },
        { 'customer.name': { $regex: search, $options: 'i' } },
        { 'customer.email': { $regex: search, $options: 'i' } }
      ];
    }

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const total = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    // Format for frontend Admin OrdersPage view
    const formattedOrders = orders.map(o => ({
      id: o.orderNumber,
      customer: o.customer.name,
      date: new Date(o.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      items: `${o.itemsCount} Items`,
      total: `Rs.${o.totalAmount.toLocaleString('en-US')}`,
      payment: o.payment.status,
      status: o.status,
      raw: o
    }));

    res.status(200).json({
      success: true,
      count: orders.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      orders: formattedOrders
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get customer's orders
// @route   GET /api/orders/my-orders
// @access  Private (or matches email)
exports.getMyOrders = async (req, res, next) => {
  try {
    const userEmail = (req.query.email || req.user?.email || '').trim();
    if (!req.user && !userEmail) {
      return res.status(200).json({
        success: true,
        count: 0,
        orders: []
      });
    }

    const query = {};
    if (req.user && userEmail) {
      query.$or = [
        { user: req.user.id },
        { 'customer.email': new RegExp(`^${userEmail}$`, 'i') }
      ];
    } else if (req.user) {
      query.$or = [
        { user: req.user.id },
        { 'customer.email': new RegExp(`^${req.user.email}$`, 'i') }
      ];
    } else {
      query['customer.email'] = new RegExp(`^${userEmail}$`, 'i');
    }

    const orders = await Order.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single order details by ID or orderNumber
// @route   GET /api/orders/:id
// @access  Public (or protected)
exports.getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let order;

    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      order = await Order.findById(id);
    }

    if (!order) {
      order = await Order.findOne({ orderNumber: id });
    }

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.status(200).json({
      success: true,
      order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, paymentStatus } = req.body;

    const query = id.match(/^[0-9a-fA-F]{24}$/) 
      ? { $or: [{ _id: id }, { orderNumber: id }] } 
      : { orderNumber: id };
    let order = await Order.findOne(query);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    const oldStatus = order.status;
    let statusChanged = false;

    if (status) {
      if (status !== oldStatus) statusChanged = true;
      order.status = status;
      if (status === 'Shipped' && !order.deliveryTracking.shippedAt) {
        order.deliveryTracking.shippedAt = new Date();
      }
      if (status === 'Completed' && !order.deliveryTracking.deliveredAt) {
        order.deliveryTracking.deliveredAt = new Date();
      }
    }

    if (paymentStatus) {
      order.payment.status = paymentStatus;
    }

    await order.save();

    // Send Order Status Update Notifications (Email + SMS) asynchronously if status changed
    if (statusChanged) {
      sendOrderStatusEmail({ order, statusText: status })
        .catch(err => console.error('[Aleyna Email] Order status email error:', err.message));
      sendOrderStatusSms({ order, statusText: status })
        .catch(err => console.error('[Aleyna SMS] Order status SMS error:', err.message));
    }

    // Real-Time Socket Broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('orders:changed', { action: 'status_updated', order });
      io.emit('dashboard:changed', { action: 'order_status_updated' });
    }

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update delivery and tracking details
// @route   PUT /api/orders/:id/tracking
// @access  Private/Admin
exports.updateDeliveryTracking = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { service, trackingId, status } = req.body;

    const query = id.match(/^[0-9a-fA-F]{24}$/) 
      ? { $or: [{ _id: id }, { orderNumber: id }] } 
      : { orderNumber: id };
    let order = await Order.findOne(query);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    let trackingUpdated = false;
    if (!order.deliveryTracking) {
      order.deliveryTracking = { service: 'FDR', trackingId: '' };
    }
    if (service && order.deliveryTracking.service !== service) {
      order.deliveryTracking.service = service;
      trackingUpdated = true;
    }
    if (trackingId !== undefined && order.deliveryTracking.trackingId !== trackingId) {
      order.deliveryTracking.trackingId = trackingId;
      trackingUpdated = true;
    }
    if (status) {
      if (order.status !== status) trackingUpdated = true;
      order.status = status;
      if (status === 'Shipped' && !order.deliveryTracking.shippedAt) {
        order.deliveryTracking.shippedAt = new Date();
      }
    }

    order.markModified('deliveryTracking');
    await order.save();

    // Send Delivery Tracking / Status Update Notifications (Email + SMS)
    if (trackingUpdated) {
      const trackingNote = `Courier: ${order.deliveryTracking?.service || 'Delivery'}, Tracking ID: ${order.deliveryTracking?.trackingId || 'N/A'}`;
      sendOrderStatusEmail({
        order,
        statusText: order.status,
        trackingNote
      }).catch(err => console.error('[Aleyna Email] Tracking update email error:', err.message));

      sendOrderStatusSms({
        order,
        statusText: order.status,
        trackingNote
      }).catch(err => console.error('[Aleyna SMS] Tracking update SMS error:', err.message));
    }

    // Real-Time Socket Broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('orders:changed', { action: 'tracking_updated', order });
      io.emit('dashboard:changed', { action: 'tracking_updated' });
    }

    res.status(200).json({
      success: true,
      message: 'Delivery tracking updated successfully',
      order
    });
  } catch (error) {
    next(error);
  }
};

