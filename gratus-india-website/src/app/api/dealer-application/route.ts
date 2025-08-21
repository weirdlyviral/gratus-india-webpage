import { NextRequest, NextResponse } from 'next/server';
import { writeClient } from '@/lib/sanity';
import { sendApplicationEmails } from '@/lib/email';

// Server-side validation function
function validateApplicationData(data: Record<string, unknown>): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  // Required field validation
  const fullName = typeof data.fullName === 'string' ? data.fullName : '';
  const email = typeof data.email === 'string' ? data.email : '';
  const phone = typeof data.phone === 'string' ? data.phone : '';
  const businessName = typeof data.businessName === 'string' ? data.businessName : '';
  const businessType = typeof data.businessType === 'string' ? data.businessType : '';
  const city = typeof data.city === 'string' ? data.city : '';
  const state = typeof data.state === 'string' ? data.state : '';
  const pincode = typeof data.pincode === 'string' ? data.pincode : '';
  const investmentCapacity = typeof data.investmentCapacity === 'string' ? data.investmentCapacity : '';

  if (!fullName.trim()) errors.fullName = "Full name is required";
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address";
  }
  if (!phone.trim()) errors.phone = "Phone number is required";
  if (!businessName.trim()) errors.businessName = "Business name is required";
  if (!businessType) errors.businessType = "Business type is required";
  if (!city.trim()) errors.city = "City is required";
  if (!state.trim()) errors.state = "State is required";
  if (!pincode.trim()) errors.pincode = "PIN code is required";
  if (!investmentCapacity) errors.investmentCapacity = "Investment capacity is required";
  if (!data.agreesToTerms) errors.agreesToTerms = "You must agree to terms and conditions";

  // Business type validation
  const validBusinessTypes = ['retailer', 'distributor', 'wholesaler', 'e-commerce', 'other'];
  if (businessType && !validBusinessTypes.includes(businessType)) {
    errors.businessType = "Invalid business type selected";
  }

  // Investment capacity validation
  const validInvestmentRanges = ['5-10-lakhs', '10-25-lakhs', '25-50-lakhs', '50-1-crore', '1-crore-plus'];
  if (investmentCapacity && !validInvestmentRanges.includes(investmentCapacity)) {
    errors.investmentCapacity = "Invalid investment capacity selected";
  }

  // Phone number format validation (basic)
  if (phone && !/^\+?[1-9]\d{9,14}$/.test(phone.replace(/\s+/g, ''))) {
    errors.phone = "Please enter a valid phone number";
  }

  // PIN code validation (Indian PIN codes are 6 digits)
  if (pincode && !/^\d{6}$/.test(pincode)) {
    errors.pincode = "Please enter a valid 6-digit PIN code";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

// Generate application ID
function generateApplicationId(): string {
  const timestamp = Date.now().toString().slice(-6);
  const randomSuffix = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `GRT-${timestamp}-${randomSuffix}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the request data
    const { isValid, errors } = validateApplicationData(body);
    
    if (!isValid) {
      return NextResponse.json(
        { 
          success: false, 
          message: "Validation failed", 
          errors 
        },
        { status: 400 }
      );
    }

    // Generate unique application ID
    const applicationId = generateApplicationId();

    // Prepare data for Sanity
    const dealerApplication = {
      _type: 'dealerApplication',
      applicationId,
      status: 'pending',
      submittedAt: new Date().toISOString(),
      
      // Personal Information
      fullName: body.fullName.trim(),
      email: body.email.trim().toLowerCase(),
      phone: body.phone.trim(),
      
      // Business Information
      businessName: body.businessName.trim(),
      businessType: body.businessType,
      
      // Location Details
      city: body.city.trim(),
      state: body.state.trim(),
      pincode: body.pincode.trim(),
      
      // Business Details
      investmentCapacity: body.investmentCapacity,
      experience: body.experience?.trim() || '',
      
      // Agreement
      agreesToTerms: body.agreesToTerms,
      
      // Metadata
      source: 'website',
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: request.headers.get('user-agent') || 'unknown'
    };

    // Save to Sanity
    const result = await writeClient.create(dealerApplication);

    // Send notification emails
    const emailData = {
      applicationId,
      fullName: dealerApplication.fullName,
      email: dealerApplication.email,
      phone: dealerApplication.phone,
      businessName: dealerApplication.businessName,
      businessType: dealerApplication.businessType,
      city: dealerApplication.city,
      state: dealerApplication.state,
      pincode: dealerApplication.pincode,
      investmentCapacity: dealerApplication.investmentCapacity,
      experience: dealerApplication.experience,
      submittedAt: dealerApplication.submittedAt
    };

    // Send emails (don't wait for completion to avoid delays)
    sendApplicationEmails(emailData).catch(error => {
      console.error('Failed to send application emails:', error);
      // Note: We don't fail the entire request if emails fail
    });

    // Return success response
    return NextResponse.json({
      success: true,
      message: "Application submitted successfully",
      applicationId: applicationId,
      data: {
        id: result._id,
        applicationId: applicationId,
        submittedAt: dealerApplication.submittedAt
      }
    });

  } catch (error) {
    console.error('Error processing dealer application:', error);
    
    // Return generic error to avoid exposing internal details
    return NextResponse.json(
      { 
        success: false, 
        message: "An error occurred while processing your application. Please try again later.",
        error: process.env.NODE_ENV === 'development' ? String(error) : undefined
      },
      { status: 500 }
    );
  }
}

// Handle unsupported methods
export async function GET() {
  return NextResponse.json(
    { message: "Method not allowed" },
    { status: 405 }
  );
}