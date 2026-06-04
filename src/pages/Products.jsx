import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import ScrambleText from '../components/ScrambleText'
import ProductCard from '../components/ProductCard'
import products from '../data/products'
import img9 from '../assets/9.jpg'
import img13 from '../assets/13.JPG'
import wholesaleImg from '../assets/WhatsApp Image 2026-06-04 at 12.44.28 PM.jpeg'

export default function Products() {
  const [scramble, setScramble] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setScramble(true), 300)
    return () => clearTimeout(t)
  }, [])

  return (
    <main>
      {/* ===== HERO ===== */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <img
          src={img9}
          alt="InstaCook Spices Products"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(26,10,0,0.5) 40%, rgba(232,35,26,0.1))' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-4 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full"
            style={{ backgroundColor: '#E8231A', color: 'white', fontFamily: '"Outfit", sans-serif' }}
          >
            Our Collection
          </motion.span>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4 break-words"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            <ScrambleText
              text="Bold Flavours, Pure Ingredients"
              trigger={scramble}
              duration={900}
            />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-base sm:text-lg max-w-xl mx-auto"
            style={{ color: 'rgba(255,248,240,0.8)', fontFamily: '"Outfit", sans-serif' }}
          >
            8 premium Nigerian spices — organically processed, preservative-free, and full of authentic flavour.
          </motion.p>
        </div>
      </section>

      {/* ===== PRODUCT GRID ===== */}
      <section className="py-20" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl sm:text-4xl font-black mb-3"
              style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
            >
              All Products
            </h2>
            <p
              className="text-sm max-w-lg mx-auto"
              style={{ color: '#2D1200', opacity: 0.7, fontFamily: '"Outfit", sans-serif' }}
            >
              Order directly on WhatsApp — same-day confirmation, fast Nigeria-wide delivery.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRODUCT SPOTLIGHT ===== */}
      <section className="py-20" style={{ backgroundColor: '#F5EDE0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center mb-10"
          >
            <span
              className="inline-block text-xs font-bold tracking-widest uppercase mb-3"
              style={{ color: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
            >
              Did You Know?
            </span>
            <h2
              className="text-2xl sm:text-3xl font-black"
              style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
            >
              These Spices Are Also Perfect for Tea
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Ginger', benefit: 'Soothes nausea & aids digestion', emoji: '🫚' },
              { name: 'Turmeric', benefit: 'Anti-inflammatory golden tea', emoji: '🌿' },
              { name: 'Cayenne', benefit: 'Metabolism boost & warmth', emoji: '🌶️' },
              { name: 'Cinnamon', benefit: 'Blood sugar balance & aroma', emoji: '🍂' },
            ].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center"
              >
                <span className="text-3xl block mb-3">{item.emoji}</span>
                <h3
                  className="font-bold mb-1"
                  style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
                >
                  {item.name} Tea
                </h3>
                <p
                  className="text-sm"
                  style={{ color: '#2D1200', opacity: 0.7, fontFamily: '"Outfit", sans-serif' }}
                >
                  {item.benefit}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHOLESALE ===== */}
      <section
        className="py-20 lg:py-28"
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
                Wholesale & Bulk Orders
              </span>
              <h2
                className="text-3xl sm:text-4xl font-black text-white mb-5 leading-tight"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                Stock Your Store with InstaCook Spices
              </h2>
              <p
                className="text-base leading-relaxed mb-6"
                style={{ color: 'rgba(245,237,224,0.8)', fontFamily: '"Outfit", sans-serif' }}
              >
                Are you a supermarket, restaurant, hotel, or food distributor? We offer bulk and wholesale pricing with flexible delivery options across Nigeria. Partner with us and give your customers the best Nigerian spice experience.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Competitive wholesale pricing',
                  'Custom branding & private label options',
                  'Consistent quality & reliable supply',
                  'Nationwide delivery & logistics support',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm"
                    style={{ color: 'rgba(245,237,224,0.85)', fontFamily: '"Outfit", sans-serif' }}
                  >
                    <span className="text-yellow-400">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="https://wa.me/2348183128429?text=Hi%2C%20I'm%20interested%20in%20wholesale%20orders%20for%20InstaCook%20Spices"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-bold text-white transition-all duration-200 hover:scale-105"
                style={{ backgroundColor: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
              >
                <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Get Wholesale Pricing
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden aspect-[4/3]"
            >
              <img src={wholesaleImg} alt="Wholesale spice jars" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}
