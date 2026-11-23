const nodemailer = require('nodemailer');

/**
 * Configure Nodemailer Transporter
 * Supports Gmail (service: 'gmail' + App Password) or any SMTP provider (Host, Port, User, Pass)
 */
function createTransporter() {
  const {
    EMAIL_SERVICE,
    EMAIL_HOST,
    EMAIL_PORT,
    EMAIL_SECURE,
    EMAIL_USER,
    EMAIL_PASS
  } = process.env;

  if (!EMAIL_USER || !EMAIL_PASS) {
    return null;
  }

  const cleanPass = EMAIL_PASS.replace(/\s+/g, '');

  if (EMAIL_SERVICE && EMAIL_SERVICE.toLowerCase() === 'gmail') {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: EMAIL_USER.trim(),
        pass: cleanPass
      }
    });
  }

  return nodemailer.createTransport({
    host: EMAIL_HOST || 'smtp.gmail.com',
    port: parseInt(EMAIL_PORT || '587', 10),
    secure: EMAIL_SECURE === 'true' || EMAIL_PORT === '465',
    auth: {
      user: EMAIL_USER.trim(),
      pass: cleanPass
    }
  });
}

/**
 * Core sendEmail helper
 */
async function sendEmail({ to, subject, html, text }) {
  try {
    const transporter = createTransporter();

    if (!transporter) {
      console.warn(`[Aleyna Email Service] SMTP not configured in .env (EMAIL_USER / EMAIL_PASS missing). Skipped sending email "${subject}" to ${to}.`);
      return { success: false, skipped: true, message: 'SMTP not configured' };
    }

    const fromAddress = process.env.EMAIL_FROM || `"Aleyna Clothing" <${process.env.EMAIL_USER}>`;

    const info = await transporter.sendMail({
      from: fromAddress,
      to,
      subject,
      text: text || '',
      html
    });

    console.log(`[Aleyna Email Service] Successfully sent email "${subject}" to ${to}. MessageId: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(`[Aleyna Email Service] Error sending email to ${to}:`, error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Standard Email Shell Template with Aleyna Clothing branding
 */
function getEmailTemplate({ preheader, title, subtitle, contentHtml, ctaText, ctaUrl }) {
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  const buttonHtml = ctaText && ctaUrl ? `
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" style="margin: 28px 0;">
      <tr>
        <td align="center">
          <a href="${ctaUrl}" target="_blank" style="display: inline-block; background-color: #121212; color: #FFFFFF; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1.5px; text-decoration: none; padding: 14px 32px; border-radius: 4px; border: 1px solid #121212;">
            ${ctaText}
          </a>
        </td>
      </tr>
    </table>
  ` : '';

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title || 'Aleyna Clothing'}</title>
  <style>
    body { margin: 0; padding: 0; background-color: #F8F8F8; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; color: #222222; }
    table { border-collapse: collapse; }
    @media only screen and (max-width: 620px) {
      .container { width: 100% !important; padding: 16px !important; }
      .content-box { padding: 24px 18px !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #F8F8F8;">
  <span style="display:none;font-size:1px;color:#fff;max-height:0;">${preheader || title}</span>

  <table width="100%" border="0" cellpadding="0" cellspacing="0" style="background-color: #F8F8F8; padding: 30px 10px;">
    <tr>
      <td align="center">
        <table class="container" width="600" border="0" cellpadding="0" cellspacing="0" style="max-width: 600px; width: 100%;">
          
          <!-- BRAND HEADER -->
          <tr>
            <td align="center" style="padding: 24px 0 20px 0;">
              <a href="${clientUrl}" target="_blank" style="text-decoration: none;">
                <div style="font-size: 26px; font-weight: 700; letter-spacing: 4px; color: #121212; text-transform: uppercase; font-family: 'Georgia', serif;">
                  ALEYNA
                </div>
                <div style="font-size: 10px; font-weight: 500; letter-spacing: 3px; color: #888888; text-transform: uppercase; margin-top: 2px;">
                  CLOTHING
                </div>
              </a>
            </td>
          </tr>

          <!-- MAIN CARD -->
          <tr>
            <td style="background-color: #FFFFFF; border-radius: 8px; border: 1px solid #EBEBEB; overflow: hidden; box-shadow: 0 4px 14px rgba(0,0,0,0.03);">
              
              <!-- TOP ACCENT BAR -->
              <div style="height: 3px; background: linear-gradient(90deg, #121212, #96482A, #121212);"></div>

              <div class="content-box" style="padding: 36px 36px 32px 36px;">
                ${title ? `<h1 style="margin: 0 0 8px 0; font-size: 22px; font-weight: 600; color: #111111; letter-spacing: -0.2px;">${title}</h1>` : ''}
                ${subtitle ? `<p style="margin: 0 0 22px 0; font-size: 14px; color: #666666; line-height: 1.5;">${subtitle}</p>` : ''}

                <div style="font-size: 14px; line-height: 1.6; color: #333333;">
                  ${contentHtml}
                </div>

                ${buttonHtml}

                <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #EEEEEE; font-size: 13px; color: #777777;">
                  Warm regards,<br>
                  <strong style="color: #121212;">The Aleyna Clothing Team</strong>
                </div>
              </div>
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td align="center" style="padding: 24px 10px; font-size: 11px; color: #999999; line-height: 1.6;">
              <p style="margin: 0 0 8px 0;">
                Need help? Contact our concierge team at <a href="mailto:${process.env.EMAIL_USER || 'aleynaclothingstore@gmail.com'}" style="color: #666666; text-decoration: underline;">${process.env.EMAIL_USER || 'aleynaclothingstore@gmail.com'}</a>
              </p>
              <p style="margin: 0 0 4px 0;">
                © ${new Date().getFullYear()} Aleyna Clothing. All rights reserved.
              </p>
              <p style="margin: 0; font-size: 10px; color: #AAAAAA;">
                This is an automated notification regarding your account and orders on Aleyna Clothing.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

/**
 * 1. Send Welcome Email upon new user registration
 */
async function sendWelcomeEmail({ to, firstName, lastName }) {
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  const name = firstName || 'Valued Customer';

  const html = getEmailTemplate({
    preheader: `Welcome to Aleyna Clothing, ${name}! Your account is now active.`,
    title: `Welcome to Aleyna Clothing`,
    subtitle: `We are thrilled to welcome you to our community of contemporary fashion.`,
    contentHtml: `
      <p>Hello <strong>${name}</strong>,</p>
      <p>Your new account has been successfully created with the email address: <strong>${to}</strong>.</p>
      <p>With your Aleyna account, you can:</p>
      <ul style="padding-left: 20px; margin: 12px 0;">
        <li style="margin-bottom: 6px;">Browse and shop our latest luxury clothing collections.</li>
        <li style="margin-bottom: 6px;">Track your live orders and delivery status seamlessly.</li>
        <li style="margin-bottom: 6px;">Manage your shipping details and order history.</li>
        <li>Enjoy exclusive previews and seasonal offers.</li>
      </ul>
      <p>Click below to explore our signature styles and newest drops.</p>
    `,
    ctaText: 'Explore Collections',
    ctaUrl: `${clientUrl}/collections`
  });

  return sendEmail({
    to,
    subject: `Welcome to Aleyna Clothing, ${name}!`,
    html
  });
}

/**
 * 2. Send Login Notification Email
 */
async function sendLoginNotificationEmail({ to, firstName, ip, userAgent, time }) {
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  const name = firstName || 'Valued Customer';
  const loginTime = time || new Date().toLocaleString('en-US', { timeZoneName: 'short' });

  const html = getEmailTemplate({
    preheader: `New sign-in to your Aleyna Clothing account.`,
    title: `Security Notice: Successful Sign-In`,
    subtitle: `We detected a recent sign-in to your Aleyna Clothing account.`,
    contentHtml: `
      <p>Hello <strong>${name}</strong>,</p>
      <p>Your account was just logged in to on <strong>${loginTime}</strong>.</p>
      
      <div style="background-color: #F9F9F9; border-left: 3px solid #121212; padding: 14px 18px; margin: 18px 0; border-radius: 0 4px 4px 0; font-size: 13px;">
        <p style="margin: 0 0 6px 0;"><strong>Account Email:</strong> ${to}</p>
        <p style="margin: 0 0 6px 0;"><strong>Time:</strong> ${loginTime}</p>
        ${ip ? `<p style="margin: 0 0 6px 0;"><strong>IP Address:</strong> ${ip}</p>` : ''}
        ${userAgent ? `<p style="margin: 0;"><strong>Device / Browser:</strong> ${userAgent}</p>` : ''}
      </div>

      <p style="font-size: 13px; color: #555555;">
        If this was you, you can safely disregard this message. If you did not sign in or suspect unauthorized activity, please immediately reset your password and contact our support team.
      </p>
    `,
    ctaText: 'Manage Your Account',
    ctaUrl: `${clientUrl}/account`
  });

  return sendEmail({
    to,
    subject: `Security Alert: New Sign-In to your Aleyna Clothing Account`,
    html
  });
}

/**
 * 3. Send Order Confirmation Email when customer places an order
 */
async function sendOrderConfirmationEmail({ order }) {
  if (!order || !order.customer || !order.customer.email) return;

  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  const { orderNumber, customer, items = [], subtotal, shippingCost, totalAmount, payment, shippingAddress } = order;
  const name = customer.firstName || customer.name || 'Valued Customer';

  const itemsRows = items.map(item => `
    <tr>
      <td style="padding: 12px 8px; border-bottom: 1px solid #EEEEEE; font-size: 13px;">
        <strong>${item.name}</strong><br>
        <span style="color: #777777; font-size: 12px;">Size: ${item.size || 'M'} | Color: ${item.color || 'Default'} | Qty: ${item.quantity || 1}</span>
      </td>
      <td align="right" style="padding: 12px 8px; border-bottom: 1px solid #EEEEEE; font-size: 13px; font-weight: 600; white-space: nowrap;">
        LKR ${(item.price * (item.quantity || 1)).toLocaleString('en-US')}
      </td>
    </tr>
  `).join('');

  const contentHtml = `
    <p>Dear <strong>${name}</strong>,</p>
    <p>Thank you for shopping with <strong>Aleyna Clothing</strong>! We have received your order <strong>#${orderNumber}</strong> and it is now being carefully prepared by our team.</p>
    
    <div style="margin: 22px 0 10px 0;">
      <h3 style="margin: 0 0 10px 0; font-size: 15px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; color: #121212;">Order Summary (#${orderNumber})</h3>
      <table width="100%" border="0" cellpadding="0" cellspacing="0" style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr style="background-color: #F7F7F7;">
            <th align="left" style="padding: 8px; font-size: 11px; text-transform: uppercase; color: #777777; letter-spacing: 1px;">Item</th>
            <th align="right" style="padding: 8px; font-size: 11px; text-transform: uppercase; color: #777777; letter-spacing: 1px;">Price</th>
          </tr>
        </thead>
        <tbody>
          ${itemsRows}
        </tbody>
        <tfoot>
          <tr>
            <td style="padding: 10px 8px 4px 8px; font-size: 13px; color: #666666;">Subtotal</td>
            <td align="right" style="padding: 10px 8px 4px 8px; font-size: 13px; color: #333333;">LKR ${(subtotal || 0).toLocaleString('en-US')}</td>
          </tr>
          <tr>
            <td style="padding: 4px 8px; font-size: 13px; color: #666666;">Shipping</td>
            <td align="right" style="padding: 4px 8px; font-size: 13px; color: #333333;">${shippingCost ? `LKR ${shippingCost.toLocaleString('en-US')}` : 'Free'}</td>
          </tr>
          <tr>
            <td style="padding: 10px 8px; font-size: 15px; font-weight: 700; color: #121212; border-top: 1px solid #DDD;">Total Amount</td>
            <td align="right" style="padding: 10px 8px; font-size: 15px; font-weight: 700; color: #121212; border-top: 1px solid #DDD;">LKR ${(totalAmount || 0).toLocaleString('en-US')}</td>
          </tr>
        </tfoot>
      </table>
    </div>

    <div style="background-color: #FAFAFA; border: 1px solid #EEEEEE; border-radius: 6px; padding: 16px; margin: 20px 0;">
      <h4 style="margin: 0 0 8px 0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; color: #444444;">Shipping Address</h4>
      <p style="margin: 0; font-size: 13px; color: #555555; line-height: 1.5;">
        ${shippingAddress?.street ? `${shippingAddress.street}<br>` : ''}
        ${shippingAddress?.city ? `${shippingAddress.city}, ` : ''}${shippingAddress?.postalCode || ''}<br>
        ${shippingAddress?.country || 'Sri Lanka'}
      </p>
      <p style="margin: 10px 0 0 0; font-size: 12px; color: #777777;">
        <strong>Payment:</strong> ${(payment?.method || 'Card').toUpperCase()} (${payment?.status || 'Paid'})
      </p>
    </div>
  `;

  const html = getEmailTemplate({
    preheader: `Thank you for your order #${orderNumber} at Aleyna Clothing!`,
    title: `Order Confirmed: #${orderNumber}`,
    subtitle: `We've received your order and are getting it ready for shipment.`,
    contentHtml,
    ctaText: 'View Order Status',
    ctaUrl: `${clientUrl}/account/orders`
  });

  return sendEmail({
    to: customer.email,
    subject: `Order Confirmed: #${orderNumber} - Aleyna Clothing`,
    html
  });
}

/**
 * 4. Send Order Status Update Email (Processing, Delivering, Shipped, Completed, Cancelled)
 */
async function sendOrderStatusEmail({ order, statusText, trackingNote }) {
  if (!order || !order.customer || !order.customer.email) return;

  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  const { orderNumber, customer, status, deliveryTracking } = order;
  const name = customer.firstName || customer.name || 'Valued Customer';
  const currentStatus = statusText || status || 'Updated';

  let statusDescription = `Your order status has been updated to: <strong>${currentStatus}</strong>.`;
  if (currentStatus === 'Processing') {
    statusDescription = `Your order is currently being prepared and packaged at our warehouse.`;
  } else if (currentStatus === 'Shipped' || currentStatus === 'Delivering') {
    statusDescription = `Exciting news! Your package has been dispatched and is on its way to your destination.`;
  } else if (currentStatus === 'Completed') {
    statusDescription = `Your order has been successfully delivered! We hope you love your new pieces.`;
  } else if (currentStatus === 'Cancelled') {
    statusDescription = `Your order has been cancelled. If a payment was captured, any applicable refund will be processed promptly.`;
  }

  let trackingHtml = '';
  if (deliveryTracking && (deliveryTracking.trackingId || deliveryTracking.service)) {
    trackingHtml = `
      <div style="background-color: #F8F9FA; border: 1px solid #E9ECEF; border-radius: 6px; padding: 14px 18px; margin: 18px 0;">
        <p style="margin: 0 0 6px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #666666;"><strong>Courier Details</strong></p>
        <p style="margin: 0 0 4px 0; font-size: 13px; color: #222222;"><strong>Service:</strong> ${deliveryTracking.service || 'Standard Delivery'}</p>
        ${deliveryTracking.trackingId ? `<p style="margin: 0; font-size: 13px; color: #222222;"><strong>Tracking Number:</strong> <span style="font-family: monospace; background: #FFF; padding: 2px 6px; border-radius: 4px; border: 1px solid #DDD;">${deliveryTracking.trackingId}</span></p>` : ''}
      </div>
    `;
  }

  const contentHtml = `
    <p>Dear <strong>${name}</strong>,</p>
    <p>${statusDescription}</p>
    ${trackingHtml}
    ${trackingNote ? `<p style="font-size: 13px; color: #555555;">${trackingNote}</p>` : ''}
    <p>You can view full tracking and item details anytime in your Aleyna customer dashboard.</p>
  `;

  const html = getEmailTemplate({
    preheader: `Update on Order #${orderNumber}: ${currentStatus}`,
    title: `Order Update: #${orderNumber}`,
    subtitle: `Current Status: ${currentStatus}`,
    contentHtml,
    ctaText: 'Track Order',
    ctaUrl: `${clientUrl}/account/orders`
  });

  return sendEmail({
    to: customer.email,
    subject: `Order #${orderNumber} Update: ${currentStatus} - Aleyna Clothing`,
    html
  });
}

/**
 * 5. Send Newsletter Welcome Email
 */
async function sendNewsletterWelcomeEmail({ email }) {
  if (!email) return;

  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  const contentHtml = `
    <p>Hello,</p>
    <p>Thank you for subscribing to the <strong>Aleyna Clothing</strong> newsletter!</p>
    <p>You are now on our VIP list to be the first to discover our latest seasonal collections, exclusive promotions, style guides, and private member offers.</p>
    <div style="background-color: #FAF5F1; border: 1px solid #EEDDD0; border-radius: 6px; padding: 18px 20px; margin: 24px 0; text-align: center;">
      <p style="margin: 0 0 6px 0; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1.5px; color: #111111;">Exclusive Subscriber Perk</p>
      <p style="margin: 0; font-size: 14px; color: #555555;">Use promo code <strong style="letter-spacing: 2px; color: #111111; background: #FFF; padding: 3px 8px; border: 1px dashed #999; border-radius: 4px;">ALEYNA10</strong> at checkout for 10% off your next order.</p>
    </div>
    <p>Stay inspired and shop effortlessly anytime at our boutique.</p>
  `;

  const html = getEmailTemplate({
    preheader: 'Welcome to the Aleyna Clothing Newsletter!',
    title: 'Welcome to Aleyna Clothing',
    subtitle: 'You are now subscribed to our exclusive updates & private offers.',
    contentHtml,
    ctaText: 'Explore Collections',
    ctaUrl: `${clientUrl}`
  });

  return sendEmail({
    to: email,
    subject: 'Welcome to Aleyna Clothing Newsletter',
    html
  });
}

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  sendLoginNotificationEmail,
  sendOrderConfirmationEmail,
  sendOrderStatusEmail,
  sendNewsletterWelcomeEmail
};

