/**
 * Aleyna Clothing - SMS Notification Service powered by Text.lk
 * Documentation: https://text.lk / https://app.text.lk/api/v3/sms/send
 */

/**
 * Format and normalize Sri Lankan or international phone numbers to standard format (e.g., 94771234567)
 * Handles:
 *  - "077 123 4567" -> "94771234567"
 *  - "+94771234567" -> "94771234567"
 *  - "071-2345678"  -> "94712345678"
 *  - "771234567"    -> "94771234567"
 */
function formatSriLankanPhoneNumber(phone) {
  if (!phone) return null;

  // Remove spaces, hyphens, parentheses, and leading plus sign
  let cleaned = String(phone).replace(/[^\d]/g, '');

  // If starts with 0 and is 10 digits (e.g. 0771234567), replace leading 0 with 94
  if (cleaned.startsWith('0') && cleaned.length === 10) {
    cleaned = '94' + cleaned.slice(1);
  }
  // If 9 digits starting with 7 (e.g. 771234567), prepend 94
  else if (cleaned.length === 9 && cleaned.startsWith('7')) {
    cleaned = '94' + cleaned;
  }
  // If starts with 94 and is 11 digits (e.g. 94771234567), keep as is
  else if (cleaned.startsWith('94') && cleaned.length === 11) {
    // Already normalized
  }

  return cleaned || null;
}

/**
 * Core sendSms function using Text.lk REST API v3
 */
async function sendSms({ to, message }) {
  try {
    const apiToken = process.env.TEXTLK_API_TOKEN;
    const senderId = process.env.TEXTLK_SENDER_ID || 'TextLKDemo';
    const apiUrl = process.env.TEXTLK_API_URL || 'https://app.text.lk/api/v3/sms/send';

    if (!apiToken) {
      console.warn(`[Aleyna SMS Service] Text.lk API token not configured in .env (TEXTLK_API_TOKEN missing). Skipped sending SMS to ${to}.`);
      return { success: false, skipped: true, message: 'TEXTLK_API_TOKEN not configured in .env' };
    }

    const formattedRecipient = formatSriLankanPhoneNumber(to);
    if (!formattedRecipient) {
      console.warn(`[Aleyna SMS Service] Invalid or empty recipient phone number: "${to}". SMS was not sent.`);
      return { success: false, skipped: true, message: 'Invalid recipient phone number' };
    }

    const payload = {
      recipient: formattedRecipient,
      sender_id: senderId,
      type: 'plain',
      message: message.trim()
    };

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiToken.trim()}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const responseData = await response.json().catch(() => null);

    if (!response.ok) {
      const errMsg = responseData?.message || responseData?.error || `HTTP ${response.status} ${response.statusText}`;
      console.error(`[Aleyna SMS Service] Text.lk API Error (${response.status}) for ${formattedRecipient}:`, errMsg);
      return { success: false, error: errMsg, details: responseData };
    }

    console.log(`[Aleyna SMS Service] Successfully sent SMS to ${formattedRecipient} via Text.lk. MessageId/Status:`, responseData?.message || responseData?.status || 'Sent');
    return { success: true, data: responseData };
  } catch (error) {
    console.error(`[Aleyna SMS Service] Error sending SMS to ${to}:`, error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Send SMS when customer places a new order
 */
async function sendOrderConfirmationSms({ order }) {
  if (!order || !order.customer || !order.customer.phone) return;

  const phone = order.customer.phone;
  const name = order.customer.firstName || order.customer.name || 'Valued Customer';
  const orderNumber = order.orderNumber;
  const total = (order.totalAmount || 0).toLocaleString('en-US');
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

  const message = `Aleyna Clothing: Hi ${name}, your order #${orderNumber} of LKR ${total} has been placed successfully! We are preparing your order. Track: ${clientUrl}/account/orders`;

  return sendSms({ to: phone, message });
}

/**
 * Send SMS when order status or delivery tracking changes
 */
async function sendOrderStatusSms({ order, statusText, trackingNote }) {
  if (!order || !order.customer || !order.customer.phone) return;

  const phone = order.customer.phone;
  const name = order.customer.firstName || order.customer.name || 'Valued Customer';
  const orderNumber = order.orderNumber;
  const currentStatus = statusText || order.status || 'Updated';
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

  let statusMsg = '';
  if (currentStatus === 'Processing') {
    statusMsg = `Your order #${orderNumber} is now being processed and packed.`;
  } else if (currentStatus === 'Shipped' || currentStatus === 'Delivering') {
    const courierInfo = order.deliveryTracking?.service ? ` via ${order.deliveryTracking.service}` : '';
    const trackingInfo = order.deliveryTracking?.trackingId ? ` (Tracking: ${order.deliveryTracking.trackingId})` : '';
    statusMsg = `Exciting news! Your order #${orderNumber} has been dispatched${courierInfo}${trackingInfo}.`;
  } else if (currentStatus === 'Completed') {
    statusMsg = `Your order #${orderNumber} has been successfully delivered. Thank you for shopping with Aleyna Clothing!`;
  } else if (currentStatus === 'Cancelled') {
    statusMsg = `Your order #${orderNumber} has been cancelled. Please contact support if you need assistance.`;
  } else {
    statusMsg = `Your order #${orderNumber} status is now: ${currentStatus}.`;
  }

  if (trackingNote) {
    statusMsg += ` Details: ${trackingNote}.`;
  }

  const message = `Aleyna Clothing: Hi ${name}, ${statusMsg} View details: ${clientUrl}/account/orders`;

  return sendSms({ to: phone, message });
}

module.exports = {
  formatSriLankanPhoneNumber,
  sendSms,
  sendOrderConfirmationSms,
  sendOrderStatusSms
};

