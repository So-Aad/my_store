// 'use client';

// import { useState, useEffect } from 'react';
// import { usePathname } from 'next/navigation';
// import Link from 'next/link';
// import { Menu, X, ShoppingCart } from 'lucide-react';
// import { useCart } from '../contexts/CartContext';

// export default function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const { getTotalItems } = useCart();
//   const pathname = usePathname();

//   // Handle smooth scroll to section when page loads with hash
//   useEffect(() => {
//     if (pathname === '/' && window.location.hash) {
//       const hash = window.location.hash.substring(1);
//       setTimeout(() => {
//         const element = document.getElementById(hash);
//         if (element) {
//           element.scrollIntoView({ behavior: 'smooth' });
//         }
//       }, 100);
//     }
//   }, [pathname]);

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };

//   return (
//     <header className="sticky top-0 z-50 w-full border-b border-zinc-200/60 dark:border-zinc-800/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
//       <div className="mx-auto max-w-7xl px-6 sm:px-8">
//         <div className="flex h-16 items-center justify-between">
//           {/* Logo */}
//           <div className="flex items-center">
//             <Link href="/" className="flex items-center space-x-2">
//               <div className="w-8 h-8 bg-foreground rounded-lg flex items-center justify-center">
//                 <span className="text-background font-bold text-lg">O</span>
//               </div>
//               <span className="text-xl font-bold tracking-tight">Othman Shop</span>
//             </Link>
//           </div>

//           {/* Desktop Navigation */}
// <nav className="hidden md:flex items-center space-x-8">
//   <Link 
//     href="/"
//     className="text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-red-600 transition-colors"
//   >
//     Home
//   </Link>
//   <Link 
//     href="/products" 
//     className="text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-red-600 transition-colors"
//   >
//     Our Products
//   </Link>
//   <Link 
//     href="/#contact"
//     className="text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-red-600 transition-colors"
//   >
//     Contact
//   </Link>
// </nav>

//           {/* Right side icons */}
//           <div className="flex items-center space-x-4">
//             {/* Shopping Cart */}
//             <Link
//               href="/cart"
//               className="relative p-2 text-zinc-600 dark:text-zinc-300 hover:text-red-600 transition-colors"
//             >
//               <ShoppingCart className="h-5 w-5" />
//               {getTotalItems() > 0 && (
//                 <span className="absolute -top-1 -right-1 h-4 w-4 bg-foreground text-background text-xs rounded-full flex items-center justify-center">
//                   {getTotalItems()}
//                 </span>
//               )}
//             </Link>

            

//             {/* Mobile menu button */}
//             <button
//               onClick={toggleMenu}
//               className="md:hidden p-2 text-zinc-600 dark:text-zinc-300 hover:text-foreground transition-colors"
//             >
//               {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
// {isMenuOpen && (
//   <div className="md:hidden border-t border-zinc-200/60 dark:border-zinc-800/60">
//     <div className="px-2 pt-2 pb-3 space-y-1">
//       <Link
//         href="/"
//         className="block px-3 py-2 text-base font-medium text-zinc-600 dark:text-zinc-300 hover:text-red-600 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 rounded-md transition-colors"
//         onClick={() => setIsMenuOpen(false)}
//       >
//         Home
//       </Link>
//       <Link
//         href="/products"
//         className="block px-3 py-2 text-base font-medium text-zinc-600 dark:text-zinc-300 hover:text-red-600 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 rounded-md transition-colors"
//         onClick={() => setIsMenuOpen(false)}
//       >
//         Our Products
//       </Link>
//       <Link
//         href="/#contact"
//         className="block px-3 py-2 text-base font-medium text-zinc-600 dark:text-zinc-300 hover:text-red-600 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 rounded-md transition-colors"
//         onClick={() => setIsMenuOpen(false)}
//       >
//         Contact
//       </Link>
//     </div>
//   </div>
// )}
//       </div>
//     </header>
//   );
// }

'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalItems } = useCart();
  const pathname = usePathname();

  /* ------------------------------------------------------------------ */
  /*  Smooth scroll to hash on home page load                           */
  /* ------------------------------------------------------------------ */
  useEffect(() => {
    if (pathname === '/' && window.location.hash) {
      const hash = window.location.hash.substring(1);
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [pathname]);

  const toggleMenu = () => setIsMenuOpen(prev => !prev);

  /* ------------------------------------------------------------------ */
  /*  Helper – active link style (current page)                         */
  /* ------------------------------------------------------------------ */
  const navLinkClasses = (href: string) => {
    const isActive =
      (href === '/' && pathname === '/') ||
      (href !== '/' && pathname.startsWith(href));

    return `
      text-sm font-medium transition-colors
      ${isActive
        ? 'text-red-600'
        : 'text-zinc-600 dark:text-zinc-300 hover:text-red-600 active:text-red-600'
      }
    `;
  };

  const cartLinkClasses = `
    relative p-2 transition-colors
    text-zinc-600 dark:text-zinc-300
    hover:text-red-600 active:text-red-600
  `;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/60 dark:border-zinc-800/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* -------------------------- LOGO -------------------------- */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-foreground rounded-lg flex items-center justify-center">
                <span className="text-background font-bold text-lg">O</span>
              </div>
              <span className="text-xl font-bold tracking-tight">Othman Shop</span>
            </Link>
          </div>

          {/* --------------------- DESKTOP NAV --------------------- */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className={navLinkClasses('/')}>
              Home
            </Link>
            <Link href="/products" className={navLinkClasses('/products')}>
              Our Products
            </Link>
            <Link href="/#contact" className={navLinkClasses('/#contact')}>
              Contact
            </Link>
          </nav>

          {/* --------------------- RIGHT ICONS --------------------- */}
          <div className="flex items-center space-x-4">

            {/* Shopping Cart */}
            <Link href="/cart" className={cartLinkClasses}>
              <ShoppingCart className="h-5 w-5" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-foreground text-background text-xs rounded-full flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 text-zinc-600 dark:text-zinc-300 hover:text-foreground transition-colors"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* --------------------- MOBILE NAV --------------------- */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-zinc-200/60 dark:border-zinc-800/60">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/"
                className="block px-3 py-2 text-base font-medium text-zinc-600 dark:text-zinc-300 hover:text-red-600 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/products"
                className="block px-3 py-2 text-base font-medium text-zinc-600 dark:text-zinc-300 hover:text-red-600 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Our Products
              </Link>
              <Link
                href="/#contact"
                className="block px-3 py-2 text-base font-medium text-zinc-600 dark:text-zinc-300 hover:text-red-600 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}