const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const Return = require('../models/Return');

// @desc    Get dashboard metrics & statistics
// @route   GET /api/dashboard/stats
// @access  Private/Admin
exports.getDashboardStats = async (req, res, next) => {
  try {
    const totalOrders = await Order.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalCustomers = await User.countDocuments({ role: 'customer' });
    const totalReturns = await Return.countDocuments();

    // Calculate total revenue from paid or completed orders
    const revenueAggregation = await Order.aggregate([
      { $match: { 'payment.status': 'Paid' } },
      { $group: { _id: null, totalRevenue: { $sum: '$totalAmount' } } }
    ]);
    const totalRevenue = revenueAggregation.length > 0 ? revenueAggregation[0].totalRevenue : 0;

    // Order status counts
    const statusCounts = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const statusMap = statusCounts.reduce((acc, curr) => {
      acc[curr._id] = curr.count;
      return acc;
    }, {});

    // Recent 5 orders for dashboard table
    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(6);

    const formattedRecentOrders = recentOrders.map(o => ({
      id: o.orderNumber,
      customer: o.customer.name,
      date: new Date(o.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      items: `${o.itemsCount} Items`,
      total: `Rs.${o.totalAmount.toLocaleString('en-US')}`,
      status: o.status,
      payment: o.payment.status
    }));

    res.status(200).json({
      success: true,
      stats: {
        totalRevenue: `Rs.${totalRevenue.toLocaleString('en-US')}`,
        rawTotalRevenue: totalRevenue,
        totalOrders,
        totalProducts,
        totalCustomers,
        totalReturns,
        statusDistribution: {
          shipped: statusMap['Shipped'] || 0,
          processing: statusMap['Processing'] || 0,
          delivering: statusMap['Delivering'] || 0,
          completed: statusMap['Completed'] || 0,
          pending: statusMap['Pending'] || 0
        }
      },
      recentOrders: formattedRecentOrders
    });
  } catch (error) {
    next(error);
  }
};

