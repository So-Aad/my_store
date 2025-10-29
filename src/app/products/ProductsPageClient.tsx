// 'use client';

// import { useState, useMemo, useEffect } from 'react';
// import { useSearchParams } from 'next/navigation';
// import Image from 'next/image';
// import Link from 'next/link';
// import { Filter, X, Star, ShoppingCart, Eye } from 'lucide-react';
// import Header from '../components/Header';
// import { PRODUCTS } from '../data/products';
// import { CATEGORIES, SIZES, COLORS, SORT_OPTIONS } from '../types/product';
// import { useCart } from '../contexts/CartContext';

// export default function ProductsPageClient() {
//   const searchParams = useSearchParams();
//   const { addItem } = useCart();
//   const [showFilters, setShowFilters] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState('All');
//   const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
//   const [selectedColors, setSelectedColors] = useState<string[]>([]);
//   const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
//   const [sortBy, setSortBy] = useState('newest');

//   useEffect(() => {
//     const category = searchParams.get('category');
//     if (category && CATEGORIES.includes(category)) {
//       setSelectedCategory(category);
//     }
//   }, [searchParams]);

//   const filteredAndSortedProducts = useMemo(() => {
//     let filtered = PRODUCTS.filter(product => {
//       if (selectedCategory !== 'All' && product.category !== selectedCategory) {
//         return false;
//       }
//       if (selectedSizes.length > 0 && !selectedSizes.some(size => product.sizes.includes(size))) {
//         return false;
//       }
//       if (selectedColors.length > 0 && !selectedColors.some(color => product.colors.includes(color))) {
//         return false;
//       }
//       if (product.price < priceRange[0] || product.price > priceRange[1]) {
//         return false;
//       }
//       return true;
//     });

//     filtered.sort((a, b) => {
//       switch (sortBy) {
//         case 'price-low-high':
//           return a.price - b.price;
//         case 'price-high-low':
//           return b.price - a.price;
//         case 'name-a-z':
//           return a.name.localeCompare(b.name);
//         case 'name-z-a':
//           return b.name.localeCompare(a.name);
//         case 'rating':
//           return b.rating - a.rating;
//         case 'newest':
//         default:
//           return 0;
//       }
//     });

//     return filtered;
//   }, [selectedCategory, selectedSizes, selectedColors, priceRange, sortBy]);

//   const handleSizeToggle = (size: string) => {
//     setSelectedSizes(prev => 
//       prev.includes(size) 
//         ? prev.filter(s => s !== size)
//         : [...prev, size]
//     );
//   };

//   const handleColorToggle = (color: string) => {
//     setSelectedColors(prev => 
//       prev.includes(color) 
//         ? prev.filter(c => c !== color)
//         : [...prev, color]
//     );
//   };

//   const clearFilters = () => {
//     setSelectedCategory('All');
//     setSelectedSizes([]);
//     setSelectedColors([]);
//     setPriceRange([0, 200]);
//   };

//   const handleAddToCart = (product: any) => {
//     const defaultSize = product.sizes[0] || 'M';
//     const defaultColor = product.colors[0] || 'Black';
//     addItem(product, defaultSize, defaultColor, 1);
//   };

//   return (
//     <div className="font-sans min-h-screen">
//       <Header />
      
//       <div className="mx-auto max-w-7xl px-6 sm:px-8 py-8">
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold tracking-tight">All Products</h1>
//           <p className="mt-2 text-zinc-600 dark:text-zinc-400">
//             Discover our complete collection of premium menswear
//           </p>
//         </div>

//         <div className="flex flex-col lg:flex-row gap-8">
//           <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
//             <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 p-6 sticky top-8">
//               <div className="flex items-center justify-between mb-6">
//                 <h2 className="text-lg font-semibold">Filters</h2>
//                 <button
//                   onClick={clearFilters}
//                   className="text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
//                 >
//                   Clear all
//                 </button>
//               </div>

//               <div className="mb-6">
//                 <h3 className="text-sm font-medium mb-3">Category</h3>
//                 <div className="space-y-2">
//                   {CATEGORIES.map(category => (
//                     <label key={category} className="flex items-center">
//                       <input
//                         type="radio"
//                         name="category"
//                         value={category}
//                         checked={selectedCategory === category}
//                         onChange={(e) => setSelectedCategory(e.target.value)}
//                         className="mr-3"
//                       />
//                       <span className="text-sm">{category}</span>
//                     </label>
//                   ))}
//                 </div>
//               </div>

