import React from 'react';
import { Users, Target, Truck, Award } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { number: "10+", label: "Years Experience" },
    { number: "25+", label: "Countries Served" },
    { number: "750K+", label: "Tons Exported" },
    { number: "50+", label: "Global Partners" }
  ];

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To bridge global agricultural markets by providing premium quality products from CIS countries with unmatched service and reliability."
    },
    {
      icon: Users,
      title: "Our Team",
      description: "Experienced professionals with deep knowledge of agricultural markets, quality standards, and international trade regulations."
    },
    {
      icon: Truck,
      title: "Our Logistics",
      description: "Efficient supply chain management ensuring timely delivery and optimal storage conditions for all agricultural products."
    },
    {
      icon: Award,
      title: "Our Standards",
      description: "Commitment to highest quality standards with international certifications and rigorous testing procedures."
    }
  ];

  return (
    <div className="bg-cream">
      {/* Hero Section */}
      <section className="bg-forest text-cream py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About AgroProm</h1>
          <p className="text-xl text-cream/90 leading-relaxed">
            Established as a premier agricultural export company, we specialize in connecting 
            the rich agricultural heritage of CIS countries with global markets seeking quality and reliability.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gold mb-2">
                  {stat.number}
                </div>
                <div className="text-forest/70 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">
              Our Company Values
            </h2>
            <p className="text-lg text-forest/70">
              Built on trust, quality, and sustainable agricultural practices
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="flex space-x-4 p-6 bg-cream rounded-lg">
                <value.icon className="w-12 h-12 text-gold flex-shrink-0 mt-2" />
                <div>
                  <h3 className="text-xl font-semibold text-forest mb-2">{value.title}</h3>
                  <p className="text-forest/70 leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">
              Our Story
            </h2>
          </div>
          
          <div className="prose prose-lg max-w-none text-forest/80">
            <p className="text-lg leading-relaxed mb-6">
              Founded with a vision to showcase the agricultural excellence of CIS countries to the world, 
              AgroProm has grown from a regional player to a globally recognized exporter of premium 
              agricultural commodities.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              Our deep understanding of local farming practices, combined with international market 
              expertise, allows us to deliver products that consistently exceed quality expectations. 
              We work directly with farmers and agricultural cooperatives across the CIS region, 
              ensuring fair prices and sustainable practices.
            </p>
            <p className="text-lg leading-relaxed">
              Today, AgroProm serves customers in over 25 countries, maintaining long-term partnerships 
              built on trust, quality, and reliability. We continue to innovate in agricultural export 
              logistics while preserving the traditional values that made us successful.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;