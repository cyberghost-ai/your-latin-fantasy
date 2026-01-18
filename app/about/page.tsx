'use client'

import { motion } from 'framer-motion'
import { Award, Globe, Users, Star, Camera, Heart, Sparkles, Target, Zap, CheckCircle, Instagram } from 'lucide-react'

export default function AboutPage() {
  const stats = [
    { icon: Camera, value: '50+', label: 'Photo Sessions' },
    { icon: Globe, value: '30+', label: 'Websites Delivered' },
    { icon: Users, value: '100%', label: 'Client Satisfaction' },
    { icon: Award, value: '4+', label: 'Years Experience' }
  ]

  const values = [
    {
      icon: Star,
      title: 'Excellence',
      description: 'We deliver nothing but the highest quality work, ensuring every project exceeds expectations.',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'We love what we do, and it shows in the attention to detail and care we put into every project.',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: Target,
      title: 'Focus',
      description: 'We specialize in Kenya-focused web solutions, understanding local market needs deeply.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'We stay ahead with modern technologies and design trends to keep your website cutting-edge.',
      color: 'from-purple-500 to-indigo-500'
    }
  ]

  const journey = [
    { 
      year: '2021', 
      title: 'Started Modeling Career', 
      description: 'Began professional modeling in Nairobi, building portfolio and establishing brand presence across Kenya' 
    },
    { 
      year: '2022', 
      title: 'Discovered Web Design', 
      description: 'Learned coding and web development to create a stunning personal portfolio website, realizing the power of digital presence' 
    },
    { 
      year: '2023', 
      title: 'First Web Clients', 
      description: 'Started building websites for local Kenyan businesses, models, and influencers, combining modeling aesthetics with web design' 
    },
    { 
      year: '2024', 
      title: 'Your Latin Fantasy Launch', 
      description: 'Officially launched full-service model & web design agency, serving clients across Kenya with premium websites' 
    },
    { 
      year: '2025', 
      title: 'Expansion & Growth', 
      description: 'Expanded services to include SEO, e-commerce, and mobile app development. Served 50+ clients across East Africa' 
    },
    { 
      year: '2026', 
      title: 'Industry Recognition', 
      description: 'Recognized as leading model-web designer in Kenya. Implementing AI-powered solutions and expanding to international clients' 
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-purple-600 via-pink-500 to-rose-500 text-white py-24 overflow-hidden">
        {/* Animated gradient */}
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
        
        {/* Floating elements */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl"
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
              ✨ The Story Behind Your Latin Fantasy
            </motion.span>
            
            <motion.h1 
              className="text-5xl md:text-8xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="block">About</span>
              <span className="block text-4xl md:text-6xl opacity-90">Your Latin Fantasy</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Where modeling aesthetics meet web design excellence, creating stunning digital experiences for Kenyan businesses since 2021
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Intro Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              {/* Main image - Using 14.jpg */}
              <div className="relative rounded-3xl aspect-square mb-6 overflow-hidden shadow-2xl">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-110"
                  style={{ 
                    backgroundImage: `url(/images/about/profile.jpg)`
                  }}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>
              
              {/* Decorative elements */}
              <motion.div 
                className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl shadow-lg flex items-center justify-center"
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <Star className="text-white" size={24} />
              </motion.div>
              <motion.div 
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl shadow-lg flex items-center justify-center"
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
                <Heart className="text-white" size={20} />
              </motion.div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Model & <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Web Designer</span>
            </h2>
            
            <p className="text-gray-700 text-lg mb-6">
              With over 4 years of experience in the modeling industry, I've mastered the art of visual storytelling 
              and creating compelling online presence. This expertise naturally evolved into web design, where I now 
              help Kenyan businesses establish their digital footprint with stunning, results-driven websites.
            </p>
            
            <p className="text-gray-700 text-lg mb-8">
              Based in Nairobi, I combine my aesthetic eye from modeling with technical web development skills 
              to create beautiful, functional websites that not only look amazing but also drive real business 
              results for clients across Kenya and East Africa.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <motion.a
                href="https://www.instagram.com/your.latin.fantasy"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-3 px-6 rounded-full inline-flex items-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Instagram className="mr-2" size={20} />
                DM on Instagram
              </motion.a>
              <motion.a
                href="/services"
                className="border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white font-bold py-3 px-6 rounded-full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Web Services
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-gray-50 to-white py-16">
        <div className="container mx-auto px-4">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.2 }}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <motion.div
                    className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-4 bg-gradient-to-r from-pink-500 to-purple-500"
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
                  <motion.div 
                    className="text-4xl font-bold text-gray-900 mb-2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>

      {/* Values Section */}
      <div className="container mx-auto px-4 py-20">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Core Values</span>
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            The principles that guide everything we do since 2021
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-shadow h-full">
                  <motion.div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 bg-gradient-to-r ${value.color}`}
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 6,
                      repeat: Infinity,
                      repeatDelay: 2,
                      delay: index * 0.5
                    }}
                  >
                    <Icon className="text-white" size={28} />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Journey Timeline */}
      <div className="bg-gradient-to-r from-gray-50 to-white py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-pink-600">Journey</span> (2021-2026)
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              From modeling beginnings to becoming a leading model-web designer in Kenya
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-500 to-purple-500 transform -translate-x-1/2 hidden md:block" />
            
            {journey.map((step, index) => (
              <motion.div
                key={index}
                className={`relative mb-12 md:mb-0 ${index !== journey.length - 1 ? 'md:mb-20' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'}`}>
                  <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow">
                    <motion.div 
                      className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-2xl font-bold"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {step.year}
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="absolute top-8 left-1/2 w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full border-4 border-white shadow-lg transform -translate-x-1/2 hidden md:block" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Kenya Section */}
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
                Why <span className="text-pink-600">Kenya?</span>
              </h2>
              <p className="text-gray-700 text-lg mb-8">
                As a Kenyan-based professional with 4+ years of experience, I understand the unique challenges 
                and opportunities of our local market. This insight allows me to create websites that truly 
                resonate with Kenyan audiences and drive real business results.
              </p>
              <ul className="space-y-4">
                {[
                  '🇰🇪 4+ years local market understanding',
                  '📱 Mobile-first for Kenyan users (85% mobile internet)',
                  '💳 M-Pesa integration expertise',
                  '⚡ Optimized for local internet speeds',
                  '🌍 Global standards, local touch',
                  '💬 Communication in East Africa Time (EAT)'
                ].map((item, idx) => (
                  <motion.li 
                    key={idx} 
                    className="flex items-center text-gray-700"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                  >
                    <CheckCircle className="text-green-500 mr-4 flex-shrink-0" size={20} />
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
                  Every website we build considers the Kenyan context - from mobile usage patterns 
                  to payment preferences, cultural nuances, and local business practices.
                </p>
                <motion.a
                  href="/contact"
                  className="inline-block bg-white text-pink-600 hover:bg-gray-100 font-bold py-3 px-6 rounded-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Work With a Local Expert
                </motion.a>
              </div>
              
              {/* Floating emojis */}
              <motion.div 
                className="absolute -top-6 -right-6 w-16 h-16 bg-yellow-400 rounded-2xl shadow-lg flex items-center justify-center"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <span className="text-2xl">🇰🇪</span>
              </motion.div>
              <motion.div 
                className="absolute -bottom-6 -left-6 w-14 h-14 bg-green-400 rounded-2xl shadow-lg flex items-center justify-center"
                animate={{ 
                  y: [0, 10, 0],
                  rotate: [0, -10, 10, 0]
                }}
                transition={{ 
                  duration: 6,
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

      {/* Final CTA */}
      <div className="container mx-auto px-4 pb-20 text-center">
        <motion.div
          className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-12 text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Sparkles className="w-16 h-16 mx-auto mb-6 text-pink-400" />
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Let's Create Something <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Amazing</span>
          </h2>
          <p className="text-gray-300 text-xl mb-10 max-w-2xl mx-auto">
            With 4+ years of combined modeling and web design experience, I'm here to bring your vision to life
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <motion.a
              href="https://www.instagram.com/your.latin.fantasy"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-4 px-10 rounded-full text-lg shadow-2xl hover:shadow-3xl inline-flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Instagram className="mr-3" size={24} />
              DM on Instagram
            </motion.a>
            <motion.a
              href="/portfolio"
              className="border-2 border-white/50 hover:bg-white/10 text-white font-bold py-4 px-10 rounded-full text-lg backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View 2021-2026 Portfolio
            </motion.a>
          </div>
          <p className="text-gray-400 text-sm mt-8">
            🕐 Serving Kenya since 2021 • 📱 Mobile-first designs • 🇰🇪 Local expertise • 💯 100% satisfaction
          </p>
        </motion.div>
      </div>
    </div>
  )
}
