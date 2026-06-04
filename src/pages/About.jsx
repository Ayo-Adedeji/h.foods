import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrambleText from '../components/ScrambleText'
import img9 from '../assets/9.jpg'
import img11 from '../assets/11.JPG'
import img12 from '../assets/12.JPG'
import img13 from '../assets/13.JPG'
import img15 from '../assets/15.JPG'
import img19 from '../assets/19.JPG'
import imgOwner from '../assets/Owner.jpeg'
import imgTurmeric from '../assets/IMG_3101.JPG'

const values = [
  { icon: '🌿', title: 'Organic Processing', desc: 'Every spice is carefully sourced and processed without synthetic additives.' },
  { icon: '🔬', title: 'Quality Tested', desc: 'Strict quality checks ensure every batch meets our high flavour and safety standards.' },
  { icon: '🇳🇬', title: 'Nigerian Heritage', desc: 'Rooted in authentic Nigerian culinary tradition, honouring generations of flavour wisdom.' },
  { icon: '💚', title: 'Wellness Focused', desc: 'Our spices are chosen for their dual power — bold taste and real health benefits.' },
]

const timeline = [
  { year: '2021', title: 'The Beginning', desc: 'Hephzyjeh Foods Nigeria Limited was founded with a vision to redefine Nigerian spice packaging and quality.' },
  { year: '2022', title: 'First Products', desc: 'Launched our flagship Cayenne Pepper and Suya Spice, which instantly gained a loyal customer base.' },
  { year: '2023', title: 'Expanding the Range', desc: 'Added Turmeric, Garlic, Ginger, Cinnamon, and Pepper Soup Spice Mix to the InstaCook Spices line.' },
  { year: '2024', title: 'In Stores Nationwide', desc: 'InstaCook Spices now reaches supermarket shelves and thousands of households across Nigeria.' },
]

