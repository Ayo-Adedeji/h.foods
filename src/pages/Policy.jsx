import { motion } from 'framer-motion'

const sections = [
  {
    id: 'return',
    icon: '↩️',
    title: 'Return Policy',
    content: [
      'We want you to be completely satisfied with every InstaCook Spices purchase. If you receive a product that is damaged, defective, or not as described, you may return it within 7 days of receipt.',
      'To initiate a return, please contact us on WhatsApp at 08183128429 or email us at hephzyjehfoods@gmail.com with your order details and a photo of the affected product.',
      'Products must be returned in their original packaging, unused and in the same condition as received. Returns are subject to inspection before approval.',
    ],
  },
  {
    id: 'refund',
    icon: '💳',
    title: 'Refund Policy',
    content: [
      'Once a return is approved and we have received and inspected the returned item, we will process your refund within 3–5 business days.',
      'Refunds will be issued via the original payment method or as store credit, at the customer\'s preference.',
      'Shipping costs for returns are borne by the customer unless the return is due to our error or a defective product.',
      'We do not offer refunds for purchases where the product was correctly delivered, is in good condition, and matches the description — only for verified defects or errors on our part.',
    ],
  },
  {
    id: 'satisfaction',
    icon: '😊',
    title: 'Customer Satisfaction',
    content: [
      'Your satisfaction is our highest priority. We are committed to ensuring every customer has a positive experience with InstaCook Spices from the moment of order to the last pinch of spice.',
      'If for any reason you are not satisfied with your purchase, please reach out to us immediately. We will work with you to find a resolution — whether that is a replacement, exchange, or refund.',
      'We take all customer feedback seriously and use it to continuously improve our products and service.',
    ],
  },
  {
    id: 'quality',
    icon: '🏆',
    title: 'Quality Guarantee',
    content: [
      'Every InstaCook Spice is organically processed from carefully selected raw materials. We guarantee that our products contain no artificial preservatives, colourings, flavour enhancers, or additives of any kind.',
      'Our spices are processed in a hygienic facility and packaged to maintain maximum freshness and potency. Each batch is quality-checked before packaging.',
      'If a product does not meet our stated quality standards upon receipt, we will replace it at no cost to you.',
    ],
  },
  {
    id: 'wholesale',
    icon: '📦',
    title: 'Wholesale Terms',
    content: [
      'Wholesale and bulk orders are available for supermarkets, restaurants, hotels, caterers, and food distributors. Minimum wholesale order quantities apply and vary by product.',
      'Wholesale pricing is negotiated on a case-by-case basis depending on order volume, frequency, and location. Contact us on WhatsApp or by email to discuss wholesale terms.',
      'Payment terms for wholesale orders: 50% upfront, 50% on delivery for new accounts. Established accounts may qualify for credit terms after 3 successful orders.',
      'We reserve the right to cancel or decline wholesale orders that do not meet our minimum quantity requirements.',
    ],
  },
  {
    id: 'shipping',
    icon: '🚚',
    title: 'Shipping Policy',
    content: [
      'We deliver across Nigeria. Delivery times vary by location: Lagos and Abuja — 1–2 business days; other major cities — 2–4 business days; remote areas — 4–7 business days.',
      'Shipping fees are calculated based on the delivery location and order weight. You will be informed of the shipping cost before confirming your order.',
      'We partner with trusted logistics companies to ensure your spices arrive safely. Once dispatched, you will receive a tracking reference where available.',
      'We are not responsible for delays caused by logistics partners, natural disasters, or other events beyond our control. However, we will always work to find a resolution for you.',
    ],
  },
  {
    id: 'privacy',
    icon: '🔒',
    title: 'Privacy Policy',
    content: [
      'Hephzyjeh Foods Nigeria Limited respects your privacy. Any personal information you share with us — including name, phone number, address, and email — is used solely to process and fulfil your orders.',
      'We do not sell, rent, or share your personal information with third parties except where necessary to fulfil your order (e.g., logistics partners for delivery).',
      'Your contact information may be used to send you product updates and promotional offers. You can opt out at any time by informing us on WhatsApp or by email.',
      'We use appropriate security measures to protect your information from unauthorised access or disclosure.',
    ],
  },
  {
    id: 'contact',
    icon: '📞',
    title: 'Contact Policy',
    content: [
      'We aim to respond to all customer enquiries within 2 hours during business hours (Monday–Saturday, 8am–8pm WAT). Enquiries received outside of business hours will be addressed on the next business day.',
      'For the fastest response, contact us via WhatsApp at 08183128429. You can also reach us by email at hephzyjehfoods@gmail.com.',
      'For order-related enquiries, please have your order details ready (product name, quantity, delivery address, and payment reference if applicable) when contacting us.',
      'We treat all customer communications with respect and confidentiality. We expect the same in return and reserve the right to decline service to customers who engage in abusive or disrespectful communication.',
    ],
  },
]

