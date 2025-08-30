import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    product: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Headquarters",
     details: ["Dubai Internet City", "Dubai, United Arab Emirates"]
    },
    {
      icon: Phone,
      title: "Phone",
     details: ["+971507878952", "+971543880028"]
    },
    {
      icon: Mail,
      title: "Email",
     details: ["info@agropromholding.com"]
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Friday: 9:00 - 20:00", "Saturday: 9:00 - 15:00", "Sunday: Closed"]
    }
  ];

  return (
    <div className="bg-cream min-h-screen">
      {/* Header */}
      <section className="bg-forest text-cream py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-cream/90">
            Ready to discuss your agricultural import needs? Our team is here to help.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-forest mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-forest mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-forest mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-forest mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="product" className="block text-sm font-medium text-forest mb-2">
                    Product Interest
                  </label>
                  <select
                    id="product"
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-colors"
                  >
                    <option value="">Select a product category</option>
                    <option value="wheat">Wheat</option>
                    <option value="corn">Corn</option>
                    <option value="seeds">Seeds</option>
                    <option value="barley">Barley</option>
                    <option value="legumes">Legumes</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-forest mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-colors resize-vertical"
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold text-white py-3 px-6 rounded-lg font-semibold hover:bg-gold-dark transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  <Send size={20} />
                  <span>Send Message</span>
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-forest mb-6">Get in Touch</h2>
                <p className="text-forest/70 mb-6 leading-relaxed">
                  Our experienced team is ready to assist with your agricultural import needs. 
                  Contact us today to discuss how we can support your business growth.
                </p>
                
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex space-x-4">
                      <info.icon className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold text-forest mb-1">{info.title}</h4>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-forest/70 text-sm">{detail}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-xl font-bold text-forest mb-4">Our Locations</h3>
                <div className="bg-cream rounded-lg h-48 flex items-center justify-center">
                  <div className="text-center text-forest/50">
                    <MapPin size={48} className="mx-auto mb-2" />
                    <p>Interactive map showing our export facilities across CIS countries</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-forest text-cream">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Your Order?</h2>
          <p className="text-lg text-cream/90 mb-8">
            Join hundreds of satisfied customers who trust AgroProm for their agricultural commodity needs
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="bg-forest-light p-4 rounded-lg">
              <h4 className="font-semibold text-gold mb-2">Quick Response</h4>
              <p className="text-cream/80">We respond to all inquiries within 24 hours</p>
            </div>
            <div className="bg-forest-light p-4 rounded-lg">
              <h4 className="font-semibold text-gold mb-2">Competitive Pricing</h4>
              <p className="text-cream/80">Best rates for premium quality products</p>
            </div>
            <div className="bg-forest-light p-4 rounded-lg">
              <h4 className="font-semibold text-gold mb-2">Reliable Delivery</h4>
              <p className="text-cream/80">On-time delivery guaranteed worldwide</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;