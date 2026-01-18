import { Instagram, Mail, MapPin, MessageSquare } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <h2 className="text-2xl font-bold mb-4">
              Your Latin <span className="text-pink-400">Fantasy</span>
            </h2>
            <p className="text-gray-400 mb-4">
              Professional model & web designer offering affordable web solutions for Kenyan businesses.
            </p>
            <a 
              href="https://www.instagram.com/your.latin.fantasy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-2 px-6 rounded-full text-sm transition mt-4"
            >
              <Instagram size={18} className="mr-2" />
              DM on Instagram
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-white transition">Home</a></li>
              <li><a href="/portfolio" className="text-gray-400 hover:text-white transition">Portfolio</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-white transition">About</a></li>
              <li><a href="/services" className="text-gray-400 hover:text-white transition">Services</a></li>
              <li><a href="/pricing" className="text-gray-400 hover:text-white transition">Pricing</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact & Booking</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Instagram className="text-pink-400" size={20} />
                <div>
                  <a 
                    href="https://www.instagram.com/your.latin.fantasy"
                    className="text-gray-300 hover:text-white font-medium"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @your.latin.fantasy
                  </a>
                  <p className="text-gray-400 text-sm mt-1">DM for all inquiries</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <MessageSquare className="text-pink-400" size={20} />
                <div>
                  <span className="text-gray-300 font-medium">Instagram DM Only</span>
                  <p className="text-gray-400 text-sm mt-1">No phone/email - DM preferred</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <MapPin className="text-pink-400" size={20} />
                <div>
                  <span className="text-gray-300">Nairobi, Kenya</span>
                  <p className="text-gray-400 text-sm mt-1">Based in Kenya</p>
                </div>
              </div>
              
              <div className="pt-2">
                <a 
                  href="https://www.instagram.com/your.latin.fantasy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-2 px-6 rounded-full text-sm transition"
                >
                  <Instagram size={18} className="mr-2" />
                  Message on Instagram
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
          <p>&copy; {currentYear} Your Latin Fantasy. All rights reserved.</p>
          <p className="text-sm mt-2">Web Design & SEO Services for Kenya • Instagram DM only for contact</p>
          <p className="text-xs mt-2 text-gray-600">Instagram: @your.latin.fantasy</p>
        </div>
      </div>
    </footer>
  )
}
