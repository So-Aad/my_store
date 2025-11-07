'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, AlertCircle, Phone, MapPin, User, MessageSquare } from 'lucide-react';
import Header from '../components/Header';
import { useCart } from '../contexts/CartContext';
import { Order } from '../types/order';

interface FormData {
  fullName: string;
  phoneNumber: string;
  city: string;
  area: string;
  streetAddress: string;
  buildingNumber: string;
  deliveryInstructions: string;
}

interface FormErrors {
  fullName?: string;
  phoneNumber?: string;
  city?: string;
  area?: string;
  streetAddress?: string;
  buildingNumber?: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotalPrice, getTotalItems, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phoneNumber: '',
    city: '',
    area: '',
    streetAddress: '',
    buildingNumber: '',
    deliveryInstructions: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});

  // Redirect if cart is empty
  if (items.length === 0 && !isOrderPlaced) {
    return (
      <div className="font-sans min-h-screen">
        <Header />
        <div className="mx-auto max-w-7xl px-6 sm:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Your cart is empty</h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Add some items to your cart before checking out.
            </p>
            <Link
              href="/products"
              className="mt-4 inline-flex items-center gap-2 text-foreground hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else {
      // Remove all non-digit characters except + at the start
      const cleaned = formData.phoneNumber.trim().replace(/[\s\-\(\)]/g, '');
      // Allow: optional +, then 7-15 digits (can start with 0)
      if (!/^[\+]?[\d]{7,15}$/.test(cleaned)) {
        newErrors.phoneNumber = 'Please enter a valid phone number (7-15 digits)';
      }
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.area.trim()) {
      newErrors.area = 'Area is required';
    }

    if (!formData.streetAddress.trim()) {
      newErrors.streetAddress = 'Street address is required';
    }

    if (!formData.buildingNumber.trim()) {
      newErrors.buildingNumber = 'Building number is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate order number
      const orderNum = `ORD-${Date.now().toString().slice(-6)}`;
      setOrderNumber(orderNum);
      
      // Save order to localStorage
      const order = {
        id: `order-${Date.now()}`,
        orderNumber: orderNum,
        items: items,
        customerInfo: formData,
        status: 'pending' as const,
        total: getTotalPrice(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      // Get existing orders
      const existingOrders = localStorage.getItem('orders');
      const orders = existingOrders ? JSON.parse(existingOrders) : [];
      orders.push(order);
      localStorage.setItem('orders', JSON.stringify(orders));
      
      // Clear cart
      clearCart();
      
      // Show success message
      setIsOrderPlaced(true);
      
    } catch (error) {
      console.error('Error placing order:', error);
      alert('There was an error placing your order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const subtotal = getTotalPrice();
  const shipping = subtotal > 100 ? 0 : 10;
  //const tax = subtotal * 0.08;
  const total = subtotal ;

  if (isOrderPlaced) {
    return (
      <div className="font-sans min-h-screen">
        <Header />
        <div className="mx-auto max-w-7xl px-6 sm:px-8 py-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="mx-auto w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
              </div>
              <h1 className="text-3xl font-bold text-green-900 dark:text-green-100 mb-4">
                Thank you! Your order has been placed.
              </h1>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-2">
                Order Number: <span className="font-semibold text-foreground">{orderNumber}</span>
              </p>
              <p className="text-zinc-600 dark:text-zinc-400">
                Pay when it arrives. We'll contact you soon to confirm delivery details.
              </p>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-0.5">💳</div>
                <div className="text-left">
                  <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                    Cash on Delivery
                  </h3>
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    No online payment required. Pay with cash when your order is delivered to your doorstep.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="font-sans min-h-screen">
      <Header />
      
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Cart
          </Link>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Checkout</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Complete your order with delivery information
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 p-6">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Personal Information
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-md bg-background focus:ring-2 focus:ring-foreground focus:border-transparent transition ${
                        errors.fullName ? 'border-red-500' : 'border-zinc-300 dark:border-zinc-600'
                      }`}
                      placeholder="Enter your full name"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phoneNumber" className="block text-sm font-medium mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-md bg-background focus:ring-2 focus:ring-foreground focus:border-transparent transition ${
                        errors.phoneNumber ? 'border-red-500' : 'border-zinc-300 dark:border-zinc-600'
                      }`}
                      placeholder="Enter your phone number"
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.phoneNumber}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 p-6">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Delivery Address
                </h2>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="city" className="block text-sm font-medium mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        id="city"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-md bg-background focus:ring-2 focus:ring-foreground focus:border-transparent transition ${
                          errors.city ? 'border-red-500' : 'border-zinc-300 dark:border-zinc-600'
                        }`}
                        placeholder="Enter your city"
                      />
                      {errors.city && (
                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle className="h-4 w-4" />
                          {errors.city}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="area" className="block text-sm font-medium mb-2">
                        Area *
                      </label>
                      <input
                        type="text"
                        id="area"
                        value={formData.area}
                        onChange={(e) => handleInputChange('area', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-md bg-background focus:ring-2 focus:ring-foreground focus:border-transparent transition ${
                          errors.area ? 'border-red-500' : 'border-zinc-300 dark:border-zinc-600'
                        }`}
                        placeholder="Enter your area"
                      />
                      {errors.area && (
                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle className="h-4 w-4" />
                          {errors.area}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="streetAddress" className="block text-sm font-medium mb-2">
                        Street Address *
                      </label>
                      <input
                        type="text"
                        id="streetAddress"
                        value={formData.streetAddress}
                        onChange={(e) => handleInputChange('streetAddress', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-md bg-background focus:ring-2 focus:ring-foreground focus:border-transparent transition ${
                          errors.streetAddress ? 'border-red-500' : 'border-zinc-300 dark:border-zinc-600'
                        }`}
                        placeholder="Enter street address"
                      />
                      {errors.streetAddress && (
                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle className="h-4 w-4" />
                          {errors.streetAddress}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="buildingNumber" className="block text-sm font-medium mb-2">
                        Building No. *
                      </label>
                      <input
                        type="text"
                        id="buildingNumber"
                        value={formData.buildingNumber}
                        onChange={(e) => handleInputChange('buildingNumber', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-md bg-background focus:ring-2 focus:ring-foreground focus:border-transparent transition ${
                          errors.buildingNumber ? 'border-red-500' : 'border-zinc-300 dark:border-zinc-600'
                        }`}
                        placeholder="Building number"
                      />
                      {errors.buildingNumber && (
                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle className="h-4 w-4" />
                          {errors.buildingNumber}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Instructions */}
              <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 p-6">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Delivery Instructions (Optional)
                </h2>
                
                <div>
                  <label htmlFor="deliveryInstructions" className="block text-sm font-medium mb-2">
                    Special Instructions
                  </label>
                  <textarea
                    id="deliveryInstructions"
                    value={formData.deliveryInstructions}
                    onChange={(e) => handleInputChange('deliveryInstructions', e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-md bg-background focus:ring-2 focus:ring-foreground focus:border-transparent transition resize-none"
                    placeholder="Any specific delivery instructions, landmarks, or notes for the delivery person..."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-foreground text-background px-8 py-3 rounded-md font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    'Place Order'
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 p-6 sticky top-8">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
              
              {/* Order Items */}
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative w-16 h-16 rounded-md overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                      <Image
                        src={item.imageSrc ?? item.product.imageSrc}
                        alt={item.product.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium truncate">{item.product.name}</h3>
                      <p className="text-xs text-zinc-500">
                        {item.size} • {item.color} • Qty: {item.quantity}
                      </p>
                      <p className="text-sm font-semibold">{item.product.price} DHS</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 border-t border-zinc-200 dark:border-zinc-700 pt-4">
                <div className="flex justify-between text-sm">
                  <span>Subtotal ({getTotalItems()} items)</span>
                  <span>{subtotal.toFixed(2)} DHS</span>
                </div>
                
                
                
                
                
                <div className="border-t border-zinc-200 dark:border-zinc-700 pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span>{total.toFixed(2)} DHS</span>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
                  <Phone className="h-4 w-4" />
                  <span className="text-sm font-medium">Cash on Delivery</span>
                </div>
                <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                  Pay when your order arrives
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