//               <div className="mb-6">
//                 <h3 className="text-sm font-medium mb-3">Size</h3>
//                 <div className="grid grid-cols-3 gap-2">
//                   {SIZES.map(size => (
//                     <button
//                       key={size}
//                       onClick={() => handleSizeToggle(size)}
//                       className={`px-3 py-2 text-sm border rounded-md transition ${
//                         selectedSizes.includes(size)
//                           ? 'bg-foreground text-background border-foreground'
//                           : 'border-zinc-300 dark:border-zinc-600 hover:border-zinc-400 dark:hover:border-zinc-500'
//                       }`}
//                     >
//                       {size}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               <div className="mb-6">
//                 <h3 className="text-sm font-medium mb-3">Color</h3>
//                 <div className="space-y-2">
//                   {COLORS.map(color => (
//                     <label key={color} className="flex items-center">
//                       <input
//                         type="checkbox"
//                         checked={selectedColors.includes(color)}
//                         onChange={() => handleColorToggle(color)}
//                         className="mr-3"
//                       />
//                       <span className="text-sm">{color}</span>
//                     </label>
//                   ))}
//                 </div>
//               </div>

//               <div className="mb-6">
//                 <h3 className="text-sm font-medium mb-3">Price Range</h3>
//                 <div className="space-y-3">
//                   <div className="flex items-center space-x-2">
//                     <input
//                       type="number"
//                       value={priceRange[0]}
//                       onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
//                       className="w-full px-3 py-2 text-sm border border-zinc-300 dark:border-zinc-600 rounded-md"
//                       placeholder="Min"
//                     />
//                     <span className="text-zinc-500">-</span>
//                     <input
//                       type="number"
//                       value={priceRange[1]}
//                       onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
//                       className="w-full px-3 py-2 text-sm border border-zinc-300 dark:border-zinc-600 rounded-md"
//                       placeholder="Max"
//                     />
//                   </div>
//                   <div className="text-xs text-zinc-500">
//                    {priceRange[0]} DHS - {priceRange[1]} DHS
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="flex-1">
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
//               <div className="flex items-center gap-4">
//                 <button
//                   onClick={() => setShowFilters(!showFilters)}
//                   className="lg:hidden flex items-center gap-2 px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-800"
//                 >
//                   <Filter className="h-4 w-4" />
//                   Filters
//                 </button>
//                 <p className="text-sm text-zinc-600 dark:text-zinc-400">
//                   {filteredAndSortedProducts.length} products found
//                 </p>
//               </div>

//               <div className="flex items-center gap-4">
//                 <label htmlFor="sort" className="text-sm font-medium">Sort by:</label>
//                 <select
//                   id="sort"
//                   value={sortBy}
//                   onChange={(e) => setSortBy(e.target.value)}
//                   className="px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md bg-background text-sm"
//                 >
//                   {SORT_OPTIONS.map(option => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//               {filteredAndSortedProducts.map(product => (
//                 <div key={product.id} className="group bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 overflow-hidden hover:shadow-lg transition-shadow">
//                   <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100 dark:bg-zinc-800">
//                     <Image
//                       src={product.imageSrc}
//                       alt={product.name}
//                       fill
//                       sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
//                       className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
//                       loading="lazy"
//                       onError={(e) => {
//                         console.error('Failed to load image:', product.imageSrc);
//                       }}
//                     />
//                     {product.originalPrice && (
//                       <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 text-xs font-medium rounded">
//                         Sale
//                       </div>
//                     )}
//                     <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
//                       <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
//                         <Link
//                           href={`/products/${product.id}`}
//                           className="bg-white text-zinc-900 px-4 py-2 rounded-md text-sm font-medium hover:bg-zinc-100 transition-colors flex items-center gap-2"
//                         >
//                           <Eye className="h-4 w-4" />
//                           Quick View
//                         </Link>
//                         <button 
//                           onClick={() => handleAddToCart(product)}
//                           className="bg-foreground text-background px-4 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
//                         >
//                           <ShoppingCart className="h-4 w-4" />
//                           Add to Cart
//                         </button>
//                       </div>
//                     </div>
//                   </div>
                  
