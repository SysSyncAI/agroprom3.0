import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-forest to-forest-dark text-cream py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
               SUPPLY OF AGRICULTURAL
               <span className="block text-gold">COMMODITIES</span>
              </h1>
              <p className="text-xl text-cream/90 leading-relaxed">
                Leading supplier of high-quality agricultural products from CIS countries. 
                We connect global markets with the finest grains, seeds, and agricultural commodities.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/products"
                className="inline-flex items-center justify-center bg-gold text-white px-6 py-3 rounded-lg font-semibold hover:bg-gold-dark transition-colors duration-200"
              >
                Explore Products
                <ArrowRight size={20} className="ml-2" />
              </Link>
              <Link 
                to="/about"
                className="inline-flex items-center justify-center border-2 border-gold text-gold px-6 py-3 rounded-lg font-semibold hover:bg-gold hover:text-white transition-all duration-200"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div className="relative">
            <img 
              src="/combine-harvester.jpg"
              alt="Agricultural fields" 
              className="rounded-lg shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-gold text-white p-4 rounded-lg shadow-lg">
              <Globe size={32} className="mb-2" />
              <p className="font-semibold">Global Export</p>
              <p className="text-sm">50+ Countries</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;