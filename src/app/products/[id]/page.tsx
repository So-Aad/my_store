'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Star, ShoppingCart, Heart, Minus, Plus, Check } from 'lucide-react';
import Header from '../../components/Header';
import { PRODUCTS } from '../../data/products';
import { Product } from '../../types/product';
import { useCart } from '../../contexts/CartContext';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;
  const { addItem } = useCart();
  const [products, setProducts] = useState(PRODUCTS);
  const [product, setProduct] = useState(PRODUCTS.find(p => p.id === productId));
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Load products from localStorage if modified by admin
  useEffect(() => {
    const savedProducts = localStorage.getItem('adminProducts');
    if (savedProducts) {
      try {
        const parsedProducts: Product[] = JSON.parse(savedProducts);
        setProducts(parsedProducts);
        const foundProduct = parsedProducts.find((p: Product) => p.id === productId);
        if (foundProduct) {
          setProduct(foundProduct);
        }
      } catch (error) {
        console.error('Error loading products from localStorage:', error);
      }
    }
  }, [productId]);

  if (!product) {
    return (
      <div className="font-sans min-h-screen">
        <Header />
        <div className="mx-auto max-w-7xl px-6 sm:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Product not found</h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              The product you're looking for doesn't exist.
            </p>
            <Link
              href="/products"
              className="mt-4 inline-flex items-center gap-2 text-foreground hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleQuantityChange = (change: number) => {
    setQuantity(prev => Math.max(1, prev + change));
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }
    const imageSrc = product.images[selectedImage] ?? product.imageSrc;
    addItem(product, selectedSize, selectedColor, quantity, imageSrc);
    alert(`Added ${quantity} ${product.name} (${selectedSize}, ${selectedColor}) to cart`);
  };

  const handleOrderNow = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }
    const imageSrc = product.images[selectedImage] ?? product.imageSrc;
    addItem(product, selectedSize, selectedColor, quantity, imageSrc);
    router.push('/checkout');
  };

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
            Back to Products
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-center cursor-zoom-in"
                onClick={() => {
                  // Zoom functionality would go here
                  console.log('Zoom image');
                }}
              />
              {product.originalPrice && (
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 text-sm font-medium rounded">
                  Sale
                </div>
              )}
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square overflow-hidden rounded-md border-2 transition bg-zinc-100 dark:bg-zinc-800 ${
                    selectedImage === index
                      ? 'border-foreground'
                      : 'border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    fill
                    sizes="(min-width: 1024px) 12.5vw, 25vw"
                    className="object-cover object-center"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Product Info */}
            <div>
              <h1 className="text-3xl font-bold tracking-tight">{product.name}</h1>
              <div className="mt-2 flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{product.rating}</span>
                  <span className="text-sm text-zinc-500">({product.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-500">
                  <span>{product.category}</span>
                  <span>•</span>
                  <span>{product.material}</span>
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold">{product.price} DHS</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-zinc-500 line-through">
                    {product.originalPrice} DHS
                  </span>
                  <span className="bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-2 py-1 text-sm font-medium rounded">
                    Save {product.originalPrice - product.price} DHS
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Description</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Product Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <h4 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Material</h4>
                <p className="text-sm">{product.material}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Fit</h4>
                <p className="text-sm">{product.fit}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Care</h4>
                <p className="text-sm">{product.care}</p>
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Size</h3>
              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-3 text-sm border rounded-md transition ${
                      selectedSize === size
                        ? 'bg-foreground text-background border-foreground'
                        : 'border-zinc-300 dark:border-zinc-600 hover:border-zinc-400 dark:hover:border-zinc-500'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Color</h3>
              <div className="flex flex-wrap gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 text-sm border rounded-md transition flex items-center gap-2 ${
                      selectedColor === color
                        ? 'bg-foreground text-background border-foreground'
                        : 'border-zinc-300 dark:border-zinc-600 hover:border-zinc-400 dark:hover:border-zinc-500'
                    }`}
                  >
                    {selectedColor === color && <Check className="h-3 w-3" />}
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selection */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Quantity</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="p-2 border border-zinc-300 dark:border-zinc-600 rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-800"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md min-w-[60px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="p-2 border border-zinc-300 dark:border-zinc-600 rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-800"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-foreground text-background px-6 py-3 rounded-md font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="h-5 w-5" />
                  Add to Cart
                </button>
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`p-3 border rounded-md transition ${
                    isWishlisted
                      ? 'border-red-500 text-red-500 bg-red-50 dark:bg-red-900/20'
                      : 'border-zinc-300 dark:border-zinc-600 hover:border-zinc-400 dark:hover:border-zinc-500'
                  }`}
                >
                  <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>
              
              <button
                onClick={handleOrderNow}
                className="w-full bg-green-600 text-white px-6 py-3 rounded-md font-medium hover:bg-green-700 transition-colors"
              >
                Order Now
              </button>
            </div>

            {/* Cash on Delivery Note */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5">💳</div>
                <div>
                  <h4 className="font-medium text-blue-900 dark:text-blue-100">Cash on Delivery Available</h4>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                    Pay when your order arrives. No online payment required.
                  </p>
                </div>
              </div>
            </div>

            {/* Product Tags */}
            <div>
              <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {product.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
