import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    q: 'What can I use suya spice for?',
    a: 'Suya spice is incredibly versatile! Beyond the classic beef suya, you can use it on chicken, turkey, fish, grilled lamb, shawarma wraps, BBQ ribs, and even roasted vegetables. Anything that goes on a grill or in an oven benefits from that authentic suya aroma.',
  },
  {
    q: 'What are your spices used for besides cooking?',
    a: 'Several of our spices make excellent teas! Ginger Powder is perfect for a warming digestive tea. Turmeric Powder makes a golden milk or "turmeric latte." Cayenne Pepper can be added to lemon water for a metabolism boost. Cinnamon Powder works beautifully in teas, coffee, and smoothies.',
  },
  {
    q: 'Are your spices spicy?',
    a: 'It depends on the spice! Our Cayenne Pepper is genuinely hot. The Pepper Soup Spice Mix has a warming heat. Suya Spice is moderately spiced. Turmeric, Garlic, Ginger, and Cinnamon are mild to warm but not hot. Just let us know your spice preference when ordering and we\'ll guide you!',
  },
  {
    q: 'Do your spices contain preservatives or additives?',
    a: 'Absolutely not. Every InstaCook Spice is organically processed and packaged with zero artificial preservatives, colourings, or additives. What you get in every jar is 100% pure spice — nothing added, nothing taken away. That\'s our promise.',
  },
  {
    q: 'Which spice is best for cooking chicken?',
    a: 'For chicken, we highly recommend our Suya Spice for that smoky, nutty Nigerian flavour. For a different profile, Garlic Powder and Ginger Powder work beautifully together as a marinade base. Our Pepper Soup Spice Mix also gives chicken a rich, deep aroma. We also take custom blend orders — just message us!',
  },
  {
    q: 'Which spice combination is best for a beginner cook?',
    a: 'Start with the basics: Ginger Powder + Garlic Powder as your everyday base for soups and stews. Add Cayenne Pepper for heat. Then explore our Suya Spice for grilling. These four spices will handle 90% of Nigerian recipes beautifully. We also offer beginner-friendly custom blend advice — just WhatsApp us!',
  },
]

function AccordionItem({ faq, index, isOpen, onToggle }) {
  const [wasOpened, setWasOpened] = useState(false)

  // Track if this item has ever been opened
  if (isOpen && !wasOpened) setWasOpened(true)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ delay: index * 0.08 }}
      className="rounded-2xl overflow-hidden transition-all duration-200"
      style={{
        backgroundColor: '#FFF8F0',
        borderLeft: wasOpened && !isOpen ? '3px solid rgba(232,35,26,0.25)' : '3px solid transparent',
      }}
    >
      <button
        onClick={() => onToggle(index)}
        className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
        aria-expanded={isOpen}
      >
        <span
          className="text-base font-bold pr-4 leading-snug"
          style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
        >
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: isOpen ? '#E8231A' : '#F5EDE0' }}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke={isOpen ? 'white' : '#1A0A00'}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div
              className="px-6 pb-6 text-sm leading-relaxed"
              style={{ color: '#2D1200', opacity: 0.8, fontFamily: '"Outfit", sans-serif' }}
            >
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const handleToggle = (i) => {
    setOpenIndex(openIndex === i ? null : i)
  }

  return (
    <main>
      {/* ===== HERO ===== */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{ backgroundColor: '#E8231A' }}
      >
        {/* Decorative circles */}
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2"
          style={{ backgroundColor: '#1A0A00' }}
        />
        <div
          className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 translate-y-1/2 -translate-x-1/2"
          style={{ backgroundColor: '#1A0A00' }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-4 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-white/20 text-white"
            style={{ fontFamily: '"Outfit", sans-serif' }}
          >
            Got Questions?
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl sm:text-5xl font-black text-white mb-4"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            Frequently Asked Questions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-base sm:text-lg"
            style={{ color: 'rgba(255,255,255,0.85)', fontFamily: '"Outfit", sans-serif' }}
          >
            Everything you need to know about InstaCook Spices, our products, and ordering.
          </motion.p>
        </div>
      </section>

      {/* ===== ACCORDION ===== */}
      <section className="py-20" style={{ backgroundColor: '#F5EDE0' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={handleToggle}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHATSAPP CTA ===== */}
      <section className="py-20" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ backgroundColor: '#25D366' }}
            >
              <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </div>
            <h2
              className="text-2xl sm:text-3xl font-black mb-3"
              style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
            >
              Still Have Questions?
            </h2>
            <p
              className="text-sm mb-6"
              style={{ color: '#2D1200', opacity: 0.7, fontFamily: '"Outfit", sans-serif' }}
            >
              Our team is always happy to help. Send us a WhatsApp message and we'll respond within minutes.
            </p>
            <a
              href="https://wa.me/2348183128429?text=Hi%2C%20I%20have%20a%20question%20about%20InstaCook%20Spices"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: '#25D366', fontFamily: '"Outfit", sans-serif' }}
            >
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
