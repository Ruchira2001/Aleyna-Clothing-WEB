const Subscriber = require('../models/Subscriber');
const { sendNewsletterWelcomeEmail } = require('../utils/emailService');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * @desc    Subscribe to newsletter
 * @route   POST /api/newsletter/subscribe
 * @access  Public
 */
exports.subscribe = async (req, res) => {
  try {
    const rawEmail = req.body.email;

    if (!rawEmail || typeof rawEmail !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    const email = rawEmail.trim().toLowerCase();

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email format (e.g. name@example.com).'
      });
    }

    // Check if subscriber already exists
    let subscriber = await Subscriber.findOne({ email });

    if (subscriber) {
      if (subscriber.status === 'active') {
        return res.status(200).json({
          success: true,
          alreadySubscribed: true,
          message: "You're already subscribed to our newsletter!"
        });
      }

      // Re-activate if previously unsubscribed
      subscriber.status = 'active';
      subscriber.subscribedAt = new Date();
      await subscriber.save();

      // Trigger welcome email in background
      sendNewsletterWelcomeEmail({ email }).catch(err => {
        console.warn('[Newsletter] Failed to send re-welcome email:', err.message);
      });

      return res.status(200).json({
        success: true,
        message: 'Welcome back! Your newsletter subscription has been re-activated.'
      });
    }

    // Create new subscriber
    subscriber = await Subscriber.create({
      email,
      source: req.body.source || 'footer',
      subscribedAt: new Date(),
      status: 'active'
    });

    // Trigger welcome email in background
    sendNewsletterWelcomeEmail({ email }).catch(err => {
      console.warn('[Newsletter] Failed to send welcome email:', err.message);
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you for subscribing to our newsletter!'
    });
  } catch (error) {
    console.error('[Newsletter Controller Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to process newsletter subscription at this time. Please try again later.',
      error: error.message
    });
  }
};

/**
 * @desc    Get all subscribers
 * @route   GET /api/newsletter/subscribers
 * @access  Private (Admin)
 */
exports.getSubscribers = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};

    if (search && search.trim()) {
      const q = search.trim();
      query.email = { $regex: q, $options: 'i' };
    }

    const subscribers = await Subscriber.find(query).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: subscribers.length,
      subscribers
    });
  } catch (error) {
    console.error('[Get Subscribers Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch subscribers.',
      error: error.message
    });
  }
};

/**
 * @desc    Delete a subscriber
 * @route   DELETE /api/newsletter/subscribers/:id
 * @access  Private (Admin)
 */
exports.deleteSubscriber = async (req, res) => {
  try {
    const subscriber = await Subscriber.findByIdAndDelete(req.params.id);

    if (!subscriber) {
      return res.status(404).json({
        success: false,
        message: 'Subscriber not found.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Subscriber deleted successfully.'
    });
  } catch (error) {
    console.error('[Delete Subscriber Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete subscriber.',
      error: error.message
    });
  }
};

