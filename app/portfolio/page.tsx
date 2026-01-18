'use client'

import { motion } from 'framer-motion'
import { Download, Camera, Sparkles, Heart, Filter } from 'lucide-react'
import { useState } from 'react'

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  
  const categories = [
    { id: 'all', label: 'All', icon: Filter },
    { id: 'fashion', label: 'Fashion', icon: Sparkles },
    { id: 'beauty', label: 'Beauty', icon: Heart },
    { id: 'lifestyle', label: 'Lifestyle', icon: Camera },
    { id: 'commercial', label: 'Commercial', icon: Camera }
  ]

  const portfolioImages = [
    // Fashion
    { id: 1, category: 'fashion', title: 'Urban Fashion', location: 'Nairobi', image: '/images/portfolio/fashion/1.jpg' },
    { id: 2, category: 'fashion', title: 'Elegant Style', location: 'Nairobi', image: '/images/portfolio/fashion/2.jpg' },
    { id: 3, category: 'fashion', title: 'Modern Look', location: 'Studio', image: '/images/portfolio/fashion/fashion3.jpg' },
    
    // Beauty
    { id: 4, category: 'beauty', title: 'Natural Beauty', location: 'Studio', image: '/images/portfolio/beauty/4.jpg' },
    { id: 5, category: 'beauty', title: 'Makeup Art', location: 'Studio', image: '/images/portfolio/beauty/5.jpg' },
    { id: 6, category: 'beauty', title: 'Glowing Skin', location: 'Studio', image: '/images/portfolio/beauty/6.jpg' },
    
    // Lifestyle
    { id: 7, category: 'lifestyle', title: 'Coffee Moment', location: 'Nairobi Cafe', image: '/images/portfolio/lifestyle/7.jpg' },
    { id: 8, category: 'lifestyle', title: 'Urban Explorer', location: 'Nairobi', image: '/images/portfolio/lifestyle/8.jpg' },
    { id: 9, category: 'lifestyle', title: 'Casual Day', location: 'City Park', image: '/images/portfolio/lifestyle/9.jpg' },
    
    // Commercial
    { id: 10, category: 'commercial', title: 'Brand Campaign', location: 'Studio', image: '/images/portfolio/commercial/10.jpg' },
    { id: 11, category: 'commercial', title: 'Product Shoot', location: 'Studio', image: '/images/portfolio/commercial/11.jpg' },
    { id: 12, category: 'commercial', title: 'Commercial Ad', location: 'Studio', image: '/images/portfolio/commercial/12.jpg' }
  ]

  const filteredImages = selectedCategory === 'all' 
    ? portfolioImages 
    : portfolioImages.filter(img => img.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-purple-600 via-pink-500 to-rose-500 text-white py-24 overflow-hidden">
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
              📸 Professional Portfolio
            </motion.span>
            
            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Model Portfolio
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto opacity-90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Showcasing professional modeling across fashion, beauty, lifestyle, and commercial work
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="container mx-auto px-4 py-8 sticky top-20 bg-white/80 backdrop-blur-sm z-40">
        <motion.div 
          className="flex flex-wrap gap-3 justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {categories.map((cat) => {
            const Icon = cat.icon
            return (
              <motion.button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 shadow'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={18} />
                {cat.label}
              </motion.button>
            )
          })}
        </motion.div>

        <div className="text-center text-gray-600 mb-2">
          Showing {filteredImages.length} of {portfolioImages.length} images
        </div>
      </div>

      {/* Photo Grid */}
      <div className="container mx-auto px-4 pb-20">
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          layout
        >
          {filteredImages.map((photo, index) => (
            <motion.div
              key={photo.id}
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl bg-white cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              onClick={() => setSelectedImage(photo.id)}
              layout
            >
              <div className="aspect-square relative">
                {/* Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${photo.image})` }}
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Info on Hover */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold mb-2">{photo.title}</h3>
                  <p className="text-gray-200 mb-4">{photo.location}</p>
                  <div className="flex gap-3">
                    <motion.button
                      className="flex-1 bg-white/20 backdrop-blur-sm hover:bg-white/30 py-2 rounded-lg text-sm"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => {
                        e.stopPropagation()
                        alert('Liked!')
                      }}
                    >
                      <Heart size={16} className="inline mr-1" /> Like
                    </motion.button>
                    <motion.button
                      className="flex-1 bg-pink-500 hover:bg-pink-600 py-2 rounded-lg text-sm"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => {
                        e.stopPropagation()
                        window.open(photo.image, '_blank')
                      }}
                    >
                      <Download size={16} className="inline mr-1" /> View
                    </motion.button>
                  </div>
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium capitalize">
                  {photo.category}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            className="relative max-w-4xl max-h-[90vh]"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-white bg-black/50 hover:bg-black/80 p-2 rounded-full z-10"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
            
            <img
              src={portfolioImages.find(img => img.id === selectedImage)?.image}
              alt="Full size"
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            
            <div className="text-white mt-4 text-center">
              <h3 className="text-2xl font-bold">
                {portfolioImages.find(img => img.id === selectedImage)?.title}
              </h3>
              <p className="text-gray-300">
                {portfolioImages.find(img => img.id === selectedImage)?.location}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Stats Section */}
      <div className="container mx-auto px-4 py-16">
        <motion.div 
          className="grid md:grid-cols-4 gap-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.2 }}
        >
          {[
            { value: '12+', label: 'Portfolio Images' },
            { value: '4', label: 'Categories' },
            { value: 'Professional', label: 'Quality' },
            { value: 'Available', label: 'For Bookings' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-lg"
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

      {/* CTA Section */}
      <div className="container mx-auto px-4 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Interested in Working Together?
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            For modeling bookings, brand collaborations, or web design services
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <motion.a
              href="/contact"
              className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact for Bookings
            </motion.a>
            <motion.a
              href="/services"
              className="border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white font-bold py-3 px-8 rounded-full text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Web Services
            </motion.a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
