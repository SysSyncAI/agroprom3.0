import React from 'react';
import { Mail, Phone, MapPin, Wheat } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-forest text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Wheat size={28} className="text-gold" />
              <span className="text-xl font-bold">AgroProm</span>
            </div>
            <p className="text-cream/80 mb-4 leading-relaxed">
              Leading exporter of premium agricultural products from CIS countries. 
              We specialize in high-quality grains, seeds, and agricultural commodities, 
              serving global markets with excellence and reliability.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <MapPin size={16} className="text-gold" />
                <span>Dubai Internet City, Dubai, United Arab Emirates</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone size={16} className="text-gold" />
                <span>+971507878952 / +971543880028</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Mail size={16} className="text-gold" />
                <span>info@agropromholding.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/about" className="hover:text-gold transition-colors">About Us</a></li>
              <li><a href="/products" className="hover:text-gold transition-colors">Our Products</a></li>
              <li><a href="/services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="/contact" className="hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-gold font-semibold mb-4">Products</h3>
            <ul className="space-y-2 text-sm">
              <li><span className="hover:text-gold transition-colors cursor-pointer">Wheat</span></li>
              <li><span className="hover:text-gold transition-colors cursor-pointer">Corn</span></li>
              <li><span className="hover:text-gold transition-colors cursor-pointer">Seeds</span></li>
              <li><span className="hover:text-gold transition-colors cursor-pointer">Barley</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-forest-light mt-8 pt-8 text-center text-sm text-cream/60">
          <p>&copy; 2025 AgroProm. All rights reserved. Premium agricultural exports from CIS countries.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;