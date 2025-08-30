import React from 'react';
import { Truck, FileText, Shield, Clock, Globe, Users } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Truck,
      title: "Logistics & Shipping",
      description: "Comprehensive logistics solutions including transportation, warehousing, and customs clearance for seamless international delivery.",
      features: ["Door-to-door delivery", "Temperature-controlled storage", "Customs documentation", "Real-time tracking"]
    },
    {
      icon: FileText,
      title: "Documentation & Compliance",
      description: "Complete export documentation and compliance services ensuring smooth international transactions and regulatory adherence.",
      features: ["Export licenses", "Phytosanitary certificates", "Quality certificates", "Insurance documentation"]
    },
    {
      icon: Shield,
      title: "Quality Control",
      description: "Rigorous quality assurance protocols and testing procedures to guarantee product integrity and international standards compliance.",
      features: ["Laboratory testing", "Pre-shipment inspection", "Quality certificates", "Moisture analysis"]
    },
    {
      icon: Clock,
      title: "Supply Chain Management",
      description: "Efficient supply chain coordination from procurement to delivery, ensuring optimal timing and cost-effective solutions.",
      features: ["Procurement planning", "Inventory management", "Delivery scheduling", "Cost optimization"]
    },
    {
      icon: Globe,
      title: "Market Analysis",
      description: "In-depth market research and analysis to help clients make informed decisions about agricultural commodity investments.",
      features: ["Price forecasting", "Market trends", "Risk assessment", "Investment advice"]
    },
    {
      icon: Users,
      title: "Consultation Services",
      description: "Expert agricultural and trade consultation services for businesses looking to enter or expand in CIS agricultural markets.",
      features: ["Market entry strategy", "Supplier identification", "Contract negotiation", "Regulatory guidance"]
    }
  ];

  return (
    <div className="bg-cream min-h-screen">
      {/* Header */}
      <section className="bg-forest text-cream py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-cream/90">
            Comprehensive agricultural export services designed to support your global business needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6"
              >
                <service.icon className="w-12 h-12 text-gold mb-4" />
                <h3 className="text-xl font-bold text-forest mb-3">{service.title}</h3>
                <p className="text-forest/70 mb-4 leading-relaxed">{service.description}</p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-forest/60">
                      <div className="w-1.5 h-1.5 bg-gold rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">
              Our Export Process
            </h2>
            <p className="text-lg text-forest/70">
              Streamlined procedures ensuring efficient and reliable delivery
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Inquiry & Quotation", description: "Initial consultation and competitive pricing" },
              { step: "02", title: "Contract & Payment", description: "Secure agreements and flexible payment terms" },
              { step: "03", title: "Quality & Documentation", description: "Rigorous testing and complete export documentation" },
              { step: "04", title: "Shipping & Delivery", description: "Efficient logistics and timely global delivery" }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gold text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {process.step}
                </div>
                <h4 className="text-lg font-semibold text-forest mb-2">{process.title}</h4>
                <p className="text-forest/70 text-sm">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-forest text-cream">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">Need Custom Solutions?</h2>
          <p className="text-lg text-cream/90 mb-8">
            Contact our team for specialized services tailored to your specific agricultural import requirements
          </p>
          <a 
            href="/contact"
            className="inline-block bg-gold text-white px-8 py-3 rounded-lg font-semibold hover:bg-gold-dark transition-colors duration-200"
          >
            Contact Our Experts
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;