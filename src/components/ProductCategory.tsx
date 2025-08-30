import React from 'react';
import { CheckCircle } from 'lucide-react';

interface ProductCategoryProps {
  name: string;
  varieties: string[];
  description: string;
  image: string;
  specifications: string[];
}

const ProductCategory: React.FC<ProductCategoryProps> = ({ 
  name, 
  varieties, 
  description, 
  image, 
  specifications 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <img 
        src={image} 
        alt={name}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <h3 className="text-xl font-bold text-forest mb-2">{name}</h3>
        <p className="text-forest/70 mb-4">{description}</p>
        
        <div className="mb-4">
          <h4 className="font-semibold text-forest mb-2">Varieties:</h4>
          <div className="flex flex-wrap gap-2">
            {varieties.map((variety, index) => (
              <span 
                key={index}
                className="bg-cream text-forest px-3 py-1 rounded-full text-sm"
              >
                {variety}
              </span>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold text-forest mb-2">Specifications:</h4>
          <ul className="space-y-1">
            {specifications.map((spec, index) => (
              <li key={index} className="flex items-center text-sm text-forest/70">
                <CheckCircle size={14} className="text-gold mr-2 flex-shrink-0" />
                {spec}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProductCategory;