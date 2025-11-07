'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { Product } from '../../types/product';
import { PRODUCTS } from '../../data/products';
import Link from 'next/link';
import Image from 'next/image';
import {
  LogOut,
  ArrowLeft,
  Edit,
  Save,
  X,
  Plus,
  Trash2,
  Package
} from 'lucide-react';

type NewProductFormState = {
  name: string;
  price: string;
  originalPrice: string;
  category: string;
  imageSrc: string;
  images: string;
  description: string;
  sizes: string;
  colors: string;
  material: string;
  fit: string;
  care: string;
  tags: string;
  inStock: boolean;
};

const createEmptyProductForm = (): NewProductFormState => ({
  name: '',
  price: '',
  originalPrice: '',
  category: '',
  imageSrc: '',
  images: '',
  description: '',
  sizes: '',
  colors: '',
  material: '',
  fit: '',
  care: '',
  tags: '',
  inStock: true,
});

export default function AdminProductsPage() {
  const router = useRouter();
  const { isAuthenticated, logout } = useAdminAuth();
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedProduct, setEditedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [newProductForm, setNewProductForm] = useState<NewProductFormState>(createEmptyProductForm);
  const [newProductError, setNewProductError] = useState('');
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/admin/login');
      return;
    }

    // Load products from localStorage if modified, otherwise use default
    const savedProducts = localStorage.getItem('adminProducts');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    }
  }, [isAuthenticated, router]);

  const handleLogout = () => {
    logout();
    router.push('/admin/login');
  };

  const saveProducts = (updatedProducts: Product[]) => {
    setProducts(updatedProducts);
    localStorage.setItem('adminProducts', JSON.stringify(updatedProducts));
    // Also update the main products data source
    localStorage.setItem('products', JSON.stringify(updatedProducts));
  };

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setEditedProduct({ ...product });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditedProduct(null);
  };

  const saveEdit = () => {
    if (!editedProduct) return;

    const updatedProducts = products.map(p =>
      p.id === editedProduct.id ? editedProduct : p
    );

    saveProducts(updatedProducts);
    setEditingId(null);
    setEditedProduct(null);
  };

  const updateEditedProduct = (field: keyof Product, value: any) => {
    if (!editedProduct) return;
    setEditedProduct({ ...editedProduct, [field]: value });
  };

  const toggleStock = (productId: string) => {
    const updatedProducts = products.map(p =>
      p.id === productId ? { ...p, inStock: !p.inStock } : p
    );
    saveProducts(updatedProducts);
  };

  const updatePrice = (productId: string, newPrice: number) => {
    const updatedProducts = products.map(p =>
      p.id === productId ? { ...p, price: newPrice } : p
    );
    saveProducts(updatedProducts);
  };

  const handleNewProductFieldChange = <K extends keyof NewProductFormState>(field: K, value: NewProductFormState[K]) => {
    setNewProductForm(prev => ({ ...prev, [field]: value }));
  };

  const resetNewProductForm = () => {
    setNewProductForm(createEmptyProductForm());
    setNewProductError('');
  };

  const toList = (value: string, fallback: string[]): string[] => {
    const list = value
      .split(',')
      .map(item => item.trim())
      .filter(Boolean);
    return list.length > 0 ? list : fallback;
  };

  const deleteProduct = (productId: string) => {
    const confirmed = window.confirm('Delete this product? This action cannot be undone.');
    if (!confirmed) return;

    const updatedProducts = products.filter(p => p.id !== productId);
    saveProducts(updatedProducts);

    if (editingId === productId) {
      cancelEdit();
    }
  };

  const handleAddProduct = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNewProductError('');

    const name = newProductForm.name.trim();
    const category = newProductForm.category.trim();
    const priceValue = parseFloat(newProductForm.price);
    const originalPriceValue = newProductForm.originalPrice
      ? parseFloat(newProductForm.originalPrice)
      : undefined;

    if (!name) {
      setNewProductError('Product name is required.');
      return;
    }

    if (Number.isNaN(priceValue) || priceValue <= 0) {
      setNewProductError('Please enter a valid price greater than 0.');
      return;
    }

    if (!category) {
      setNewProductError('Category is required.');
      return;
    }

    const imageSrc = newProductForm.imageSrc.trim() || '/images/t-Shirt.jpg';
    const images = toList(newProductForm.images.trim(), [imageSrc]);
    const sizes = toList(newProductForm.sizes.trim(), ['One Size']);
    const colors = toList(newProductForm.colors.trim(), ['Default']);
    const tags = toList(newProductForm.tags.trim(), []);

    const productId = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `product-${Date.now()}`;

    const newProduct: Product = {
      id: productId,
      name,
      price: Number(priceValue.toFixed(2)),
      originalPrice: originalPriceValue && !Number.isNaN(originalPriceValue)
        ? Number(originalPriceValue.toFixed(2))
        : undefined,
      imageSrc,
      images,
      category,
      sizes,
      colors,
      description: newProductForm.description.trim() || 'No description provided yet.',
      material: newProductForm.material.trim() || 'Not specified',
      fit: newProductForm.fit.trim() || 'Regular Fit',
      care: newProductForm.care.trim() || 'Follow standard care instructions.',
      inStock: newProductForm.inStock,
      rating: 0,
      reviewCount: 0,
      tags,
    };

    setIsAddingProduct(true);
    try {
      const updatedProducts = [newProduct, ...products];
      saveProducts(updatedProducts);
      resetNewProductForm();
    } finally {
      setIsAddingProduct(false);
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {/* Header */}
      <header className="bg-white dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/admin/dashboard"
                className="text-zinc-600 dark:text-zinc-400 hover:text-foreground"
              >
                <ArrowLeft className="h-5 w-5" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Product Inventory</h1>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  Manage your product catalog and inventory
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition"
            >
              <LogOut className="h-5 w-5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex gap-4 py-4">
            <Link
              href="/admin/dashboard"
              className="px-4 py-2 text-zinc-600 dark:text-zinc-400 hover:text-foreground hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg transition"
            >
              Dashboard
            </Link>
            <Link
              href="/admin/orders"
              className="px-4 py-2 text-zinc-600 dark:text-zinc-400 hover:text-foreground hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg transition"
            >
              Orders
            </Link>
            <Link
              href="/admin/products"
              className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium"
            >
              Products
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 sm:px-8 py-8">
        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search products by name or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full max-w-md px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background focus:ring-2 focus:ring-red-600 focus:border-transparent"
          />
        </div>

        {/* Add Product */}
        <div className="mb-8 bg-white dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Add New Product</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Fill in the details below to add a product to your catalog.
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/20 text-red-600 flex items-center justify-center">
              <Plus className="h-5 w-5" />
            </div>
          </div>

          {newProductError && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-sm text-red-700 dark:text-red-300">
              {newProductError}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleAddProduct}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Product Name *</label>
                <input
                  type="text"
                  value={newProductForm.name}
                  onChange={(e) => handleNewProductFieldChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                  placeholder="e.g. Classic Cotton Tee"
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Price (DHS) *</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={newProductForm.price}
                    onChange={(e) => handleNewProductFieldChange('price', e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                    placeholder="e.g. 49.99"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Original Price</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={newProductForm.originalPrice}
                    onChange={(e) => handleNewProductFieldChange('originalPrice', e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                    placeholder="Optional"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Category *</label>
                <input
                  type="text"
                  value={newProductForm.category}
                  onChange={(e) => handleNewProductFieldChange('category', e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                  placeholder="e.g. T-shirts"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Image URL</label>
                <input
                  type="text"
                  value={newProductForm.imageSrc}
                  onChange={(e) => handleNewProductFieldChange('imageSrc', e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                  placeholder="/images/new-product.jpg"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Additional Images (comma separated URLs)</label>
              <input
                type="text"
                value={newProductForm.images}
                onChange={(e) => handleNewProductFieldChange('images', e.target.value)}
                className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                placeholder="Optional"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Description</label>
              <textarea
                rows={3}
                value={newProductForm.description}
                onChange={(e) => handleNewProductFieldChange('description', e.target.value)}
                className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm resize-none"
                placeholder="Write a short description..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Sizes (comma separated)</label>
                <input
                  type="text"
                  value={newProductForm.sizes}
                  onChange={(e) => handleNewProductFieldChange('sizes', e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                  placeholder="e.g. S,M,L,XL"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Colors (comma separated)</label>
                <input
                  type="text"
                  value={newProductForm.colors}
                  onChange={(e) => handleNewProductFieldChange('colors', e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                  placeholder="e.g. Black,White"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Tags (comma separated)</label>
                <input
                  type="text"
                  value={newProductForm.tags}
                  onChange={(e) => handleNewProductFieldChange('tags', e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                  placeholder="Optional"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Material</label>
                <input
                  type="text"
                  value={newProductForm.material}
                  onChange={(e) => handleNewProductFieldChange('material', e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                  placeholder="e.g. 100% Cotton"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Fit</label>
                <input
                  type="text"
                  value={newProductForm.fit}
                  onChange={(e) => handleNewProductFieldChange('fit', e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                  placeholder="e.g. Regular Fit"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Care Instructions</label>
                <input
                  type="text"
                  value={newProductForm.care}
                  onChange={(e) => handleNewProductFieldChange('care', e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                  placeholder="e.g. Machine wash cold"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-sm text-foreground">
                <input
                  type="checkbox"
                  checked={newProductForm.inStock}
                  onChange={(e) => handleNewProductFieldChange('inStock', e.target.checked)}
                  className="w-4 h-4 rounded border-zinc-300 text-red-600 focus:ring-red-500"
                />
                Mark as in stock
              </label>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={resetNewProductForm}
                  className="px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-600 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700"
                >
                  Clear
                </button>
                <button
                  type="submit"
                  disabled={isAddingProduct}
                  className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isAddingProduct ? 'Adding...' : 'Add Product'}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.length === 0 ? (
            <div className="col-span-full bg-white dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700 p-12 text-center">
              <Package className="h-12 w-12 text-zinc-400 mx-auto mb-4" />
              <p className="text-zinc-600 dark:text-zinc-400">No products found</p>
            </div>
          ) : (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700 overflow-hidden"
              >
                {/* Product Image */}
                <div className="relative aspect-square w-full bg-zinc-100 dark:bg-zinc-800">
                  <Image
                    src={product.imageSrc}
                    alt={product.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        product.inStock
                          ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300'
                          : 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300'
                      }`}
                    >
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  {editingId === product.id && editedProduct ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={editedProduct.name}
                        onChange={(e) => updateEditedProduct('name', e.target.value)}
                        className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm font-medium"
                      />
                      <div className="flex gap-2">
                        <input
                          type="number"
                          value={editedProduct.price}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (value === '') {
                              return;
                            }
                            const parsed = parseFloat(value);
                            if (!Number.isNaN(parsed)) {
                              updateEditedProduct('price', parsed);
                            }
                          }}
                          className="flex-1 px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                          placeholder="Price"
                        />
                        <input
                          type="number"
                          value={editedProduct.originalPrice || ''}
                          onChange={(e) => updateEditedProduct('originalPrice', e.target.value ? parseFloat(e.target.value) : undefined)}
                          className="flex-1 px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                          placeholder="Original Price"
                        />
                      </div>
                      <input
                        type="text"
                        value={editedProduct.category}
                        onChange={(e) => updateEditedProduct('category', e.target.value)}
                        className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                        placeholder="Category"
                      />
                      <textarea
                        value={editedProduct.description}
                        onChange={(e) => updateEditedProduct('description', e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm resize-none"
                        placeholder="Description"
                      />
                      <div className="flex items-center gap-2">
                        <label className="text-sm text-zinc-600 dark:text-zinc-400">In Stock:</label>
                        <input
                          type="checkbox"
                          checked={editedProduct.inStock}
                          onChange={(e) => updateEditedProduct('inStock', e.target.checked)}
                          className="w-4 h-4"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={saveEdit}
                          type="button"
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition"
                        >
                          <Save className="h-4 w-4" />
                          Save
                        </button>
                        <button
                          onClick={cancelEdit}
                          type="button"
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-zinc-200 dark:bg-zinc-700 hover:bg-zinc-300 dark:hover:bg-zinc-600 text-foreground rounded-lg text-sm font-medium transition"
                        >
                          <X className="h-4 w-4" />
                          Cancel
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteProduct(product.id)}
                        className="mt-2 flex items-center justify-center gap-2 w-full px-3 py-2 border border-red-200 dark:border-red-800 text-sm font-medium text-red-600 dark:text-red-300 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete Product
                      </button>
                    </div>
                  ) : (
                    <>
                      <h3 className="font-semibold text-foreground mb-1">{product.name}</h3>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-2">{product.category}</p>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-lg font-bold text-foreground">{product.price} DHS</span>
                        {product.originalPrice && (
                          <span className="text-sm text-zinc-500 line-through">{product.originalPrice} DHS</span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-4 line-clamp-2">
                        {product.description}
                      </p>

                      {/* Quick Actions */}
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(product)}
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition"
                        >
                          <Edit className="h-4 w-4" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleStock(product.id)}
                          className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition ${
                            product.inStock
                              ? 'bg-yellow-600 hover:bg-yellow-700 text-white'
                              : 'bg-green-600 hover:bg-green-700 text-white'
                          }`}
                        >
                          {product.inStock ? 'Mark Out' : 'Mark In'}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(product.id)}
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-red-200 dark:border-red-800 text-sm font-medium text-red-600 dark:text-red-300 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </button>
                      </div>

                      {/* Quick Price Update */}
                      <div className="mt-2 flex gap-2">
                        <input
                          type="number"
                          placeholder="New price"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              const input = e.target as HTMLInputElement;
                              const newPrice = parseFloat(input.value);
                              if (!isNaN(newPrice) && newPrice > 0) {
                                updatePrice(product.id, newPrice);
                                input.value = '';
                              }
                            }
                          }}
                          className="flex-1 px-3 py-1.5 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background text-sm"
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        <div className="mt-8 bg-white dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700 p-6">
          <h2 className="text-lg font-semibold mb-4 text-foreground">Inventory Summary</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Total Products</p>
              <p className="text-2xl font-bold text-foreground">{products.length}</p>
            </div>
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">In Stock</p>
              <p className="text-2xl font-bold text-green-600">
                {products.filter(p => p.inStock).length}
              </p>
            </div>
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Out of Stock</p>
              <p className="text-2xl font-bold text-red-600">
                {products.filter(p => !p.inStock).length}
              </p>
            </div>
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Categories</p>
              <p className="text-2xl font-bold text-foreground">
                {new Set(products.map(p => p.category)).size}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

