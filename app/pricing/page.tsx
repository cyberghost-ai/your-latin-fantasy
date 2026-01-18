'use client'

import { motion } from 'framer-motion'
import { Check, Star, Zap, Shield, Clock, HelpCircle } from 'lucide-react'

export default function PricingPage() {
  const packages = [
    {
      name: 'Bronze',
      price: 'KSh 8,999',
      period: 'one-time',
      description: 'Perfect for personal portfolios or small businesses',
      popular: false,
      features: [
        '1-page responsive website',
        'Mobile-first design',
        'Contact form',
        'Basic SEO setup',
        '1-month free support',
        'Google Analytics',
        'Social media links'
      ],
      color: 'from-gray-400 to-gray-600'
    },
    {
      name: 'Silver',
      price: 'KSh 19,999',
      period: 'one-time',
      description: 'Ideal for growing businesses',
      popular: true,
      features: [
        '5-page professional website',
        'Advanced SEO optimization',
        'Social media integration',
        'Blog setup',
        '3-month free support',
        'Speed optimization',
        'Monthly analytics report',
        'Content management system',
        'Email newsletter setup'
      ],
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Gold',
      price: 'KSh 34,999',
      period: 'one-time',
      description: 'Complete solution for established businesses',
      popular: false,
      features: [
        '10-page premium website',
        'E-commerce ready',
        'Content creation (5 pages)',
        'Advanced SEO package',
        '6-month support & maintenance',
        'Priority support',
        'Monthly performance reports',
        'Custom animations',
        'Multi-language support',
        'M-Pesa integration',
        'Training sessions'
      ],
      color: 'from-yellow-500 to-orange-500'
    }
  ]

  const addons = [
    { name: 'Additional Pages', price: 'KSh 2,000/page' },
    { name: 'E-commerce Setup', price: 'From KSh 15,000' },
    { name: 'Logo Design', price: 'KSh 5,000' },
    { name: 'Content Writing', price: 'KSh 500/page' },
    { name: 'Monthly SEO', price: 'KSh 5,000/month' },
    { name: 'Website Maintenance', price: 'KSh 3,000/month' },
    { name: 'Hosting & Domain', price: 'KSh 2,500/year' },
    { name: 'Photo Shoot', price: 'KSh 10,000/session' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-purple-600 via-pink-500 to-rose-500 text-white py-24 overflow-hidden">
        <motion.div 
          className="absolute inset-0"
          animate={{
            background: [
              'linear-gradient(135deg, rgba(124, 58, 237, 0.9) 0%, rgba(236, 72, 153, 0.9) 100%)',
              'linear-gradient(135deg, rgba(236, 72, 153, 0.9) 0%, rgba(244, 63, 94, 0.9) 100%)',
              'linear-gradient(135deg, rgba(244, 63, 94, 0.9) 0%, rgba(124, 58, 237, 0.9) 100%)'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span 
              className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              💰 Transparent Pricing - No Hidden Fees
            </motion.span>
            
            <motion.h1 
              className="text-5xl md:text-8xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="block">Simple,</span>
              <span className="block text-4xl md:text-6xl opacity-90">Transparent Pricing</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              All-inclusive packages with no hidden fees. Pay once, own your website forever.
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              className={`relative rounded-3xl overflow-hidden ${
                pkg.popular 
                  ? 'shadow-2xl transform scale-105 z-10' 
                  : 'shadow-xl'
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              {/* Popular badge */}
              {pkg.popular && (
                <motion.div 
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-bold"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2
                  }}
                >
                  ⭐ MOST POPULAR
                </motion.div>
              )}
              
              <div className={`h-2 bg-gradient-to-r ${pkg.color}`} />
              
              <div className="bg-white p-8">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                  <p className="text-gray-600">{pkg.description}</p>
                </div>
                
                <div className="text-center mb-8">
                  <div className="text-5xl font-bold text-gray-900 mb-2">{pkg.price}</div>
                  <div className="text-gray-500">/{pkg.period}</div>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <motion.li 
                      key={idx}
                      className="flex items-center text-gray-700"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                    >
                      <Check className="text-green-500 mr-3 flex-shrink-0" size={20} />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
                
                <motion.a
                  href="/contact"
                  className={`block text-center py-4 rounded-xl font-bold text-lg ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg'
                      : 'bg-gradient-to-r from-gray-900 to-gray-700 text-white hover:shadow-lg'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Choose {pkg.name} Plan
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Additional Services */}
      <div className="bg-gradient-to-r from-gray-50 to-white py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Additional <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              Customize your package with these add-ons
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {addons.map((addon, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <h3 className="font-bold text-lg text-gray-900 mb-2">{addon.name}</h3>
                <div className="text-pink-600 font-bold">{addon.price}</div>
                <motion.button
                  onClick={() => window.location.href = `/contact?service=${encodeURIComponent(addon.name)}`}
                  className="mt-4 text-sm text-gray-600 hover:text-pink-600"
                  whileHover={{ x: 5 }}
                >
                  Add to package →
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-3xl p-8 md:p-12">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose <span className="text-pink-600">Our Services?</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Fast Delivery',
                description: 'Get your website live in weeks, not months'
              },
              {
                icon: Shield,
                title: 'Quality Guarantee',
                description: 'We stand by our work with a satisfaction guarantee'
              },
              {
                icon: Clock,
                title: 'Ongoing Support',
                description: 'Get help when you need it with our support packages'
              }
            ].map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 bg-gradient-to-r from-pink-500 to-purple-500">
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="container mx-auto px-4 pb-20">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Pricing <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">FAQ</span>
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Common questions about our pricing and packages
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            {
              q: 'Is there a monthly payment option?',
              a: 'We offer one-time payments only. However, maintenance and SEO services are available as monthly subscriptions.'
            },
            {
              q: 'What happens after I pay?',
              a: 'We start immediately with a discovery call, then move to design mockups, development, and finally launch.'
            },
            {
              q: 'Can I upgrade my package later?',
              a: 'Yes, you can upgrade at any time. We\'ll apply your previous payment towards the new package.'
            },
            {
              q: 'Do you offer refunds?',
              a: 'We offer a 14-day satisfaction guarantee. If you\'re not happy, we\'ll refund your payment.'
            }
          ].map((faq, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex items-start mb-4">
                <HelpCircle className="text-pink-500 mr-3 flex-shrink-0" size={24} />
                <h3 className="text-xl font-bold text-gray-900">{faq.q}</h3>
              </div>
              <p className="text-gray-600">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <div className="container mx-auto px-4 pb-20 text-center">
        <motion.div
          className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-12 text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Star className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Need a <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Custom Package?</span>
          </h2>
          <p className="text-gray-300 text-xl mb-10 max-w-2xl mx-auto">
            Contact us for a personalized quote tailored to your specific needs and budget
          </p>
          <motion.a
            href="/contact"
            className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-4 px-12 rounded-full text-lg shadow-2xl hover:shadow-3xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Custom Quote
          </motion.a>
        </motion.div>
      </div>
    </div>
  )
}
