import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ScrambleText from '../components/ScrambleText'
import ProductCard from '../components/ProductCard'
import products from '../data/products'
import img9 from '../assets/9.jpg'
import img10 from '../assets/10.jpg'
import img16 from '../assets/16.jpg'
import img15 from '../assets/15.JPG'
import img18 from '../assets/18.jpg'
import img13 from '../assets/13.JPG'
import video1 from '../assets/video 1.mp4'

const slides = [
  {
    image: img9,
    headline: 'Cook Like a Chef Every Time',
    subline: 'Premium Nigerian spices, organically processed for bold authentic flavour.',
    cta: 'Shop Now',
  },
  {
    image: img10,
    headline: 'The Heat That Transforms Every Dish',
    subline: 'Cayenne pepper sourced from the finest Nigerian farms.',
    cta: 'Order Today',
  },
  {
    image: img16,
    headline: 'Golden Wellness in Every Pinch',
    subline: 'Turmeric powder that nourishes as much as it flavours.',
    cta: 'Explore Products',
  },
]

const trustItems = [
  { icon: '🌿', label: 'Organically Processed' },
  { icon: '✅', label: 'No Preservatives' },
  { icon: '📦', label: 'Premium Packaging' },
  { icon: '🚀', label: 'Fast Delivery' },
  { icon: '🇳🇬', label: 'Made in Nigeria' },
  { icon: '⭐', label: '100% Authentic' },
]

const testimonials = [
  {
    name: 'Chiamaka O.',
    role: 'Home Cook, Lagos',
    text: 'The Suya Spice is absolutely incredible — I use it on everything now. My family thinks I suddenly became a professional chef!',
    rating: 5,
  },
  {
    name: 'Biodun A.',
    role: 'Restaurant Owner, Abuja',
    text: 'We switched to InstaCook Spices for our kitchen and the feedback from customers has been amazing. The Pepper Soup Mix is a game-changer.',
    rating: 5,
  },
  {
    name: 'Fatimah K.',
    role: 'Food Blogger, Port Harcourt',
    text: 'Finally, a Nigerian spice brand that actually delivers on flavour AND wellness. The Turmeric is fresh, vibrant, and so aromatic.',
    rating: 5,
  },
]

const whyItems = [
  {
    icon: '🌱',
    title: 'Farm to Table',
    desc: 'Sourced directly from trusted Nigerian farms and processed with zero compromise on quality.',
  },
  {
    icon: '🚫',
    title: 'No Preservatives',
    desc: 'Every jar is free from artificial preservatives, colours, or additives. Pure spice, nothing else.',
  },
  {
    icon: '🏆',
    title: 'Award-Worthy Taste',
    desc: 'Tested by home cooks and professional chefs who keep coming back for more.',
  },
  {
    icon: '💚',
    title: 'Health First',
    desc: 'Each spice is chosen not just for flavour but for its proven health and wellness benefits.',
  },
]

