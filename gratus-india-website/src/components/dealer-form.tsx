"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle, Building2 } from "lucide-react";

interface FormData {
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
  agreesToTerms: boolean;
}

export default function DealerForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    businessName: "",
    businessType: "",
    city: "",
    state: "",
    pincode: "",
    investmentCapacity: "",
    experience: "",
    agreesToTerms: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState<string>("");

  useEffect(() => {
    if (isSubmitted && !applicationId) {
      setApplicationId(`GRT-${Date.now().toString().slice(-6)}`);
    }
  }, [isSubmitted, applicationId]);

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
    // Clear general error when user starts typing
    if (errors.general) {
      setErrors(prev => ({ ...prev, general: "" }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.businessName.trim()) newErrors.businessName = "Business name is required";
    if (!formData.businessType) newErrors.businessType = "Business type is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.pincode.trim()) newErrors.pincode = "PIN code is required";
    if (!formData.investmentCapacity) newErrors.investmentCapacity = "Investment capacity is required";
    if (!formData.agreesToTerms) newErrors.agreesToTerms = "You must agree to terms and conditions";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/dealer-application', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setApplicationId(result.applicationId);
        setIsSubmitted(true);
      } else {
        // Handle validation errors from server
        if (result.errors) {
          setErrors(result.errors);
        } else {
          // Show general error message
          setErrors({
            general: result.message || 'An error occurred while submitting your application. Please try again.'
          });
        }
      }
    } catch {
      setErrors({
        general: 'Network error: Please check your connection and try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Application Submitted Successfully!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for your interest in becoming a Gratus dealer. We have sent confirmation details 
            to your email address. Our business development team will review your application and contact 
            you within 2-3 business days.
          </p>
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-800">
              <strong>Application ID:</strong> {applicationId || "Generating..."}
            </p>
            <p className="text-sm text-blue-800 mt-1">
              Please save this ID for future reference.
            </p>
          </div>
          <Button onClick={() => {
            setIsSubmitted(false);
            setFormData({
              fullName: "",
              email: "",
              phone: "",
              businessName: "",
              businessType: "",
              city: "",
              state: "",
              pincode: "",
              investmentCapacity: "",
              experience: "",
              agreesToTerms: false,
            });
          }}>
            Submit Another Application
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader className="text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Building2 className="h-8 w-8 text-blue-600" />
        </div>
        <h2 className="text-xl sm:text-2xl font-bold">Dealer Application Form</h2>
        <p className="text-gray-600 mt-2 text-sm sm:text-base">
          Fill out this form to start your journey as a Gratus authorized dealer.
        </p>
      </CardHeader>
      
      <CardContent className="space-y-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* General error message */}
          {errors.general && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-sm text-red-600">{errors.general}</p>
            </div>
          )}
          {/* Personal Information */}
          <div className="space-y-6">
            <div className="border-b pb-3">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">Personal Information</h3>
              <p className="text-sm text-gray-600">Primary contact details for the application</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-2">
                <label htmlFor="fullName" className="block text-sm font-medium mb-1">Full Name *</label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                  className={`w-full px-3 py-3 min-h-[44px] border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.fullName ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.fullName && (
                  <p className="text-sm text-red-600">{errors.fullName}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium">Email Address *</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className={`w-full px-3 py-3 min-h-[44px] border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.email && (
                  <p className="text-sm text-red-600">{errors.email}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="phone" className="block text-sm font-medium">Phone Number *</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="Enter your mobile number"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className={`w-full px-3 py-3 min-h-[44px] border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.phone ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.phone && (
                  <p className="text-sm text-red-600">{errors.phone}</p>
                )}
              </div>
            </div>
          </div>

          {/* Business Information */}
          <div className="space-y-6">
            <div className="border-b pb-2">
              <h3 className="text-lg font-semibold text-gray-900">Business Information</h3>
              <p className="text-sm text-gray-600">Details about your current business operations</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-2">
                <label htmlFor="businessName" className="block text-sm font-medium">Business Name *</label>
                <input
                  id="businessName"
                  type="text"
                  placeholder="Enter your business name"
                  value={formData.businessName}
                  onChange={(e) => handleInputChange("businessName", e.target.value)}
                  className={`w-full px-3 py-3 min-h-[44px] border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.businessName ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.businessName && (
                  <p className="text-sm text-red-600">{errors.businessName}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="businessType" className="block text-sm font-medium">Business Type *</label>
                <select
                  id="businessType"
                  value={formData.businessType}
                  onChange={(e) => handleInputChange("businessType", e.target.value)}
                  className={`w-full px-3 py-3 min-h-[44px] border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.businessType ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Select business type</option>
                  <option value="retailer">Retailer</option>
                  <option value="distributor">Distributor</option>
                  <option value="wholesaler">Wholesaler</option>
                  <option value="e-commerce">E-commerce Platform</option>
                  <option value="other">Other</option>
                </select>
                {errors.businessType && (
                  <p className="text-sm text-red-600">{errors.businessType}</p>
                )}
              </div>
            </div>
          </div>

          {/* Location Details */}
          <div className="space-y-6">
            <div className="border-b pb-2">
              <h3 className="text-lg font-semibold text-gray-900">Location Details</h3>
              <p className="text-sm text-gray-600">Business location information</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="space-y-2">
                <label htmlFor="city" className="block text-sm font-medium">City *</label>
                <input
                  id="city"
                  type="text"
                  placeholder="Enter city"
                  value={formData.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  className={`w-full px-3 py-3 min-h-[44px] border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.city ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.city && (
                  <p className="text-sm text-red-600">{errors.city}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="state" className="block text-sm font-medium">State *</label>
                <input
                  id="state"
                  type="text"
                  placeholder="Enter state"
                  value={formData.state}
                  onChange={(e) => handleInputChange("state", e.target.value)}
                  className={`w-full px-3 py-3 min-h-[44px] border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.state ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.state && (
                  <p className="text-sm text-red-600">{errors.state}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="pincode" className="block text-sm font-medium">PIN Code *</label>
                <input
                  id="pincode"
                  type="text"
                  placeholder="Enter PIN code"
                  value={formData.pincode}
                  onChange={(e) => handleInputChange("pincode", e.target.value)}
                  className={`w-full px-3 py-3 min-h-[44px] border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.pincode ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.pincode && (
                  <p className="text-sm text-red-600">{errors.pincode}</p>
                )}
              </div>
            </div>
          </div>

          {/* Investment & Experience */}
          <div className="space-y-6">
            <div className="border-b pb-2">
              <h3 className="text-lg font-semibold text-gray-900">Business Details</h3>
              <p className="text-sm text-gray-600">Investment capacity and experience</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-2">
                <label htmlFor="investmentCapacity" className="block text-sm font-medium">Investment Capacity *</label>
                <select
                  id="investmentCapacity"
                  value={formData.investmentCapacity}
                  onChange={(e) => handleInputChange("investmentCapacity", e.target.value)}
                  className={`w-full px-3 py-3 min-h-[44px] border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.investmentCapacity ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Select investment range</option>
                  <option value="5-10-lakhs">₹5-10 Lakhs</option>
                  <option value="10-25-lakhs">₹10-25 Lakhs</option>
                  <option value="25-50-lakhs">₹25-50 Lakhs</option>
                  <option value="50-1-crore">₹50 Lakhs - 1 Crore</option>
                  <option value="1-crore-plus">₹1 Crore+</option>
                </select>
                {errors.investmentCapacity && (
                  <p className="text-sm text-red-600">{errors.investmentCapacity}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="experience" className="block text-sm font-medium">Relevant Experience</label>
                <textarea
                  id="experience"
                  placeholder="Describe your experience in appliances or related industries"
                  value={formData.experience}
                  onChange={(e) => handleInputChange("experience", e.target.value)}
                  rows={3}
                  className="w-full px-3 py-3 min-h-[44px] border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Terms Agreement */}
          <div className="space-y-4">
            <div className="border-b pb-2">
              <h3 className="text-lg font-semibold text-gray-900">Terms & Agreements</h3>
            </div>
            
            <div className="flex items-start space-x-3">
              <input
                id="agreesToTerms"
                type="checkbox"
                checked={formData.agreesToTerms}
                onChange={(e) => handleInputChange("agreesToTerms", e.target.checked)}
                className="w-4 h-4 mt-1 mr-2 flex-shrink-0"
              />
              <div>
                <label htmlFor="agreesToTerms" className="text-sm font-normal cursor-pointer leading-relaxed">
                  I agree to the terms and conditions and privacy policy *
                </label>
                {errors.agreesToTerms && (
                  <p className="text-sm text-red-600">{errors.agreesToTerms}</p>
                )}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <div className="bg-blue-50 rounded-lg p-4 sm:p-6 mb-6">
              <p className="text-sm text-blue-800 flex items-start">
                <span className="mr-2">ℹ️</span>
                Please ensure all information is accurate as this will be used for business verification. 
                Our team will contact you within 2-3 business days after review.
              </p>
            </div>
            
            <div className="flex justify-center">
              <Button 
                type="submit" 
                size="lg" 
                disabled={isSubmitting}
                className="min-w-48"
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}