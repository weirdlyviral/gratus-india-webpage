import { Resend } from 'resend';

// Initialize Resend client
const resend = new Resend(process.env.RESEND_API_KEY);

// Email configuration
const EMAIL_CONFIG = {
  from: process.env.EMAIL_FROM!,
  adminEmail: process.env.ADMIN_EMAIL!,
  replyTo: process.env.REPLY_TO_EMAIL!,
};

// Types for email data
interface DealerApplicationEmailData {
  applicationId: string;
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: string;
  city: string;
  state: string;
  pincode: string;
  investmentCapacity: string;
  experience: string;
  submittedAt: string;
}

// Admin notification email template
function createAdminNotificationEmail(data: DealerApplicationEmailData) {
  const subject = `New Dealer Application - ${data.applicationId}`;
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Dealer Application</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #3B82F6 0%, #1E40AF 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #f8fafc; padding: 30px; border-radius: 0 0 8px 8px; }
        .section { background: white; margin: 20px 0; padding: 20px; border-radius: 6px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
        .section h3 { margin-top: 0; color: #1e40af; border-bottom: 2px solid #e5e7eb; padding-bottom: 8px; }
        .info-grid { display: grid; grid-template-columns: 1fr 2fr; gap: 12px; margin: 15px 0; }
        .info-label { font-weight: bold; color: #374151; }
        .info-value { color: #111827; }
        .highlight { background: #dbeafe; padding: 15px; border-radius: 6px; border-left: 4px solid #3B82F6; }
        .priority { color: #dc2626; font-weight: bold; }
        .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🚀 New Dealer Application Received</h1>
          <p>Application ID: <strong>${data.applicationId}</strong></p>
        </div>
        
        <div class="content">
          <div class="highlight">
            <p><span class="priority">Priority:</span> New dealer application requires review</p>
            <p><strong>Submitted:</strong> ${new Date(data.submittedAt).toLocaleString('en-IN', {
              timeZone: 'Asia/Kolkata',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}</p>
          </div>

          <div class="section">
            <h3>👤 Personal Information</h3>
            <div class="info-grid">
              <span class="info-label">Full Name:</span>
              <span class="info-value">${data.fullName}</span>
              <span class="info-label">Email:</span>
              <span class="info-value">${data.email}</span>
              <span class="info-label">Phone:</span>
              <span class="info-value">${data.phone}</span>
            </div>
          </div>

          <div class="section">
            <h3>🏢 Business Information</h3>
            <div class="info-grid">
              <span class="info-label">Business Name:</span>
              <span class="info-value">${data.businessName}</span>
              <span class="info-label">Business Type:</span>
              <span class="info-value">${data.businessType.charAt(0).toUpperCase() + data.businessType.slice(1)}</span>
              <span class="info-label">Investment Capacity:</span>
              <span class="info-value">${data.investmentCapacity.replace('-', ' - ').replace('lakhs', ' Lakhs').replace('crore', ' Crore')}</span>
            </div>
          </div>

          <div class="section">
            <h3>📍 Location Details</h3>
            <div class="info-grid">
              <span class="info-label">City:</span>
              <span class="info-value">${data.city}</span>
              <span class="info-label">State:</span>
              <span class="info-value">${data.state}</span>
              <span class="info-label">PIN Code:</span>
              <span class="info-value">${data.pincode}</span>
            </div>
          </div>

          ${data.experience ? `
          <div class="section">
            <h3>💼 Experience</h3>
            <p style="background: #f9fafb; padding: 15px; border-radius: 6px; border-left: 3px solid #10b981;">
              ${data.experience}
            </p>
          </div>
          ` : ''}

          <div class="section">
            <h3>🎯 Next Steps</h3>
            <ul style="margin: 0; padding-left: 20px;">
              <li>Review application within 24 hours</li>
              <li>Verify business credentials and location</li>
              <li>Contact applicant for initial discussion</li>
              <li>Schedule territory evaluation if suitable</li>
            </ul>
          </div>

          <div class="footer">
            <p>This email was automatically generated from the Gratus India website.</p>
            <p>Application received on ${new Date(data.submittedAt).toLocaleDateString('en-IN')}</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  return { subject, html };
}

// User confirmation email template
function createUserConfirmationEmail(data: DealerApplicationEmailData) {
  const subject = `Application Received - Welcome to Gratus India Partnership Program`;
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Application Confirmation</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #f0fdf4; padding: 30px; border-radius: 0 0 8px 8px; }
        .section { background: white; margin: 20px 0; padding: 20px; border-radius: 6px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
        .success-badge { background: #dcfce7; color: #166534; padding: 12px 20px; border-radius: 20px; display: inline-block; font-weight: bold; }
        .highlight { background: #e0f2fe; padding: 20px; border-radius: 6px; border-left: 4px solid #0284c7; margin: 20px 0; }
        .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
        .cta-button { background: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold; margin: 10px 5px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✅ Application Successfully Submitted!</h1>
          <div class="success-badge">Thank you for your interest in partnering with Gratus India</div>
        </div>
        
        <div class="content">
          <p>Dear ${data.fullName},</p>
          
          <p>We have successfully received your dealer application for <strong>${data.businessName}</strong>. Thank you for your interest in becoming an authorized Gratus dealer in ${data.city}, ${data.state}.</p>

          <div class="highlight">
            <h3>📋 Your Application Details</h3>
            <p><strong>Application ID:</strong> ${data.applicationId}</p>
            <p><strong>Submitted Date:</strong> ${new Date(data.submittedAt).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}</p>
            <p><strong>Business Type:</strong> ${data.businessType.charAt(0).toUpperCase() + data.businessType.slice(1)}</p>
            <p><strong>Investment Range:</strong> ${data.investmentCapacity.replace('-', ' - ').replace('lakhs', ' Lakhs').replace('crore', ' Crore')}</p>
            <p style="color: #dc2626;"><strong>Please save this Application ID for your records.</strong></p>
          </div>

          <div class="section">
            <h3>🚀 What Happens Next?</h3>
            <ol style="margin: 0; padding-left: 20px;">
              <li><strong>Application Review (1-2 days):</strong> Our business development team will review your application and business credentials.</li>
              <li><strong>Initial Contact (2-3 days):</strong> A team member will reach out to discuss your partnership goals and answer any questions.</li>
              <li><strong>Business Evaluation:</strong> We'll assess territory availability and partnership compatibility.</li>
              <li><strong>Partnership Discussion:</strong> If suitable, we'll discuss terms, support, and next steps.</li>
            </ol>
          </div>

          <div class="section">
            <h3>📞 Need Immediate Assistance?</h3>
            <p>If you have any urgent questions about your application, please don't hesitate to contact us:</p>
            <p>
              📧 Email: <a href="mailto:${EMAIL_CONFIG.replyTo}">${EMAIL_CONFIG.replyTo}</a><br>
              📱 Phone: +91-XXX-XXX-XXXX (Business Hours: 9 AM - 6 PM IST)
            </p>
          </div>

          <div class="section" style="text-align: center;">
            <h3>🌟 Why Partner with Gratus?</h3>
            <ul style="text-align: left; display: inline-block; margin: 0;">
              <li>15 years of proven success in UAE market</li>
              <li>Comprehensive marketing and technical support</li>
              <li>Exclusive territory rights</li>
              <li>Competitive dealer margins</li>
              <li>Quality products with international standards</li>
            </ul>
          </div>

          <div style="text-align: center; margin: 30px 0;">
            <a href="https://gratusworld.in/about" class="cta-button">Learn More About Gratus</a>
            <a href="https://gratusworld.in/products" class="cta-button">View Our Products</a>
          </div>

          <div class="footer">
            <p>Thank you for choosing Gratus India as your potential business partner.</p>
            <p>We look forward to building a successful partnership together!</p>
            <p style="margin-top: 20px; font-size: 12px;">
              This is an automated confirmation email. Please do not reply directly to this email.
            </p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  return { subject, html };
}

// Send admin notification email
export async function sendAdminNotification(data: DealerApplicationEmailData) {
  const { subject, html } = createAdminNotificationEmail(data);
  
  try {
    const result = await resend.emails.send({
      from: EMAIL_CONFIG.from,
      to: EMAIL_CONFIG.adminEmail,
      replyTo: data.email,
      subject: subject,
      html: html,
      tags: [
        { name: 'category', value: 'dealer-application' },
        { name: 'type', value: 'admin-notification' },
        { name: 'application-id', value: data.applicationId }
      ]
    });

    return { success: true, data: result };
  } catch (error) {
    console.error('Failed to send admin notification:', error);
    return { success: false, error };
  }
}

// Send user confirmation email
export async function sendUserConfirmation(data: DealerApplicationEmailData) {
  const { subject, html } = createUserConfirmationEmail(data);
  
  try {
    const result = await resend.emails.send({
      from: EMAIL_CONFIG.from,
      to: data.email,
      replyTo: EMAIL_CONFIG.replyTo,
      subject: subject,
      html: html,
      tags: [
        { name: 'category', value: 'dealer-application' },
        { name: 'type', value: 'user-confirmation' },
        { name: 'application-id', value: data.applicationId }
      ]
    });

    return { success: true, data: result };
  } catch (error) {
    console.error('Failed to send user confirmation:', error);
    return { success: false, error };
  }
}

// Send both emails
export async function sendApplicationEmails(data: DealerApplicationEmailData) {
  const results = await Promise.allSettled([
    sendAdminNotification(data),
    sendUserConfirmation(data)
  ]);

  const adminResult = results[0];
  const userResult = results[1];

  return {
    admin: adminResult.status === 'fulfilled' ? adminResult.value : { success: false, error: adminResult.reason },
    user: userResult.status === 'fulfilled' ? userResult.value : { success: false, error: userResult.reason },
    bothSent: adminResult.status === 'fulfilled' && userResult.status === 'fulfilled' && 
               adminResult.value.success && userResult.value.success
  };
}