'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Trash2, Minus, Plus, ShoppingBag } from 'lucide-react';
import Header from '../components/Header';
import { useCart } from '../contexts/CartContext';

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotalPrice, getTotalItems, clearCart } = useCart();
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  const handleQuantityChange = async (itemId: string, newQuantity: number) => {
    setIsUpdating(itemId);
    // Simulate a small delay for better UX
    await new Promise(resolve => setTimeout(resolve, 100));
    updateQuantity(itemId, newQuantity);
    setIsUpdating(null);
  };

  const handleRemoveItem = async (itemId: string) => {
    setIsUpdating(itemId);
    await new Promise(resolve => setTimeout(resolve, 100));
    removeItem(itemId);
    setIsUpdating(null);
  };

  const subtotal = getTotalPrice();
  const shipping = subtotal > 100 ? 0 : 10; 
  //const tax = subtotal * 0.08; 
  const total = subtotal ;

  if (items.length === 0) {
    return (
      <div className="font-sans min-h-screen">
        <Header />
        <div className="mx-auto max-w-7xl px-6 sm:px-8 py-8">
          {/* Breadcrumb */}
          <div className="mb-6">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Continue Shopping
            </Link>
          </div>

          {/* Empty Cart */}
          <div className="text-center py-16">
            <div className="mx-auto w-24 h-24 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-6">
              <ShoppingBag className="h-12 w-12 text-zinc-400" />
            </div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
              Your cart is empty
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 mb-8">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition"
            >
              Start Shopping
            </Link>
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
            href="/products"
            className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Continue Shopping
          </Link>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Shopping Cart</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className={`bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 p-6 transition ${
                    isUpdating === item.id ? 'opacity-50' : ''
                  }`}
                >
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Product Image */}
                    <div className="relative w-full sm:w-32 h-32 sm:h-32 rounded-lg overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                      <Image
                        src={item.imageSrc ?? item.product.imageSrc}
                        alt={item.product.name}
                        fill
                        sizes="(min-width: 640px) 128px, 100vw"
                        className="object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                            {item.product.name}
                          </h3>
                          <div className="mt-1 flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
                            <span>Size: {item.size}</span>
                            <span>Color: {item.color}</span>
                          </div>
                          <div className="mt-2 flex items-center gap-2">
                            <span className="text-lg font-semibold">{item.product.price} DHS</span>
                            {item.product.originalPrice && (
                              <span className="text-sm text-zinc-500 line-through">
                                {item.product.originalPrice} DHS
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-4">
                          <div className="flex items-center border border-zinc-300 dark:border-zinc-600 rounded-md">
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              disabled={isUpdating === item.id}
                              className="p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-50"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="px-4 py-2 min-w-[60px] text-center border-x border-zinc-300 dark:border-zinc-600">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              disabled={isUpdating === item.id}
                              className="p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-50"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>

                          {/* Remove Button */}
                          <button
                            onClick={() => handleRemoveItem(item.id)}
                            disabled={isUpdating === item.id}
                            className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition disabled:opacity-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {/* Item Total */}
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-sm text-zinc-600 dark:text-zinc-400">
                          Item total:
                        </span>
                        <span className="text-lg font-semibold">
                          {(item.product.price * item.quantity).toFixed(2)} DHS
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Clear Cart Button */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={clearCart}
                className="text-sm text-red-600 hover:text-red-700 dark:hover:text-red-400 transition-colors"
              >
                Clear cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 p-6 sticky top-8">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
              
              <div className="space-y-3">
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

              {/* Free Shipping Progress */}
              {subtotal < 100 && (
                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="flex items-center gap-2 text-sm text-blue-700 dark:text-blue-300">
                    <span>🛒</span>
                    <span>
                      Add {(100 - subtotal).toFixed(2)} DHS for more free shipping!
                    </span>
                  </div>
                  <div className="mt-2 w-full bg-blue-200 dark:bg-blue-800 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min((subtotal / 100) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Proceed to Checkout */}
              <Link
                href="/checkout"
                className="w-full mt-6 bg-foreground text-background px-6 py-3 rounded-md font-medium hover:opacity-90 transition-opacity flex items-center justify-center"
              >
                Proceed to Checkout
              </Link>

              {/* Security Note */}
              <div className="mt-4 text-xs text-zinc-500 dark:text-zinc-400 text-center">
                🔒 Secure checkout with cash on delivery
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
