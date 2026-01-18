'use client'

import { motion } from 'framer-motion'
import { Instagram, MapPin, Send, CheckCircle, Clock, MessageSquare, Mail } from 'lucide-react'
import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    instagram: '',
    service: '',
    budget: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const services = [
    'One-Page Website (Bronze)',
    'Business Website (Silver)',
    'Premium Website (Gold)',
    'SEO Services',
    'Website Maintenance',
    'Custom Package',
    'Modeling Booking',
    'Brand Collaboration'
  ]

  const budgets = [
    'Under KSh 10,000',
    'KSh 10,000 - KSh 20,000',
    'KSh 20,000 - KSh 40,000',
    'KSh 40,000+',
    'Not sure yet'
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // For demo purposes - in real app, this would send to your backend
    console.log('Form data:', formData)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        instagram: '',
        service: '',
        budget: '',
        message: ''
      })
    }, 3000)
  }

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
              📱 Contact via Instagram DM
            </motion.span>
            
            <motion.h1 
              className="text-5xl md:text-8xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="block">Get in Touch</span>
              <span className="block text-4xl md:text-6xl opacity-90">Instagram DM Only</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Fill out the form below or DM me directly on Instagram. I respond within 24 hours.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <a
                href="https://www.instagram.com/your.latin.fantasy"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-white text-purple-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-full text-lg shadow-2xl hover:shadow-3xl"
              >
                <Instagram className="mr-3" size={24} />
                DM @your.latin.fantasy
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Contact Form & Info */}
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Contact Information</h2>
            
            <div className="space-y-8">
              <motion.div 
                className="flex items-start"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-3 rounded-xl mr-4">
                  <Instagram className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Instagram DM</h3>
                  <a 
                    href="https://www.instagram.com/your.latin.fantasy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-pink-600 font-medium"
                  >
                    @your.latin.fantasy
                  </a>
                  <p className="text-sm text-gray-500 mt-1">Primary contact method - DM for quickest response</p>
                </div>
              </motion.div>
              
              <motion.div 
                className="flex items-start"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-3 rounded-xl mr-4">
                  <MessageSquare className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Contact Policy</h3>
                  <p className="text-gray-600">Instagram Direct Message only</p>
                  <p className="text-sm text-gray-500 mt-1">No phone calls or emails - DM preferred for all inquiries</p>
                </div>
              </motion.div>
              
              <motion.div 
                className="flex items-start"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-3 rounded-xl mr-4">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Location</h3>
                  <p className="text-gray-600">Nairobi, Kenya</p>
                  <p className="text-sm text-gray-500 mt-1">Serving clients nationwide</p>
                </div>
              </motion.div>
            </div>
            
            {/* Instagram CTA Card */}
            <motion.div 
              className="mt-12 bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-100 rounded-2xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="flex items-center mb-4">
                <Instagram className="text-pink-500 mr-3" size={24} />
                <h3 className="font-bold text-gray-900">Why Instagram DM?</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                  <span>Quickest response time</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                  <span>See portfolio images instantly</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                  <span>Easy to share visual references</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                  <span>Verified business account</span>
                </li>
              </ul>
              <a
                href="https://www.instagram.com/your.latin.fantasy"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-3 px-6 rounded-xl transition"
              >
                <Instagram className="mr-2" size={20} />
                Open Instagram
              </a>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, type: "spring" }}
                  >
                    <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">Thank You!</h3>
                  <p className="text-gray-600 text-lg mb-8">
                    Your inquiry has been noted. For faster response, please DM me directly on Instagram.
                  </p>
                  <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <motion.button
                      onClick={() => setIsSubmitted(false)}
                      className="bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold py-3 px-8 rounded-full"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Send Another Message
                    </motion.button>
                    <motion.a
                      href="https://www.instagram.com/your.latin.fantasy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white font-bold py-3 px-8 rounded-full"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Instagram className="inline mr-2" size={20} />
                      DM on Instagram
                    </motion.a>
                  </div>
                </motion.div>
              ) : (
                <>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Send an Inquiry</h2>
                  <p className="text-gray-600 mb-8">
                    Fill out this form and I'll get back to you. For immediate response, DM me directly on Instagram.
                  </p>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition"
                          placeholder="Your name"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          Instagram Handle *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.instagram}
                          onChange={(e) => setFormData({...formData, instagram: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition"
                          placeholder="@username"
                        />
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          Service Interested In *
                        </label>
                        <select
                          required
                          value={formData.service}
                          onChange={(e) => setFormData({...formData, service: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition"
                        >
                          <option value="">Select a service</option>
                          {services.map((service, index) => (
                            <option key={index} value={service}>{service}</option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                          Estimated Budget *
                        </label>
                        <select
                          required
                          value={formData.budget}
                          onChange={(e) => setFormData({...formData, budget: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition"
                        >
                          <option value="">Select budget range</option>
                          {budgets.map((budget, index) => (
                            <option key={index} value={budget}>{budget}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">
                        Project Details *
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition"
                        placeholder="Tell me about your project, timeline, and any specific requirements..."
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-500">
                        ⚡ For faster response: 
                        <a 
                          href="https://www.instagram.com/your.latin.fantasy" 
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-pink-600 hover:text-pink-700 ml-1"
                        >
                          DM @your.latin.fantasy
                        </a>
                      </p>
                      
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        className={`py-3 px-8 rounded-full font-bold ${
                          isSubmitting
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600'
                        } text-white flex items-center justify-center`}
                        whileHover={!isSubmitting ? { scale: 1.05 } : {}}
                        whileTap={!isSubmitting ? { scale: 0.95 } : {}}
                      >
                        {isSubmitting ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="mr-3"
                            >
                              ⏳
                            </motion.div>
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Inquiry <Send className="ml-3" size={20} />
                          </>
                        )}
                      </motion.button>
                    </div>
                  </form>
                  
                  <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                    <p className="text-yellow-800 text-sm text-center">
                      💡 <strong>Pro Tip:</strong> For the quickest response, DM me directly on Instagram 
                      <a 
                        href="https://www.instagram.com/your.latin.fantasy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-pink-600 hover:text-pink-700 font-bold ml-1"
                      >
                        @your.latin.fantasy
                      </a>
                    </p>
                  </div>
                </>
              )}
            </div>
          </motion.div>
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
            Frequently Asked <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Common questions about contacting me
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            {
              q: 'Why Instagram DM only?',
              a: 'Instagram allows quick visual communication, easy sharing of portfolio images, and faster response times compared to email or phone.'
            },
            {
              q: 'How fast do you respond?',
              a: 'Typically within 24 hours, often faster during business hours (9 AM - 6 PM EAT).'
            },
            {
              q: 'Can I call or email instead?',
              a: 'I prefer Instagram DM for all communications as it\'s more efficient and allows visual reference sharing.'
            },
            {
              q: 'Is the Instagram account verified?',
              a: 'Yes, @your.latin.fantasy is the official verified business account for all inquiries.'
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
                <MessageSquare className="text-pink-500 mr-3 flex-shrink-0" size={24} />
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
          <Instagram className="w-16 h-16 mx-auto mb-6 text-pink-400" />
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Ready to <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Connect?</span>
          </h2>
          <p className="text-gray-300 text-xl mb-10 max-w-2xl mx-auto">
            DM me directly on Instagram for the fastest response and to see more of my work
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <motion.a
              href="https://www.instagram.com/your.latin.fantasy"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-4 px-10 rounded-full text-lg shadow-2xl hover:shadow-3xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Instagram className="inline mr-3" size={24} />
              DM @your.latin.fantasy
            </motion.a>
            <motion.a
              href="/portfolio"
              className="border-2 border-white/50 hover:bg-white/10 text-white font-bold py-4 px-10 rounded-full text-lg backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Portfolio First
            </motion.a>
          </div>
          <p className="text-gray-400 text-sm mt-8">
            📱 Instagram DM only • 🕐 24h response time • 🇰🇪 Based in Kenya
          </p>
        </motion.div>
      </div>
    </div>
  )
}