//                   <div className="p-4">
//                     <div className="flex items-start justify-between mb-2">
//                       <h3 className="font-medium text-sm group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
//                         {product.name}
//                       </h3>
                      
//                     </div>
                    
//                     <div className="flex items-center gap-2 mb-3">
//                       <span className="font-semibold">DHS{product.price}</span>
//                       {product.originalPrice && (
//                         <span className="text-sm text-zinc-500 line-through">
//                           {product.originalPrice}DHS
//                         </span>
//                       )}
//                     </div>
                    
//                     <div className="flex items-center gap-2 text-xs text-zinc-500">
//                       <span>{product.category}</span>
//                       <span>•</span>
//                       <span>{product.colors[0]}</span>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {filteredAndSortedProducts.length === 0 && (
//               <div className="text-center py-12">
//                 <p className="text-zinc-500 dark:text-zinc-400">No products found matching your filters.</p>
//                 <button
//                   onClick={clearFilters}
//                   className="mt-4 text-foreground hover:underline"
//                 >
//                   Clear all filters
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Filter, X, Star, ShoppingCart, Eye } from 'lucide-react';
import Header from '../components/Header';
import { PRODUCTS } from '../data/products';
import { CATEGORIES, SIZES, COLORS, SORT_OPTIONS } from '../types/product';
import { useCart } from '../contexts/CartContext';

