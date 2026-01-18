'use client'

import { motion } from 'framer-motion'
import { Palette, Search, Smartphone, Zap, Shield, Headphones, Globe, Code, ShoppingCart, BarChart, Users, Rocket } from 'lucide-react'
import { useState } from 'react'

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState('web')
  
  const webServices = [
    {
      icon: Palette,
      title: 'Website Design',
      description: 'Custom, responsive designs that work beautifully on all devices.',
      price: 'From KSh 8,999',
      features: ['Mobile-first', 'Modern UI/UX', 'Brand alignment'],
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: Code,
      title: 'Web Development',
      description: 'Fast, secure, and scalable websites built with modern technologies.',
      price: 'From KSh 15,999',
      features: ['Next.js/React', 'TypeScript', 'Tailwind CSS'],
      color: 'from-purple-500 to-indigo-500'
    },
    {
      icon: ShoppingCart,
      title: 'E-commerce',
      description: 'Online stores with secure payments and inventory management.',
      price: 'From KSh 29,999',
      features: ['MPesa integration', 'Product management', 'Order tracking'],
      color: 'from-blue-500 to-cyan-500'
    }
  ]

  const seoServices = [
    {
      icon: Search,
      title: 'SEO Optimization',
      description: 'Get found on Google by customers searching in Kenya.',
      price: 'From KSh 15,000',
      features: ['Keyword research', 'On-page SEO', 'Local SEO'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: BarChart,
      title: 'Analytics Setup',
      description: 'Track website performance and visitor behavior.',
      price: 'From KSh 8,000',
      features: ['Google Analytics', 'Heatmaps', 'Conversion tracking'],
      color: 'from-orange-500 to-amber-500'
    },
    {
      icon: Users,
      title: 'Social Media SEO',
      description: 'Optimize your social profiles for better visibility.',
      price: 'From KSh 12,000',
      features: ['Profile optimization', 'Content strategy', 'Engagement'],
      color: 'from-red-500 to-pink-500'
    }
  ]

  const maintenanceServices = [
    {
      icon: Shield,
      title: 'Security',
      description: 'Keep your website safe from threats and attacks.',
      price: 'KSh 3,000/month',
      features: ['SSL certificates', 'Malware scanning', 'Backups'],
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: Headphones,
      title: 'Support & Training',
      description: 'Learn to manage your website with ongoing support.',
      price: 'KSh 5,000/month',
      features: ['24/7 support', 'Video tutorials', 'Monthly reports'],
      color: 'from-teal-500 to-green-500'
    },
    {
      icon: Rocket,
      title: 'Performance Boost',
      description: 'Speed up your website for better user experience.',
      price: 'KSh 8,000 one-time',
      features: ['Speed optimization', 'Image compression', 'Caching'],
      color: 'from-violet-500 to-purple-500'
    }
  ]

  const processSteps = [
    { number: '01', title: 'Consultation', description: 'Free discovery call to understand your needs' },
    { number: '02', title: 'Planning', description: 'Strategy and timeline development' },
    { number: '03', title: 'Design', description: 'Mockups and design approval' },
    { number: '04', title: 'Development', description: 'Coding and implementation' },
    { number: '05', title: 'Testing', description: 'Quality assurance and revisions' },
    { number: '06', title: 'Launch', description: 'Deployment and training' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-purple-600 via-pink-500 to-rose-500 text-white py-24 overflow-hidden">
        {/* Animated gradient background */}
        <motion.div 
          className="absolute inset-0"
          animate={{
            background: [
              'linear-gradient(135deg, #7c3aed 0%, #ec4899 50%, #f43f5e 100%)',
              'linear-gradient(135deg, #f43f5e 0%, #7c3aed 50%, #ec4899 100%)',
              'linear-gradient(135deg, #ec4899 0%, #f43f5e 50%, #7c3aed 100%)',
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Floating elements */}
        <motion.div 
          className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"
          animate={{ 
            y: [0, 40, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-80 h-80 bg-white/5 rounded-full blur-3xl"
          animate={{ 
            y: [0, -40, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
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
              🚀 Premium Web Solutions
            </motion.span>
            
            <motion.h1 
              className="text-5xl md:text-8xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="block">Web Services</span>
              <span className="block text-4xl md:text-6xl opacity-90">for Kenya</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Professional web solutions tailored for Kenyan businesses, startups, and individuals.
              All packages include mobile optimization and basic SEO.
            </motion.p>
            
            <motion.div 
              className="inline-flex bg-white/10 backdrop-blur-sm rounded-2xl p-1 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              {[
                { id: 'web', label: 'Web Design' },
                { id: 'seo', label: 'SEO & Analytics' },
                { id: 'maintenance', label: 'Maintenance' }
              ].map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-xl font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-white text-purple-600 shadow-lg'
                      : 'text-white hover:bg-white/10'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tab.label}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="container mx-auto px-4 py-16">
        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {(activeTab === 'web' ? webServices : 
            activeTab === 'seo' ? seoServices : 
            maintenanceServices).map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                className="group relative overflow-hidden bg-white rounded-3xl shadow-xl hover:shadow-2xl border border-gray-100"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ y: -15 }}
              >
                {/* Gradient border effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
                
                <div className="p-8 relative">
                  {/* Icon with gradient background */}
                  <motion.div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 bg-gradient-to-r ${service.color}`}
                    animate={{ 
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      repeatDelay: 3,
                      delay: index * 0.5
                    }}
                  >
                    <Icon className="text-white" size={28} />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <motion.li 
                        key={idx} 
                        className="flex items-center text-gray-700"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 + idx * 0.1 }}
                      >
                        <div className="w-2 h-2 rounded-full bg-pink-500 mr-3" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                  
                  {/* Price */}
                  <motion.div 
                    className="text-2xl font-bold text-gray-900 mb-6"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.3 }}
                  >
                    {service.price}
                  </motion.div>
                  
                  {/* CTA Button */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <a 
                      href="/contact" 
                      className={`block text-center py-3 px-6 rounded-xl font-bold text-white bg-gradient-to-r ${service.color} hover:shadow-lg transition`}
                    >
                      Get Started
                    </a>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* Process Section */}
      <div className="bg-gradient-to-b from-white to-gray-50 py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Process</span>
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              A streamlined workflow designed to deliver exceptional results
            </p>
          </motion.div>

          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink-500 to-purple-500 hidden md:block" />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  className={`relative ${index % 2 === 0 ? 'md:pr-8 lg:pr-12' : 'md:pl-8 lg:pl-12'} ${index >= 3 ? 'md:mt-8' : ''}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow">
                    <motion.div 
                      className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-2xl font-bold"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {step.number}
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Why Choose Us for <span className="text-pink-600">Kenya?</span>
              </h2>
              <p className="text-gray-700 text-lg mb-8">
                We understand the unique challenges and opportunities of the Kenyan market. 
                Our solutions are tailored to help your business thrive online.
              </p>
              <ul className="space-y-4">
                {[
                  '🇰🇪 Local market expertise',
                  '📱 Mobile-first optimization (85% of Kenya uses mobile)',
                  '💳 M-Pesa payment integration',
                  '⚡ Fast loading for slow connections',
                  '💰 Affordable pricing for entrepreneurs',
                  '🎯 Results-driven approach'
                ].map((item, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-center text-gray-700"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <div className="w-3 h-3 rounded-full bg-pink-500 mr-4" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl p-8 text-white">
                <Globe className="w-16 h-16 mb-6" />
                <h3 className="text-2xl font-bold mb-4">Kenya-First Approach</h3>
                <p className="opacity-90 mb-6">
                  We build websites that work perfectly in the Kenyan context, 
                  considering internet speeds, devices, and user behavior.
                </p>
                <motion.a
                  href="/contact"
                  className="inline-block bg-white text-pink-600 hover:bg-gray-100 font-bold py-3 px-6 rounded-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get Kenya-Ready Website
                </motion.a>
              </div>
              
              {/* Floating elements */}
              <motion.div 
                className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400 rounded-2xl shadow-lg flex items-center justify-center"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <span className="text-2xl">🇰🇪</span>
              </motion.div>
              <motion.div 
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-400 rounded-2xl shadow-lg flex items-center justify-center"
                animate={{ 
                  y: [0, 10, 0],
                  rotate: [0, -10, 10, 0]
                }}
                transition={{ 
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              >
                <span className="text-xl">📱</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-12 text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Online Presence?</span>
            </h2>
            <p className="text-gray-300 text-xl mb-8 max-w-2xl mx-auto">
              Let's build a website that not only looks amazing but also drives results for your Kenyan business.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <motion.a
                href="/contact"
                className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-4 px-10 rounded-full text-lg shadow-2xl hover:shadow-3xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Free Consultation
              </motion.a>
              <motion.a
                href="/pricing"
                className="border-2 border-white/50 hover:bg-white/10 text-white font-bold py-4 px-10 rounded-full text-lg backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Pricing
              </motion.a>
            </div>
            <p className="text-gray-400 text-sm mt-8">
              🚀 Free initial consultation • 📅 Flexible timelines • 💯 Money-back guarantee
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
