const Return = require('../models/Return');

// @desc    Create a return claim
// @route   POST /api/returns
// @access  Public
exports.createReturn = async (req, res, next) => {
  try {
    const { orderId, customer, items, reason, totalRefund } = req.body;

    const returnId = `RT${Math.floor(10000 + Math.random() * 90000)}`;

    const newReturn = await Return.create({
      returnId,
      orderId: orderId || 'AL11025',
      customer: customer || {
        name: 'Vinod Canda',
        email: 'vinodchand@gmail.com',
        phone: '+94 70 232 2222'
      },
      items: items || [],
      reason: reason || 'Size exchange or quality check',
      totalRefund: totalRefund || 12400,
      status: 'Awaiting Product'
    });

    // Real-Time Socket Broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('returns:changed', { action: 'created', returnClaim: newReturn });
      io.emit('dashboard:changed', { action: 'return_created' });
    }

    res.status(201).json({
      success: true,
      message: 'Return claim created successfully',
      returnClaim: newReturn
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all return claims (Admin with filter & search)
// @route   GET /api/returns
// @access  Private/Admin
exports.getAllReturns = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const query = {};

    if (status && status !== 'All') {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { returnId: { $regex: search, $options: 'i' } },
        { orderId: { $regex: search, $options: 'i' } },
        { 'customer.name': { $regex: search, $options: 'i' } }
      ];
    }

    const returns = await Return.find(query).sort({ createdAt: -1 });

    const formattedReturns = returns.map(r => ({
      id: r.returnId,
      customer: r.customer.name,
      date: new Date(r.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      items: `${r.items.length || 2} Items`,
      total: `Rs.${r.totalRefund.toLocaleString('en-US')}`,
      status: r.status,
      raw: r
    }));

    res.status(200).json({
      success: true,
      count: returns.length,
      returns: formattedReturns
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get return claim by ID
// @route   GET /api/returns/:id
// @access  Private/Admin
exports.getReturnById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let returnClaim;

    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      returnClaim = await Return.findById(id);
    }

    if (!returnClaim) {
      returnClaim = await Return.findOne({ returnId: id });
    }

    if (!returnClaim) {
      returnClaim = await Return.findOne({ orderId: id });
    }

    if (!returnClaim) {
      return res.status(404).json({
        success: false,
        message: 'Return claim not found'
      });
    }

    res.status(200).json({
      success: true,
      returnClaim
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update return status
// @route   PUT /api/returns/:id/status
// @access  Private/Admin
exports.updateReturnStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, inspectionNotes } = req.body;

    let returnClaim = await Return.findOne({
      $or: [
        { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null },
        { returnId: id }
      ]
    });

    if (!returnClaim) {
      return res.status(404).json({
        success: false,
        message: 'Return claim not found'
      });
    }

    if (status) returnClaim.status = status;
    if (inspectionNotes !== undefined) returnClaim.inspectionNotes = inspectionNotes;

    await returnClaim.save();

    // Real-Time Socket Broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('returns:changed', { action: 'status_updated', returnClaim });
      io.emit('dashboard:changed', { action: 'return_updated' });
    }

    res.status(200).json({
      success: true,
      message: 'Return claim status updated successfully',
      returnClaim
    });
  } catch (error) {
    next(error);
  }
};

