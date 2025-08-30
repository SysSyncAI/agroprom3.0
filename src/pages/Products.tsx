import React, { useState } from 'react';
import { Search } from 'lucide-react';
import ProductCategory from '../components/ProductCategory';

const Products: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'grains', name: 'Grains' },
    { id: 'seeds', name: 'Seeds' },
    { id: 'oil', name: 'Oil' },
    { id: 'animalfeed', name: 'Animal Feed' }
  ];

  const products = [
    {
      category: 'grains',
      name: 'Premium Wheat',
      varieties: ['Hard Red Winter', 'Soft Red Winter', 'Hard Red Spring'],
      description: 'High-protein wheat varieties meeting international milling standards',
      image: 'https://images.pexels.com/photos/2589457/pexels-photo-2589457.jpeg?auto=compress&cs=tinysrgb&w=500',
      specifications: ['Protein: 12-14%', 'Moisture: <13%', 'Foreign Matter: <2%']
    },
    {
      category: 'grains',
      name: 'Yellow Corn',
      varieties: ['Feed Grade', 'Food Grade', 'Industrial Grade'],
      description: 'Premium quality corn for feed, food processing, and industrial applications',
      image: 'https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg?auto=compress&cs=tinysrgb&w=500',
      specifications: ['Moisture: <14%', 'Foreign Matter: <2%', 'Broken Kernels: <5%']
    },
    {
      category: 'grains',
      name: 'Barley',
      varieties: ['Malting Barley', 'Feed Barley'],
      description: 'High-quality barley for brewing, malting, and animal feed',
      image: 'https://images.pexels.com/photos/5966630/pexels-photo-5966630.jpeg?auto=compress&cs=tinysrgb&w=500',
      specifications: ['Protein: 9-12%', 'Moisture: <14%', 'Test Weight: 48+ lb/bu']
    },
    {
      category: 'oil',
      name: 'Sunflower Seeds',
      varieties: ['Confectionery', 'Oil Type', 'Striped'],
      description: 'Premium sunflower seeds for oil production and direct consumption',
      image: 'https://images.pexels.com/photos/1435978/pexels-photo-1435978.jpeg?auto=compress&cs=tinysrgb&w=500',
      specifications: ['Oil Content: 38-45%', 'Moisture: <9%', 'Purity: 98%+']
    },
    {
      category: 'animalfeed',
      name: 'Chickpeas',
      varieties: ['Kabuli', 'Desi'],
      description: 'Premium quality chickpeas for food processing and direct consumption',
      image: 'https://images.pexels.com/photos/4750273/pexels-photo-4750273.jpeg?auto=compress&cs=tinysrgb&w=500',
      specifications: ['Size: 7-9mm', 'Moisture: <12%', 'Defects: <3%']
    },
    {
      category: 'animalfeed',
      name: 'Lentils',
      varieties: ['Red Lentils', 'Green Lentils', 'Black Lentils'],
      description: 'Nutritious lentils perfect for global food markets',
      image: 'https://images.pexels.com/photos/3661263/pexels-photo-3661263.jpeg?auto=compress&cs=tinysrgb&w=500',
      specifications: ['Protein: 24-26%', 'Moisture: <13%', 'Split: <5%']
    }
  ];

  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
    const searchMatch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return categoryMatch && searchMatch;
  });

  return (
    <div className="bg-cream min-h-screen">
      {/* Header */}
      <section className="bg-forest text-cream py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Products</h1>
          <p className="text-xl text-cream/90">
            Premium agricultural commodities from the fertile regions of CIS countries
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-gold text-white'
                      : 'bg-cream text-forest hover:bg-gold hover:text-white'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-forest/50" size={20} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <ProductCategory key={index} {...product} />
            ))}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-forest/70">No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-16 bg-forest text-cream">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Quality Assurance</h2>
          <p className="text-lg text-cream/90 mb-8">
            Every product undergoes rigorous testing and quality control procedures to meet 
            international standards and exceed customer expectations.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="bg-forest-light p-4 rounded-lg">
              <h4 className="font-semibold text-gold mb-2">Laboratory Testing</h4>
              <p className="text-cream/80">Comprehensive analysis for moisture, protein, and purity</p>
            </div>
            <div className="bg-forest-light p-4 rounded-lg">
              <h4 className="font-semibold text-gold mb-2">International Certification</h4>
              <p className="text-cream/80">ISO standards and country-specific requirements</p>
            </div>
            <div className="bg-forest-light p-4 rounded-lg">
              <h4 className="font-semibold text-gold mb-2">Traceability</h4>
              <p className="text-cream/80">Full supply chain tracking from farm to delivery</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;