export default function ProductsPageClient() {
  const searchParams = useSearchParams();
  const { addItem } = useCart();

  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [sortBy, setSortBy] = useState('newest');

  /* ------------------------------------------------------------------ */
  /*  Set category from URL query (e.g. ?category=Shirts)                */
  /* ------------------------------------------------------------------ */
  useEffect(() => {
    const category = searchParams.get('category');
    if (category && CATEGORIES.includes(category)) {
      setSelectedCategory(category);
    }
  }, [searchParams]);

  /* ------------------------------------------------------------------ */
  /*  Filter + sort products                                            */
  /* ------------------------------------------------------------------ */
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = PRODUCTS.filter(product => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (selectedSizes.length > 0 && !selectedSizes.some(s => product.sizes.includes(s))) return false;
      if (selectedColors.length > 0 && !selectedColors.some(c => product.colors.includes(c))) return false;
      if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
      return true;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low-high': return a.price - b.price;
        case 'price-high-low': return b.price - a.price;
        case 'name-a-z':      return a.name.localeCompare(b.name);
        case 'name-z-a':      return b.name.localeCompare(a.name);
        case 'rating':        return b.rating - a.rating;
        case 'newest':
        default:              return 0;
      }
    });

    return filtered;
  }, [selectedCategory, selectedSizes, selectedColors, priceRange, sortBy]);

  /* ------------------------------------------------------------------ */
  /*  Filter helpers                                                    */
  /* ------------------------------------------------------------------ */
  const handleSizeToggle = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const handleColorToggle = (color: string) => {
    setSelectedColors(prev =>
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const clearFilters = () => {
    setSelectedCategory('All');
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange([0, 200]);
  };

  const handleAddToCart = (product: any) => {
    const defaultSize = product.sizes[0] || 'M';
    const defaultColor = product.colors[0] || 'Black';
    addItem(product, defaultSize, defaultColor, 1);
  };

  /* ------------------------------------------------------------------ */
  /*  Render                                                            */
  /* ------------------------------------------------------------------ */
  return (
    <div className="font-sans min-h-screen">
      <Header />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">All Products</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Discover our complete collection of premium menswear
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* -------------------- FILTER SIDEBAR -------------------- */}
          <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 p-6 sticky top-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold">Filters</h2>
                <button
                  onClick={clearFilters}
                  className="text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
                >
                  Clear all
                </button>
              </div>

              {/* Category */}
              <div className="mb-6">
                <h3 className="text-sm font-medium mb-3">Category</h3>
                <div className="space-y-2">
                  {CATEGORIES.map(category => (
                    <label key={category} className="flex items-center">
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={selectedCategory === category}
                        onChange={e => setSelectedCategory(e.target.value)}
                        className="mr-3"
                      />
                      <span className="text-sm">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="mb-6">
                <h3 className="text-sm font-medium mb-3">Size</h3>
                <div className="grid grid-cols-3 gap-2">
                  {SIZES.map(size => (
                    <button
                      key={size}
                      onClick={() => handleSizeToggle(size)}
                      className={`px-3 py-2 text-sm border rounded-md transition ${
                        selectedSizes.includes(size)
                          ? 'bg-foreground text-background border-foreground'
                          : 'border-zinc-300 dark:border-zinc-600 hover:border-zinc-400 dark:hover:border-zinc-500'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div className="mb-6">
                <h3 className="text-sm font-medium mb-3">Color</h3>
                <div className="space-y-2">
                  {COLORS.map(color => (
                    <label key={color} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedColors.includes(color)}
                        onChange={() => handleColorToggle(color)}
                        className="mr-3"
                      />
                      <span className="text-sm">{color}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="text-sm font-medium mb-3">Price Range</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={e => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="w-full px-3 py-2 text-sm border border-zinc-300 dark:border-zinc-600 rounded-md"
                      placeholder="Min"
                    />
                    <span className="text-zinc-500">-</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-full px-3 py-2 text-sm border border-zinc-300 dark:border-zinc-600 rounded-md"
                      placeholder="Max"
                    />
                  </div>
                  <div className="text-xs text-zinc-500">
                    {priceRange[0]} DHS - {priceRange[1]} DHS
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* -------------------- PRODUCT GRID -------------------- */}
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-800"
                >
                  <Filter className="h-4 w-4" />
                  Filters
                </button>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {filteredAndSortedProducts.length} products found
                </p>
              </div>

              <div className="flex items-center gap-4">
                <label htmlFor="sort" className="text-sm font-medium">Sort by:</label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md bg-background text-sm"
                >
                  {SORT_OPTIONS.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAndSortedProducts.map(product => {
                const [isTouched, setIsTouched] = useState(false);

                return (
                  <div
                    key={product.id}
                    className="group bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 overflow-hidden hover:shadow-lg transition-shadow"
                    // Touch & mouse handlers
                    onTouchStart={() => setIsTouched(true)}
                    onTouchEnd={() => setIsTouched(false)}
                    onMouseEnter={() => setIsTouched(true)}
                    onMouseLeave={() => setIsTouched(false)}
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                      <Image
                        src={product.imageSrc}
                        alt={product.name}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover object-center transition-transform duration-300"
                        style={{ transform: isTouched ? 'scale(1.05)' : 'scale(1)' }}
                        loading="lazy"
                        onError={e => console.error('Failed to load image:', product.imageSrc)}
                      />

                      {/* Sale badge */}
                      {product.originalPrice && (
                        <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 text-xs font-medium rounded">
                          Sale
                        </div>
                      )}

                      {/* Overlay with buttons – shown when isTouched === true */}
                      <div
                        className={`absolute inset-0 bg-black/20 flex items-center justify-center transition-opacity duration-300 ${
                          isTouched ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <div className="flex gap-2">
                          <Link
                            href={`/products/${product.id}`}
                            className="bg-white text-zinc-900 px-4 py-2 rounded-md text-sm font-medium hover:bg-zinc-100 transition-colors flex items-center gap-2"
                            onClick={e => e.stopPropagation()}
                          >
                            <Eye className="h-4 w-4" />
                            Quick View
                          </Link>

                          <button
                            onClick={e => {
                              e.stopPropagation();
                              handleAddToCart(product);
                            }}
                            className="bg-foreground text-background px-4 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
                          >
                            <ShoppingCart className="h-4 w-4" />
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Product info */}
                    <div className="p-4">
                      <h3 className="font-medium text-sm">{product.name}</h3>

                      <div className="flex items-center gap-2 my-2">
                        <span className="font-semibold">DHS{product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-zinc-500 line-through">
                            {product.originalPrice}DHS
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <span>{product.category}</span>
                        <span>•</span>
                        <span>{product.colors[0]}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* No results */}
            {filteredAndSortedProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-zinc-500 dark:text-zinc-400">
                  No products found matching your filters.
                </p>
                <button onClick={clearFilters} className="mt-4 text-foreground hover:underline">
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}