export default function Policy() {
  return (
    <main>
      {/* ===== HERO ===== */}
      <section
        className="pt-32 pb-16 relative overflow-hidden"
        style={{ backgroundColor: '#1A0A00' }}
      >
        <div
          className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-5 -translate-y-1/3 translate-x-1/3"
          style={{ backgroundColor: '#E8231A' }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-4 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full"
            style={{ backgroundColor: '#E8231A', color: 'white', fontFamily: '"Outfit", sans-serif' }}
          >
            Policies
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl sm:text-5xl font-black text-white mb-4"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            Our Policies & Commitments
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-base sm:text-lg"
            style={{ color: 'rgba(245,237,224,0.8)', fontFamily: '"Outfit", sans-serif' }}
          >
            We are committed to transparency and customer trust. Here's everything you need to know about how we operate.
          </motion.p>
        </div>
      </section>

      {/* ===== QUICK NAV ===== */}
      <section className="py-8 sticky top-16 md:top-20 z-30" style={{ backgroundColor: '#F5EDE0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 overflow-x-auto">
          <div className="flex gap-3 min-w-max">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-xs font-semibold px-4 py-2 rounded-full transition-all duration-200 whitespace-nowrap hover:scale-105"
                style={{
                  backgroundColor: '#FFF8F0',
                  color: '#E8231A',
                  border: '1px solid #E8231A',
                  fontFamily: '"Outfit", sans-serif',
                }}
              >
                {s.icon} {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===== POLICY SECTIONS ===== */}
      <section className="py-12" style={{ backgroundColor: '#FFF8F0' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
          {sections.map((section, i) => (
            <motion.div
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="scroll-mt-32"
            >
              <div
                className="rounded-2xl p-8"
                style={{ backgroundColor: i % 2 === 0 ? '#F5EDE0' : 'white' }}
              >
                <div className="flex items-center gap-4 mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ backgroundColor: '#E8231A' + '15' }}
                  >
                    {section.icon}
                  </div>
                  <h2
                    className="text-2xl font-black"
                    style={{ fontFamily: '"Playfair Display", serif', color: '#1A0A00' }}
                  >
                    {section.title}
                  </h2>
                </div>
                <div className="space-y-4">
                  {section.content.map((para, j) => (
                    <p
                      key={j}
                      className="text-sm leading-relaxed"
                      style={{ color: '#2D1200', opacity: 0.8, fontFamily: '"Outfit", sans-serif' }}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== CONTACT CTA ===== */}
      <section className="py-16" style={{ backgroundColor: '#E8231A' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
          >
            <h2
              className="text-2xl sm:text-3xl font-black text-white mb-3"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Questions About Our Policies?
            </h2>
            <p
              className="text-sm mb-6"
              style={{ color: 'rgba(255,255,255,0.85)', fontFamily: '"Outfit", sans-serif' }}
            >
              Our team is available Monday–Saturday, 8am–8pm WAT.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://wa.me/2348183128429"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-white transition-all duration-200 hover:scale-105 text-sm"
                style={{ color: '#25D366', fontFamily: '"Outfit", sans-serif' }}
              >
                WhatsApp Us
              </a>
              <a
                href="mailto:hephzyjehfoods@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold border-2 border-white text-white transition-all duration-200 hover:scale-105 text-sm"
                style={{ fontFamily: '"Outfit", sans-serif' }}
              >
                Send Email
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