export default function Home() {
  const [current, setCurrent] = useState(0)
  const [scramble, setScramble] = useState(true)
  const [subscribed, setSubscribed] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
      setScramble(false)
      setTimeout(() => setScramble(true), 50)
    }, 5000)
    return () => clearInterval(timerRef.current)
  }, [])

  const goToSlide = (i) => {
    setCurrent(i)
    setScramble(false)
    setTimeout(() => setScramble(true), 50)
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
      setScramble(false)
      setTimeout(() => setScramble(true), 50)
    }, 5000)
  }

  return (
    <main>
      {/* ===== HERO SLIDER ===== */}
      <section className="relative h-screen min-h-[600px] overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <img
              src={slides[current].image}
              alt={slides[current].headline}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(26,10,0,0.45) 40%, rgba(26,10,0,0.05))' }} />
          </motion.div>
        </AnimatePresence>

        {/* Hero content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block mb-4 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                style={{ backgroundColor: '#E8231A', color: 'white', fontFamily: '"Outfit", sans-serif' }}
              >
                Premium Nigerian Spices
              </motion.span>

              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-4 text-white break-words"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                <ScrambleText
                  text={slides[current].headline}
                  trigger={scramble}
                  duration={700}
                />
              </h1>

              <motion.p
                key={`sub-${current}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-base sm:text-lg mb-8 max-w-lg"
                style={{ color: 'rgba(255,248,240,0.85)', fontFamily: '"Outfit", sans-serif' }}
              >
                {slides[current].subline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  to="/products"
                  className="px-8 py-3 rounded-full font-bold text-white transition-all duration-200 hover:scale-105 active:scale-95"
                  style={{ backgroundColor: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
                >
                  {slides[current].cta}
                </Link>
                <a
                  href="https://wa.me/2348183128429"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 rounded-full font-bold transition-all duration-200 hover:scale-105 active:scale-95 border-2"
                  style={{ borderColor: 'white', color: 'white', fontFamily: '"Outfit", sans-serif' }}
                >
                  Order on WhatsApp
                </a>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Slide dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`rounded-full transition-all duration-300 ${i === current ? 'w-8 h-2.5' : 'w-2.5 h-2.5 opacity-50'}`}
              style={{ backgroundColor: i === current ? '#E8231A' : 'white' }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ===== TRUST STRIP ===== */}
      <section style={{ backgroundColor: '#E8231A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {trustItems.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className="text-lg">{item.icon}</span>
                <span
                  className="text-sm font-semibold text-white"
                  style={{ fontFamily: '"Outfit", sans-serif' }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT SNIPPET ===== */}
      <section className="py-20 lg:py-28" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
            >
              <span
                className="inline-block text-xs font-bold tracking-widest uppercase mb-3"
                style={{ color: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
              >
                Our Story
              </span>
              <h2
                className="text-3xl sm:text-4xl font-black mb-5 leading-tight"
                style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
              >
                Bringing the Soul of Nigerian Cuisine to Your Kitchen
              </h2>
              <p
                className="text-base leading-relaxed mb-6"
                style={{ color: '#2D1200', opacity: 0.75, fontFamily: '"Outfit", sans-serif' }}
              >
                Hephzyjeh Foods Nigeria Limited was born from a simple belief: every Nigerian family deserves access to premium, authentic spices that make everyday cooking extraordinary. Our InstaCook Spices line is organically processed, free from preservatives, and packed with bold flavour.
              </p>
              <p
                className="text-base leading-relaxed mb-8"
                style={{ color: '#2D1200', opacity: 0.75, fontFamily: '"Outfit", sans-serif' }}
              >
                From the rich heat of Cayenne Pepper to the warming depth of Suya Spice, each product is crafted to honour Nigerian culinary tradition while meeting modern wellness standards.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 font-semibold transition-colors duration-200 hover:gap-3"
                style={{ color: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
              >
                Learn Our Story
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                <img src={img13} alt="All InstaCook Spices" className="w-full h-full object-cover" />
              </div>
              <div
                className="absolute -bottom-4 -left-4 w-32 h-32 rounded-2xl overflow-hidden border-4 border-white shadow-xl hidden sm:block"
              >
                <img src={img15} alt="Spice shelf" className="w-full h-full object-cover" />
              </div>
              <div
                className="absolute -top-4 -right-4 rounded-xl px-4 py-3 shadow-xl hidden sm:block"
                style={{ backgroundColor: '#E8231A' }}
              >
                <p className="text-2xl font-black text-white" style={{ fontFamily: '"Playfair Display", serif' }}>8+</p>
                <p className="text-xs font-semibold text-white" style={{ fontFamily: '"Outfit", sans-serif' }}>Premium Spices</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS PREVIEW ===== */}
      <section className="py-20" style={{ backgroundColor: '#F5EDE0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center mb-12"
          >
            <span
              className="inline-block text-xs font-bold tracking-widest uppercase mb-3"
              style={{ color: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
            >
              Our Products
            </span>
            <h2
              className="text-3xl sm:text-4xl font-black"
              style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
            >
              Spices That Make Every Dish Memorable
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 6).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center mt-10"
          >
            <Link
              to="/products"
              className="inline-block px-8 py-3 rounded-full font-bold text-white transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
            >
              View All 8 Products
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-20 lg:py-28" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center mb-12"
          >
            <span
              className="inline-block text-xs font-bold tracking-widest uppercase mb-3"
              style={{ color: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
            >
              Why InstaCook
            </span>
            <h2
              className="text-3xl sm:text-4xl font-black"
              style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
            >
              The InstaCook Spices Difference
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center p-6 rounded-2xl"
                style={{ backgroundColor: '#F5EDE0' }}
              >
                <span className="text-4xl block mb-4">{item.icon}</span>
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: '#2D1200', opacity: 0.7, fontFamily: '"Outfit", sans-serif' }}
                >
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TRUST / SCALE SECTION ===== */}
      <section
        className="py-20 lg:py-28 relative overflow-hidden"
        style={{ backgroundColor: '#1A0A00' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
            >
              <span
                className="inline-block text-xs font-bold tracking-widest uppercase mb-4"
                style={{ color: '#F5A800', fontFamily: '"Outfit", sans-serif' }}
              >
                Trusted at Scale
              </span>
              <h2
                className="text-3xl sm:text-4xl font-black text-white mb-6 leading-tight"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                Found in Supermarkets, Kitchens & Hearts Across Nigeria
              </h2>
              <p
                className="text-base mb-8 leading-relaxed"
                style={{ color: 'rgba(245,237,224,0.75)', fontFamily: '"Outfit", sans-serif' }}
              >
                From individual households to commercial kitchens and retail shelves, InstaCook Spices has become the go-to choice for those who refuse to compromise on flavour.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { val: '8+', label: 'Spice Varieties' },
                  { val: '1,000+', label: 'Happy Customers' },
                  { val: '100%', label: 'Natural Ingredients' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p
                      className="text-3xl font-black"
                      style={{ color: '#F5A800', fontFamily: '"Playfair Display", serif' }}
                    >
                      {stat.val}
                    </p>
                    <p
                      className="text-xs mt-1"
                      style={{ color: 'rgba(245,237,224,0.6)', fontFamily: '"Outfit", sans-serif' }}
                    >
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img src={img15} alt="Spice shelf" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square mt-6">
                <img src={img18} alt="Store display" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS + VIDEO ===== */}
      <section className="py-20 lg:py-28" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center mb-12"
          >
            <span
              className="inline-block text-xs font-bold tracking-widest uppercase mb-3"
              style={{ color: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
            >
              Testimonials
            </span>
            <h2
              className="text-3xl sm:text-4xl font-black"
              style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
            >
              What Our Customers Say
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Testimonial cards */}
            <div className="space-y-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl"
                  style={{ backgroundColor: '#F5EDE0' }}
                >
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <span key={j} className="text-yellow-400 text-sm">★</span>
                    ))}
                  </div>
                  <p
                    className="text-sm leading-relaxed mb-4 italic"
                    style={{ color: '#2D1200', fontFamily: '"Outfit", sans-serif' }}
                  >
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: '#E8231A' }}
                    >
                      {t.name[0]}
                    </div>
                    <div>
                      <p
                        className="text-sm font-semibold"
                        style={{ color: '#1A0A00', fontFamily: '"Outfit", sans-serif' }}
                      >
                        {t.name}
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: '#2D1200', opacity: 0.6, fontFamily: '"Outfit", sans-serif' }}
                      >
                        {t.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Video */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden aspect-[9/16] sm:aspect-video max-w-md mx-auto lg:max-w-none"
            >
              <video
                src={video1}
                controls
                playsInline
                muted
                preload="none"
                className="w-full h-full object-cover"
                poster={img9}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section className="py-16" style={{ backgroundColor: '#F5EDE0' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
          >
            <span className="text-3xl mb-3 block">📧</span>
            <h2
              className="text-2xl sm:text-3xl font-black mb-3"
              style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
            >
              Get Recipes & Exclusive Offers
            </h2>
            <p
              className="text-sm mb-6"
              style={{ color: '#2D1200', opacity: 0.7, fontFamily: '"Outfit", sans-serif' }}
            >
              Join our community and receive weekly spice tips, new product alerts, and special discounts.
            </p>
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-2"
              >
                <span className="text-4xl">✅</span>
                <h3
                  className="text-xl font-bold"
                  style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
                >
                  You're subscribed!
                </h3>
                <p
                  className="text-sm"
                  style={{ color: '#2D1200', opacity: 0.7, fontFamily: '"Outfit", sans-serif' }}
                >
                  We'll keep you updated with recipes and offers.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubscribed(true) }}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-5 py-3 rounded-full border-2 text-sm focus:outline-none"
                  style={{
                    borderColor: '#E8231A',
                    fontFamily: '"Outfit", sans-serif',
                    backgroundColor: 'white',
                    color: '#1A0A00',
                  }}
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full text-sm font-bold text-white transition-all duration-200 hover:scale-105"
                  style={{ backgroundColor: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
                >
                  Subscribe
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="py-20 lg:py-28" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center mb-14"
          >
            <span
              className="inline-block text-xs font-bold tracking-widest uppercase mb-3"
              style={{ color: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
            >
              Reach Us
            </span>
            <h2
              className="text-3xl sm:text-4xl font-black"
              style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
            >
              Get In Touch
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* WhatsApp / Call */}
            <motion.a
              href="https://wa.me/2348183128429"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0 }}
              className="flex flex-col items-center text-center p-8 rounded-2xl transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: '#F5EDE0' }}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
                style={{ backgroundColor: '#25D366' }}
              >
                <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <h3
                className="font-bold mb-1"
                style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
              >
                WhatsApp Orders
              </h3>
              <p
                className="text-sm font-semibold"
                style={{ color: '#25D366', fontFamily: '"Outfit", sans-serif' }}
              >
                0818 312 8429
              </p>
              <p
                className="text-xs mt-1"
                style={{ color: '#2D1200', opacity: 0.6, fontFamily: '"Outfit", sans-serif' }}
              >
                Chat to order — fast reply
              </p>
            </motion.a>

            {/* Call */}
            <motion.a
              href="tel:+2348183128429"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center text-center p-8 rounded-2xl transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: '#F5EDE0' }}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
                style={{ backgroundColor: '#E8231A' }}
              >
                <svg className="w-7 h-7" fill="none" stroke="white" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3
                className="font-bold mb-1"
                style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
              >
                Call Us
              </h3>
              <p
                className="text-sm font-semibold"
                style={{ color: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
              >
                0818 312 8429
              </p>
              <p
                className="text-xs mt-1"
                style={{ color: '#2D1200', opacity: 0.6, fontFamily: '"Outfit", sans-serif' }}
              >
                Mon–Sat, 8am–8pm WAT
              </p>
            </motion.a>

            {/* Email */}
            <motion.a
              href="mailto:hephzyjehfoods@gmail.com"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center text-center p-8 rounded-2xl transition-all duration-200 hover:scale-105 sm:col-span-2 lg:col-span-1"
              style={{ backgroundColor: '#F5EDE0' }}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
                style={{ backgroundColor: '#1A0A00' }}
              >
                <svg className="w-7 h-7" fill="none" stroke="white" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3
                className="font-bold mb-1"
                style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
              >
                Email Us
              </h3>
              <p
                className="text-sm font-semibold break-all"
                style={{ color: '#1A0A00', fontFamily: '"Outfit", sans-serif' }}
              >
                hephzyjehfoods@gmail.com
              </p>
              <p
                className="text-xs mt-1"
                style={{ color: '#2D1200', opacity: 0.6, fontFamily: '"Outfit", sans-serif' }}
              >
                We reply within 2 hours
              </p>
            </motion.a>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ backgroundColor: '#E8231A' }}
      >
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-3xl sm:text-5xl font-black text-white mb-4 leading-tight"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Ready to Transform Your Cooking?
            </h2>
            <p
              className="text-base sm:text-lg mb-8"
              style={{ color: 'rgba(255,255,255,0.85)', fontFamily: '"Outfit", sans-serif' }}
            >
              Order your favourite InstaCook Spices today — delivered to your door across Nigeria.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://wa.me/2348183128429"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-4 rounded-full font-bold text-brand-red bg-white transition-all duration-200 hover:scale-105"
                style={{ fontFamily: '"Outfit", sans-serif', color: '#E8231A' }}
              >
                Order on WhatsApp
              </a>
              <Link
                to="/products"
                className="px-10 py-4 rounded-full font-bold border-2 border-white text-white transition-all duration-200 hover:scale-105"
                style={{ fontFamily: '"Outfit", sans-serif' }}
              >
                See All Products
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