export default function About() {
  const [scramble, setScramble] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setScramble(true), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <main>
      {/* ===== HERO ===== */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <img
          src={img9}
          alt="About InstaCook Spices"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(26,10,0,0.5) 40%, rgba(232,35,26,0.15))' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-4 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full"
            style={{ backgroundColor: '#E8231A', color: 'white', fontFamily: '"Outfit", sans-serif' }}
          >
            Our Story
          </motion.span>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4 max-w-3xl break-words"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            <ScrambleText
              text="From Nigerian Farms to Your Table"
              trigger={scramble}
              duration={900}
            />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-base sm:text-lg max-w-xl"
            style={{ color: 'rgba(255,248,240,0.8)', fontFamily: '"Outfit", sans-serif' }}
          >
            Discover the people, passion, and purpose behind InstaCook Spices — Nigeria's premium spice brand.
          </motion.p>
        </div>
      </section>

      {/* ===== WHO WE ARE ===== */}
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
                Who We Are
              </span>
              <h2
                className="text-3xl sm:text-4xl font-black mb-5 leading-tight"
                style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
              >
                Hephzyjeh Foods Nigeria Limited
              </h2>
              <p
                className="text-base leading-relaxed mb-5"
                style={{ color: '#2D1200', opacity: 0.8, fontFamily: '"Outfit", sans-serif' }}
              >
                We are a Nigerian food company dedicated to producing premium, authentic spices under our InstaCook Spices brand. Our mission is simple: bring the full, bold flavour of traditional Nigerian spices to modern kitchens — without compromise.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: '#2D1200', opacity: 0.8, fontFamily: '"Outfit", sans-serif' }}
              >
                Every product we create is organically processed, free from artificial preservatives, and packaged to maintain maximum freshness and potency. We believe great food starts with great spices.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                <img src={img13} alt="All spices" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden aspect-square">
                  <img src={imgTurmeric} alt="Turmeric lifestyle" className="w-full h-full object-cover" />
                </div>
                <div
                  className="rounded-2xl p-4"
                  style={{ backgroundColor: '#E8231A' }}
                >
                  <p className="text-2xl font-black text-white" style={{ fontFamily: '"Playfair Display", serif' }}>8+</p>
                  <p className="text-xs font-semibold text-white mt-1" style={{ fontFamily: '"Outfit", sans-serif' }}>Premium Spice Varieties</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== WHY OUR SPICES MATTER ===== */}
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
              Why It Matters
            </span>
            <h2
              className="text-3xl sm:text-4xl font-black max-w-xl mx-auto"
              style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
            >
              Our Spices Are More Than Just Flavour
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center"
              >
                <span className="text-4xl block mb-4">{v.icon}</span>
                <h3
                  className="font-bold mb-2"
                  style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
                >
                  {v.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: '#2D1200', opacity: 0.7, fontFamily: '"Outfit", sans-serif' }}
                >
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== OUR SOLUTION / TIMELINE ===== */}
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
              Our Solution
            </span>
            <h2
              className="text-3xl sm:text-4xl font-black mb-4"
              style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
            >
              How We're Changing the Spice Industry
            </h2>
            <p
              className="text-base max-w-2xl mx-auto"
              style={{ color: '#2D1200', opacity: 0.7, fontFamily: '"Outfit", sans-serif' }}
            >
              The Nigerian market was flooded with low-quality, adulterated spices. We saw the problem and built the solution — a brand you can trust for purity, flavour, and value.
            </p>
          </motion.div>

          <div className="relative max-w-2xl mx-auto">
            {/* Timeline line */}
            <div
              className="absolute left-8 top-0 bottom-0 w-0.5 hidden sm:block"
              style={{ backgroundColor: '#E8231A', opacity: 0.2 }}
            />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: i * 0.15 }}
                  className="flex gap-6 items-start"
                >
                  <div
                    className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center font-black text-sm text-white relative z-10"
                    style={{ backgroundColor: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
                  >
                    {item.year}
                  </div>
                  <div className="pt-3">
                    <h3
                      className="font-bold mb-1"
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
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== OWNER SECTION ===== */}
      <section
        className="py-20 lg:py-28 relative overflow-hidden"
        style={{ backgroundColor: '#1A0A00' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              <div className="rounded-2xl overflow-hidden aspect-[3/4] max-w-sm mx-auto">
                <img src={imgOwner} alt="Founder of Hephzyjeh Foods" className="w-full h-full object-cover" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <span
                className="inline-block text-xs font-bold tracking-widest uppercase mb-4"
                style={{ color: '#F5A800', fontFamily: '"Outfit", sans-serif' }}
              >
                Meet the Founder
              </span>
              <h2
                className="text-3xl sm:text-4xl font-black text-white mb-5 leading-tight"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                The Vision Behind InstaCook Spices
              </h2>
              <p
                className="text-base leading-relaxed mb-5"
                style={{ color: 'rgba(245,237,224,0.8)', fontFamily: '"Outfit", sans-serif' }}
              >
                Founded by a passionate Nigerian food entrepreneur, Hephzyjeh Foods was created to solve a real problem: the lack of premium, trustworthy spices in the Nigerian market. What started as a personal frustration became a mission to empower every Nigerian household with the best flavours their country has to offer.
              </p>
              <p
                className="text-base leading-relaxed mb-8"
                style={{ color: 'rgba(245,237,224,0.8)', fontFamily: '"Outfit", sans-serif' }}
              >
                "I want every cook — from the home kitchen to the professional restaurant — to know they can trust what's in their InstaCook jar. No shortcuts. Pure quality, always."
              </p>
              <div
                className="inline-block px-4 py-2 rounded-full text-sm font-bold"
                style={{ backgroundColor: '#F5A800', color: '#1A0A00', fontFamily: '"Outfit", sans-serif' }}
              >
                Founder, Hephzyjeh Foods Nigeria Limited
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== STORE GALLERY ===== */}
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
              Store Presence
            </span>
            <h2
              className="text-3xl sm:text-4xl font-black"
              style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
            >
              Find Us in Stores Near You
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[img11, img12, img15].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl overflow-hidden aspect-[4/3]"
              >
                <img src={src} alt={`Store display ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EVENTS SECTION ===== */}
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
                Events & Activations
              </span>
              <h2
                className="text-3xl sm:text-4xl font-black mb-5 leading-tight"
                style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
              >
                We Go Where the Food Is
              </h2>
              <p
                className="text-base leading-relaxed mb-6"
                style={{ color: '#2D1200', opacity: 0.75, fontFamily: '"Outfit", sans-serif' }}
              >
                From food festivals and market activations to pop-up events, InstaCook Spices is always where the action is. We love connecting with our customers face-to-face, sharing recipe demos, and bringing authentic Nigerian flavour to every table.
              </p>
              <a
                href="https://wa.me/2348183128429?text=Hi%2C%20I'd%20like%20to%20know%20about%20upcoming%20events"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white transition-all duration-200 hover:scale-105"
                style={{ backgroundColor: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
              >
                Ask About Events
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden aspect-[4/3]"
            >
              <img src={img19} alt="InstaCook Spices at outdoor event" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20" style={{ backgroundColor: '#E8231A' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
          >
            <h2
              className="text-3xl sm:text-4xl font-black text-white mb-4"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Taste the Difference Today
            </h2>
            <p
              className="mb-8"
              style={{ color: 'rgba(255,255,255,0.85)', fontFamily: '"Outfit", sans-serif' }}
            >
              Explore our full range of premium Nigerian spices.
            </p>
            <Link
              to="/products"
              className="inline-block px-10 py-4 rounded-full font-bold bg-white transition-all duration-200 hover:scale-105"
              style={{ color: '#E8231A', fontFamily: '"Outfit", sans-serif' }}
            >
              Shop All Spices
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
