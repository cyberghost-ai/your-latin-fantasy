'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Globe, Zap, Star, CheckCircle } from 'lucide-react'
import { useEffect, useRef } from 'react'

// Particle Background Component
function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particles = useRef<any[]>([])
  const mouse = useRef({ x: 0, y: 0, radius: 100 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles()
    }

    // Initialize particles
    const initParticles = () => {
      particles.current = []
      const particleCount = Math.min(80, Math.floor((window.innerWidth * window.innerHeight) / 15000))
      
      const colors = [
        'rgba(236, 72, 153, 0.6)', // Pink
        'rgba(168, 85, 247, 0.6)', // Purple
        'rgba(249, 168, 212, 0.4)', // Light pink
        'rgba(192, 132, 252, 0.4)', // Light purple
        'rgba(255, 255, 255, 0.3)', // White
      ]

      for (let i = 0; i < particleCount; i++) {
        const size = Math.random() * 3 + 1
        particles.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size,
          speedX: (Math.random() - 0.5) * 0.8,
          speedY: (Math.random() - 0.5) * 0.8,
          color: colors[Math.floor(Math.random() * colors.length)],
          originalX: Math.random() * canvas.width,
          originalY: Math.random() * canvas.height,
          wave: Math.random() * Math.PI * 2
        })
      }
    }

    // Mouse movement
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.x
      mouse.current.y = e.y
    }

    // Animation
    let animationId: number
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Update and draw particles
      particles.current.forEach((particle, i) => {
        // Wave motion
        particle.wave += 0.02
        particle.x = particle.originalX + Math.sin(particle.wave) * 20
        particle.y = particle.originalY + Math.cos(particle.wave) * 20
        
        // Mouse interaction
        const dx = mouse.current.x - particle.x
        const dy = mouse.current.y - particle.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < mouse.current.radius) {
          const angle = Math.atan2(dy, dx)
          const force = (mouse.current.radius - distance) / mouse.current.radius
          particle.x -= Math.cos(angle) * force * 8
          particle.y -= Math.sin(angle) * force * 8
        }
        
        // Draw particle with glow
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        
        // Glow effect
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 3
        )
        gradient.addColorStop(0, particle.color)
        gradient.addColorStop(1, particle.color.replace(/[\d\.]+\)$/, '0)'))
        
        ctx.fillStyle = gradient
        ctx.fill()
        
        // Draw connections between particles
        particles.current.slice(i + 1).forEach(otherParticle => {
          const dx = particle.x - otherParticle.x
          const dy = particle.y - otherParticle.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          
          if (distance < 120) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(236, 72, 153, ${0.3 * (1 - distance/120)})`
            ctx.lineWidth = 0.8
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(otherParticle.x, otherParticle.y)
            ctx.stroke()
          }
        })
      })
      
      animationId = requestAnimationFrame(animate)
    }

    // Event listeners
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouseMove)
    
    // Initialize
    resize()
    animate()

    // Cleanup
    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  )
}

// Main Homepage Component
export default function Home() {
  const services = [
    {
      icon: Sparkles,
      title: 'One-Page Websites',
      description: 'Perfect for portfolios, small businesses, or landing pages.',
      price: 'From KSh 8,999',
      color: 'from-pink-500 to-rose-500',
      features: ['Mobile responsive', 'Contact form', 'Basic SEO', '1 month support']
    },
    {
      icon: Globe,
      title: 'Business Websites',
      description: '5-10 page professional sites for growing businesses.',
      price: 'From KSh 19,999',
      color: 'from-purple-500 to-indigo-500',
      features: ['5+ pages', 'Advanced SEO', 'Blog setup', '3 months support']
    },
    {
      icon: Zap,
      title: 'SEO Optimization',
      description: 'Get found on Google by customers in Kenya.',
      price: 'From KSh 15,000',
      color: 'from-blue-500 to-cyan-500',
      features: ['Keyword research', 'On-page SEO', 'Local SEO', 'Analytics']
    }
  ]

  const testimonials = [
    { name: 'Sarah K.', role: 'Boutique Owner, Nairobi', text: 'My website increased sales by 300%!' },
    { name: 'James M.', role: 'Restaurant Owner, Mombasa', text: 'Best investment for my business.' },
    { name: 'Linda W.', role: 'Fashion Blogger, Kisumu', text: 'Professional and affordable service.' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section with Particle Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-900/30 via-pink-900/20 to-gray-900">
        {/* Particle Background */}
        <ParticleBackground />
        
        {/* Animated gradient overlays */}
        <motion.div 
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(168, 85, 247, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(236, 72, 153, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(168, 85, 247, 0.15) 0%, transparent 50%), radial-gradient(circle at 20% 20%, rgba(236, 72, 153, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 80%, rgba(168, 85, 247, 0.15) 0%, transparent 50%), radial-gradient(circle at 50% 20%, rgba(236, 72, 153, 0.15) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Floating elements */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full blur-3xl"
          animate={{ 
            y: [0, 40, 0],
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
          animate={{ 
            y: [0, -40, 0],
            scale: [1, 1.3, 1],
            rotate: [0, -180, -360]
          }}
          transition={{ 
            duration: 25,
            repeat: Infinity,
            ease: "linear",
            delay: 5
          }}
        />
        
        {/* Content */}
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Text */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <motion.span 
                  className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-sm mb-8 text-white"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Sparkles size={14} />
                  Premium Web Design & Modeling
                </motion.span>
                
                <motion.h1 
                  className="text-5xl md:text-8xl font-bold mb-6 leading-tight text-white"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  <span className="block">Your Latin</span>
                  <motion.span 
                    className="block text-4xl md:text-6xl bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent"
                    animate={{ 
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                    }}
                    transition={{ 
                      duration: 5, 
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    style={{
                      backgroundSize: '200% 200%'
                    }}
                  >
                    Fantasy
                  </motion.span>
                </motion.h1>
                
                <motion.p 
                  className="text-xl md:text-2xl mb-8 text-white/90 max-w-xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  Where stunning modeling visuals meet cutting-edge web design for Kenyan businesses
                </motion.p>
                
                <motion.div 
                  className="flex flex-wrap gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                >
                  <motion.a 
                    href="/portfolio" 
                    className="group bg-white text-purple-700 hover:bg-gray-100 font-bold py-4 px-8 rounded-full text-lg inline-flex items-center justify-center shadow-2xl hover:shadow-3xl backdrop-blur-sm"
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Portfolio 
                    <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                  </motion.a>
                  
                  <motion.a 
                    href="/services" 
                    className="group border-2 border-white/50 hover:border-white text-white hover:bg-white/10 font-bold py-4 px-8 rounded-full text-lg backdrop-blur-sm"
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="flex items-center">
                      Our Services
                      <Sparkles className="ml-2 group-hover:rotate-12 transition-transform" size={20} />
                    </span>
                  </motion.a>
                </motion.div>
              </motion.div>
              
              {/* Right Column - Model Image */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div className="relative">
                  {/* Main image container */}
                  <motion.div 
                    className="relative overflow-hidden rounded-3xl shadow-2xl"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Hero Image */}
                    <div 
                      className="aspect-square bg-cover bg-center"
                      style={{ 
                        backgroundImage: `url(/images/home/hero.jpg)`,
                        backgroundPosition: 'center 30%'
                      }}
                    />
                    
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </motion.div>
                  
                  {/* Floating badges */}
                  <motion.div 
                    className="absolute -top-4 -right-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-2xl shadow-2xl"
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <Star size={16} className="fill-current" />
                      <span className="font-bold">Featured Model</span>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="absolute -bottom-4 -left-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-2xl shadow-2xl"
                    animate={{ 
                      y: [0, 10, 0],
                      rotate: [0, -5, 5, 0]
                    }}
                    transition={{ 
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <Zap size={16} className="fill-current" />
                      <span className="font-bold">Web Designer</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white relative z-10">
        <div className="container mx-auto px-4">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.2 }}
          >
            {[
              { value: '50+', label: 'Projects Completed' },
              { value: '100%', label: 'Client Satisfaction' },
              { value: '24h', label: 'Avg. Response Time' },
              { value: 'KSh 8,999', label: 'Starting Price' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50 relative z-10">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Premium <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Web Services</span>
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              Tailored solutions for Kenyan businesses at affordable prices
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.2 }}
          >
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl overflow-hidden"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ y: -10 }}
                >
                  {/* Gradient Header */}
                  <div className={`h-2 bg-gradient-to-r ${service.color}`} />
                  
                  <div className="p-8">
                    {/* Icon */}
                    <motion.div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 bg-gradient-to-r ${service.color}`}
                      animate={{ 
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        duration: 4,
                        repeat: Infinity,
                        repeatDelay: 2,
                        delay: index * 0.5
                      }}
                    >
                      <Icon className="text-white" size={28} />
                    </motion.div>
                    
                    {/* Title & Description */}
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    
                    {/* Features */}
                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <CheckCircle className="text-green-500 mr-3" size={18} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    {/* Price & CTA */}
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-gray-900">{service.price}</div>
                      <motion.a
                        href="/contact"
                        className={`px-6 py-2 rounded-full text-white font-medium bg-gradient-to-r ${service.color} hover:shadow-lg`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Get Started
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50 relative z-10">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What <span className="text-pink-600">Clients Say</span>
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients across Kenya
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={20} />
                  ))}
                </div>
                <p className="text-gray-700 text-lg mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600 text-sm">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white relative z-10">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8">
              Ready to Launch Your <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Dream Website?</span>
            </h2>
            <p className="text-gray-300 text-xl mb-10 max-w-2xl mx-auto">
              Get a free consultation and custom quote for your Kenyan business
            </p>
            <motion.a
              href="/contact"
              className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-5 px-12 rounded-full text-xl shadow-2xl hover:shadow-3xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Free Quote Now
            </motion.a>
            <p className="text-gray-400 text-sm mt-8">
              ⚡ Quick turnaround • 📱 Mobile-optimized • 🇰🇪 Kenya-focused • 💯 Satisfaction guaranteed
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
