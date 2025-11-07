import Image from "next/image";
import Header from "./components/Header";
import { MessageCircle, Instagram, Facebook } from "lucide-react";

type Product = {
  id: string;
  name: string;
  price: string;
  imageSrc: string;
};

const newArrivals: Product[] = [
  { id: "na1", name: "Tech Tee - Charcoal", price: "29 DHS", imageSrc: "/images/img1.jpg" },
  { id: "na2", name: "Slim Chinos - Khaki", price: "59 DHS", imageSrc: "/images/img2.jpg" },
  { id: "na3", name: "Bomber Jacket - Black", price: "119 DHS", imageSrc: "/images/img3.jpg" },
  { id: "na4", name: "Crew Sweat - Navy", price: "49 DHS", imageSrc: "/images/img4.jpg" },
];

const bestSellers: Product[] = [
  { id: "bs1", name: "Denim Jacket", price: "129 DHS", imageSrc: "/images/jacket.jpg" },
  { id: "bs2", name: "Classic T‑shirt", price: "25 DHS", imageSrc: "/images/t-Shirt.jpg" },
];

export default function Home() {
  return (
    <div className="font-sans min-h-screen overflow-x-hidden">
      <Header />
      {/* Hero */}
      <section id="home" className="relative isolate overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 py-20 lg:py-28">
            <div className="opacity-0 animate-fadeInUp">
              <p className="text-sm tracking-widest text-zinc-500 uppercase opacity-0 animate-fadeIn">New Season</p>
              <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight opacity-0 animate-slideInLeft delay-200 break-words">
                Elevate Your Everyday Style
              </h1>
              <p className="mt-5 text-zinc-500 text-base sm:text-lg max-w-prose opacity-0 animate-slideInLeft delay-300">
                Premium fits, clean silhouettes, and performance fabrics designed for modern men.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 opacity-0 animate-slideInLeft delay-400">
                <a href="/products" className="inline-flex items-center justify-center rounded-md bg-red-600 hover:bg-red-700 text-white px-6 py-3 text-sm font-medium tracking-wide transition-transform hover:scale-105 shadow-lg shadow-red-500/50">Shop Now</a>
                <a href="#categories" className="inline-flex items-center justify-center rounded-md border-2 border-red-600 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 px-6 py-3 text-sm font-medium tracking-wide transition-transform hover:scale-105">Discover Collection</a>
              </div>
            </div>
            <div className="border-b-6 border-r-6 border-red-600 relative w-full aspect-[5/6] sm:aspect-[4/5] lg:aspect-[3/4] max-h-[400px] rounded-xl bg-gradient-to-br from-zinc-900/10 to-zinc-900/5 dark:from-white/10 dark:to-white/5 ring-1 ring-inset ring-black/10 dark:ring-white/10 overflow-hidden opacity-0 animate-slideInRight delay-300">
              <Image
                src="/images/heroImage.jpg"
                alt="Menswear banner"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[top] transition-transform duration-1000 hover:scale-110"
                priority
              />
            </div>
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_20%_10%,rgba(0,0,0,0.06),transparent_60%)] dark:bg-[radial-gradient(80%_60%_at_20%_10%,rgba(255,255,255,0.06),transparent_60%)]" />
      </section>

      {/* Featured */}
      <section id="featured" className="mx-auto max-w-7xl px-6 sm:px-8 py-16 sm:py-20">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight animate-fadeInUp break-words">Featured Products</h2>
        <div className="mt-10 grid gap-12">
          {/* New Arrivals */}
          <div>
            <div className="flex items-end justify-between">
              <h3 className="text-xl font-semibold break-words">New Arrivals </h3>
              <a href="/products" className="text-sm text-red-600 hover:text-red-700 hover:underline font-medium">View all</a>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {newArrivals.map((p, idx) => (
                <article key={p.id} className={`group opacity-0 animate-scaleIn`} style={{ animationDelay: `${idx * 100}ms` }}>
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg ring-1 ring-inset ring-black/10 dark:ring-white/10 bg-zinc-100/40 dark:bg-white/5">
            <Image
                      src={p.imageSrc} 
                      alt={p.name} 
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110" 
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between transition-colors group-hover:text-foreground">
                    <h4 className="text-sm font-medium">{p.name}</h4>
                    <span className="text-sm text-zinc-500">{p.price}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Best Sellers */}
          <div className="mt-2">
            <div className="flex items-end justify-between opacity-0 animate-fadeInUp delay-200">
              <h3 className="text-xl font-semibold break-words">Best Sellers </h3>
              <a href="/products" className="text-sm text-red-600 hover:text-red-700 hover:underline font-medium">View all</a>
            </div>
            {/* Mobile title (separate so overlay doesn't obstruct stacked layout) */}
            <div className="sm:hidden mt-6 text-center">
              <h4 className="text-xl font-semibold tracking-wider">Best Seller Collection</h4>
              <p className="mt-1 text-xs text-zinc-500">2025</p>
            </div>
            {/* Split showcase */}
            <div className="relative mt-3 sm:mt-6 overflow-hidden rounded-2xl ring-1 ring-inset ring-black/10 dark:ring-white/10 opacity-0 animate-scaleIn delay-300">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-0">
                {bestSellers.map((p, idx) => (
                  <article key={p.id} className="relative aspect-[16/10] sm:aspect-[4/5] group overflow-hidden">
                    <Image
                      src={p.imageSrc}
                      alt={p.name}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* overlay tint */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                    {/* side labels */}
                    <div className={`hidden sm:flex flex-col gap-1 text-[11px] tracking-wide uppercase text-white/80 ${idx === 0 ? 'left-6 items-start' : 'right-6 items-end'} absolute top-6` }>
                      <span>Tees</span>
                      <span>Hoodies</span>
                      <span>Bombers</span>
                      <span>Shorts</span>
                      <span>Accessories</span>
                    </div>
                    {/* bottom chip */}
                    <div className={`absolute bottom-3 sm:bottom-4 ${idx === 0 ? 'left-3 sm:left-4' : 'right-3 sm:right-4'} bg-red-600/95 text-white px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-medium backdrop-blur shadow-lg`}>{p.name} • {p.price}</div>
                  </article>
                ))}
              </div>
              {/* center heading across both */}
              <div className="pointer-events-none absolute inset-0 hidden sm:flex items-center justify-center">
                <div className="text-center">
                  <h4 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[0.2em] text-white drop-shadow-md uppercase">Best Seller Collection</h4>
                  <p className="mt-1 text-xs sm:text-sm text-white/80">2025</p>
                </div>
              </div>
              {/* vertical divider */}
              <div className="hidden sm:block absolute inset-y-0 left-1/2 w-px bg-white/40 mix-blend-overlay" />
            </div>
          </div>

          {/* About Us */}
      <section className="bg-zinc-50/50 dark:bg-zinc-900/20 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="opacity-0 animate-slideInLeft delay-100">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight break-words">About Othman Shop</h2>
              <p className="mt-4 text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed opacity-0 animate-fadeIn delay-300">
                Founded with a passion for quality and style, Othman Shop curates premium menswear that 
                combines timeless design with modern functionality. We believe every man deserves clothing 
                that not only looks great but feels exceptional.
              </p>
              <p className="mt-4 text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed opacity-0 animate-fadeIn delay-400">
                From carefully selected fabrics to attention to detail in every stitch, our collection 
                represents the perfect balance of sophistication and comfort for the modern gentleman.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 opacity-0 animate-fadeIn delay-500">
                <div className="flex items-center gap-3 group">
                  <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse-slow"></div>
                  <span className="text-sm font-medium transition-colors group-hover:text-red-600">Premium Quality</span>
                </div>
                <div className="flex items-center gap-3 group">
                  <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse-slow"></div>
                  <span className="text-sm font-medium transition-colors group-hover:text-red-600">Sustainable Fashion</span>
                </div>
                <div className="flex items-center gap-3 group">
                  <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse-slow"></div>
                  <span className="text-sm font-medium transition-colors group-hover:text-red-600">Fast delivery</span>
                </div>
              </div>
            </div>
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden ring-1 ring-inset ring-black/10 dark:ring-white/10 opacity-0 animate-slideInRight delay-200">
              <Image
                src="/images/abb.jpg"
                alt="About Othman Shop"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[top] transition-transform duration-1000 hover:scale-110"
              />
            </div>
          </div>
        </div>
      </section>
          
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-6 sm:px-8 py-16 sm:py-20">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight animate-fadeInUp break-words">Shop by Category </h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { name: "T-shirts", image: "/images/t-Shirt.jpg" }, 
            { name: "Jackets", image: "/images/jacket.jpg" }, 
            { name: "Pants", image: "/images/pants.jpg" }
          ].map((c, idx) => (
            <a key={c.name} href={`/products?category=${encodeURIComponent(c.name)}`} className={`group relative overflow-hidden rounded-xl ring-1 ring-inset ring-black/10 dark:ring-white/10 aspect-[16/10] opacity-0 animate-scaleIn`} style={{ animationDelay: `${idx * 150}ms` }}>
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 dark:bg-black/40 flex items-center justify-center">
                <span className="text-lg font-medium text-white drop-shadow-lg">{c.name}</span>
              </div>
              <div aria-hidden className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-black/10 dark:bg-black/20" />
            </a>
          ))}
        </div>
      </section>

      

      {/* Contact */}
      <section id="contact" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight animate-fadeInUp break-words">Get in Touch <span className="text-red-600">💬</span></h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto opacity-0 animate-fadeIn delay-200">
              Have questions about our products or need styling advice? We're here to help you find 
              the perfect pieces for your wardrobe.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8 opacity-0 animate-slideInLeft delay-300">
              <div>
                <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 mt-0.5 text-zinc-500">📧</div>
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-zinc-600 dark:text-zinc-400">hello@othmanshop.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 mt-0.5 text-zinc-500">📞</div>
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-zinc-600 dark:text-zinc-400">+212 6123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 mt-0.5 text-zinc-500">📍</div>
                    <div>
                      <p className="font-medium">Address</p>
                      <p className="text-zinc-600 dark:text-zinc-400">
                        123 Fashion Street<br />
                        Style City, SC 12345
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-4">Store Hours</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-zinc-600 dark:text-zinc-400">Monday - Friday</span>
                    <span>9:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-600 dark:text-zinc-400">Saturday</span>
                    <span>10:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-600 dark:text-zinc-400">Sunday</span>
                    <span>12:00 PM - 5:00 PM</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  <a
                    href="https://wa.me/1234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 bg-red-100 dark:bg-red-950/30 text-red-600 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-all hover:scale-110"
                    aria-label="WhatsApp"
                  >
                    <MessageCircle className="h-5 w-5" />
                  </a>
                  <a
                    href="https://instagram.com/othmanshop"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 bg-red-100 dark:bg-red-950/30 text-red-600 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-all hover:scale-110"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href="https://facebook.com/othmanshop"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 bg-red-100 dark:bg-red-950/30 text-red-600 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-all hover:scale-110"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                </div>
                <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                  Stay updated with our latest collections and exclusive offers
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="opacity-0 animate-slideInRight delay-300">
              <h3 className="text-lg font-semibold mb-4">Send us a Message</h3>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background focus:ring-2 focus:ring-foreground focus:border-transparent transition"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background focus:ring-2 focus:ring-foreground focus:border-transparent transition"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-background focus:ring-2 focus:ring-foreground focus:border-transparent transition resize-none"
                    placeholder="Tell us how we can help..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-transform hover:scale-105 shadow-lg shadow-red-500/50"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
