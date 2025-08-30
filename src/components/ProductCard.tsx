import React from 'react';

interface ProductCardProps {
  name: string;
  description: string;
  image: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, description, image }) => {
  return (
    <div className="bg-cream border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
      <img 
        src={image} 
        alt={name}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <h3 className="text-xl font-semibold text-forest mb-2">{name}</h3>
        <p className="text-forest/70">{description}</p>
      </div>
    </div>
  );
};

export default ProductCard;