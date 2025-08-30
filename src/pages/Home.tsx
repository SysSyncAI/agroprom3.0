import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Shield, Award, TrendingUp } from 'lucide-react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  const features = [
    {
      icon: Globe,
      title: "Global Reach",
      description: "Exporting premium agricultural products to markets worldwide from CIS countries."
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Rigorous quality control and international certification standards for all products."
    },
    {
      icon: Award,
      title: "Industry Leadership",
      description: "Decades of experience in agricultural export and commodity trading."
    },
    {
      icon: TrendingUp,
      title: "Reliable Supply",
      description: "Consistent delivery schedules and competitive pricing for global partners."
    }
  ];

  const featuredProducts = [
    {
      name: "Premium Wheat",
      description: "High-quality wheat varieties from fertile CIS farmlands",
      image: "https://images.pexels.com/photos/2589457/pexels-photo-2589457.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Corn Varieties", 
      description: "Yellow and white corn meeting international standards",
      image: "https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Agricultural Seeds",
      description: "Certified seeds for various crops and growing conditions",
      image: "https://images.pexels.com/photos/1435978/pexels-photo-1435978.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  return (
    <div className="bg-cream">
      <Hero />
      
      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">
              Why Choose AgroProm
            </h2>
            <p className="text-lg text-forest/70 max-w-3xl mx-auto">
              Your trusted partner for premium agricultural exports from CIS countries
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <feature.icon className="w-10 h-10 text-gold mb-4" />
                <h3 className="text-xl font-semibold text-forest mb-2">{feature.title}</h3>
                <p className="text-forest/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-forest/70">
              Premium agricultural commodities from the fertile lands of CIS countries
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {featuredProducts.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
          
          <div className="text-center">
            <Link 
              to="/products"
              className="inline-flex items-center bg-gold text-white px-6 py-3 rounded-lg font-semibold hover:bg-gold-dark transition-colors duration-200"
            >
              View All Products
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>
     {/* Company Statistics */}
     <section className="py-16 bg-forest text-cream">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-12">
           <h2 className="text-3xl md:text-4xl font-bold mb-4">
             Trusted by Global Markets
           </h2>
           <p className="text-lg text-cream/80">
             Over two decades of excellence in agricultural export
           </p>
         </div>
         
         <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
           <div className="text-center">
             <div className="text-4xl md:text-5xl font-bold text-gold mb-2">25+</div>
             <p className="text-cream/80">Years of Experience</p>
           </div>
           <div className="text-center">
             <div className="text-4xl md:text-5xl font-bold text-gold mb-2">50+</div>
             <p className="text-cream/80">Countries Served</p>
           </div>
           <div className="text-center">
             <div className="text-4xl md:text-5xl font-bold text-gold mb-2">1M+</div>
             <p className="text-cream/80">Tons Exported Annually</p>
           </div>
           <div className="text-center">
             <div className="text-4xl md:text-5xl font-bold text-gold mb-2">100+</div>
             <p className="text-cream/80">Trusted Partners</p>
           </div>
         </div>
       </div>
     </section>

     {/* Geographic Coverage */}
     <section className="py-16">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-12">
           <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">
             Our Regional Expertise
           </h2>
           <p className="text-lg text-forest/70">
             Leveraging agricultural excellence across CIS countries
           </p>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="bg-white p-6 rounded-lg shadow-md">
             <h3 className="text-xl font-semibold text-forest mb-3">Eastern Europe</h3>
             <p className="text-forest/70 mb-4">Ukraine, Belarus, Moldova - Rich black soil regions producing premium grains</p>
             <ul className="text-sm text-forest/60 space-y-1">
               <li>• High-protein wheat varieties</li>
               <li>• Premium sunflower products</li>
               <li>• Quality barley and corn</li>
             </ul>
           </div>
           <div className="bg-white p-6 rounded-lg shadow-md">
             <h3 className="text-xl font-semibold text-forest mb-3">Central Asia</h3>
             <p className="text-forest/70 mb-4">Kazakhstan, Uzbekistan - Vast agricultural lands with diverse crops</p>
             <ul className="text-sm text-forest/60 space-y-1">
               <li>• Durum wheat specialties</li>
               <li>• Cotton and oilseeds</li>
               <li>• Legumes and pulses</li>
             </ul>
           </div>
           <div className="bg-white p-6 rounded-lg shadow-md">
             <h3 className="text-xl font-semibold text-forest mb-3">Russian Federation</h3>
             <p className="text-forest/70 mb-4">Leading grain producer with advanced agricultural technology</p>
             <ul className="text-sm text-forest/60 space-y-1">
               <li>• Spring and winter wheat</li>
               <li>• Feed and food-grade corn</li>
               <li>• Specialty crop varieties</li>
             </ul>
           </div>
         </div>
       </div>
     </section>

     {/* Certifications & Quality */}
     <section className="py-16 bg-white">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-12">
           <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">
             Quality Certifications
           </h2>
           <p className="text-lg text-forest/70">
             International standards ensuring product excellence
           </p>
         </div>
         
         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
           <div className="text-center p-4 bg-cream rounded-lg">
             <Shield className="w-12 h-12 text-gold mx-auto mb-3" />
             <h4 className="font-semibold text-forest">ISO 22000</h4>
             <p className="text-sm text-forest/60">Food Safety Management</p>
           </div>
           <div className="text-center p-4 bg-cream rounded-lg">
             <Award className="w-12 h-12 text-gold mx-auto mb-3" />
             <h4 className="font-semibold text-forest">HACCP</h4>
             <p className="text-sm text-forest/60">Hazard Analysis Control</p>
           </div>
           <div className="text-center p-4 bg-cream rounded-lg">
             <Globe className="w-12 h-12 text-gold mx-auto mb-3" />
             <h4 className="font-semibold text-forest">BRC Global</h4>
             <p className="text-sm text-forest/60">Food Safety Standard</p>
           </div>
           <div className="text-center p-4 bg-cream rounded-lg">
             <TrendingUp className="w-12 h-12 text-gold mx-auto mb-3" />
             <h4 className="font-semibold text-forest">Organic</h4>
             <p className="text-sm text-forest/60">EU & USDA Certified</p>
           </div>
         </div>
       </div>
     </section>

     {/* Testimonials */}
     <section className="py-16">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-12">
           <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">
             What Our Partners Say
           </h2>
           <p className="text-lg text-forest/70">
             Trusted by leading companies worldwide
           </p>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="bg-white p-6 rounded-lg shadow-md">
             <div className="mb-4">
               <div className="flex text-gold">
                 {[...Array(5)].map((_, i) => (
                   <span key={i}>★</span>
                 ))}
               </div>
             </div>
             <p className="text-forest/70 mb-4 italic">
               "AgroProm has been our reliable partner for wheat imports for over 8 years. 
               Their consistent quality and on-time delivery have been exceptional."
             </p>
             <div className="border-t pt-4">
               <p className="font-semibold text-forest">Sarah Johnson</p>
               <p className="text-sm text-forest/60">Procurement Director, European Mills Ltd.</p>
             </div>
           </div>
           
           <div className="bg-white p-6 rounded-lg shadow-md">
             <div className="mb-4">
               <div className="flex text-gold">
                 {[...Array(5)].map((_, i) => (
                   <span key={i}>★</span>
                 ))}
               </div>
             </div>
             <p className="text-forest/70 mb-4 italic">
               "The quality of corn we receive from AgroProm meets all our specifications. 
               Their logistics team ensures seamless delivery to our facilities."
             </p>
             <div className="border-t pt-4">
               <p className="font-semibold text-forest">Michael Chen</p>
               <p className="text-sm text-forest/60">Supply Chain Manager, Asia Feed Corp.</p>
             </div>
           </div>
           
           <div className="bg-white p-6 rounded-lg shadow-md">
             <div className="mb-4">
               <div className="flex text-gold">
                 {[...Array(5)].map((_, i) => (
                   <span key={i}>★</span>
                 ))}
               </div>
             </div>
             <p className="text-forest/70 mb-4 italic">
               "Professional service and premium agricultural products. AgroProm understands 
               our market requirements and consistently delivers excellence."
             </p>
             <div className="border-t pt-4">
               <p className="font-semibold text-forest">Ahmed Hassan</p>
               <p className="text-sm text-forest/60">Managing Director, Middle East Trading Co.</p>
             </div>
           </div>
         </div>
       </div>
     </section>

     {/* Process Overview */}
     <section className="py-16 bg-white">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-12">
           <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">
             Our Export Process
           </h2>
           <p className="text-lg text-forest/70">
             Streamlined procedures ensuring quality and reliability
           </p>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
           <div className="text-center">
             <div className="w-16 h-16 bg-gold text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
               01
             </div>
             <h4 className="text-lg font-semibold text-forest mb-2">Quality Sourcing</h4>
             <p className="text-forest/70 text-sm">Direct partnerships with premium farms across CIS countries</p>
           </div>
           <div className="text-center">
             <div className="w-16 h-16 bg-gold text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
               02
             </div>
             <h4 className="text-lg font-semibold text-forest mb-2">Rigorous Testing</h4>
             <p className="text-forest/70 text-sm">Laboratory analysis and quality control at every stage</p>
           </div>
           <div className="text-center">
             <div className="w-16 h-16 bg-gold text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
               03
             </div>
             <h4 className="text-lg font-semibold text-forest mb-2">Secure Storage</h4>
             <p className="text-forest/70 text-sm">Climate-controlled facilities maintaining product integrity</p>
           </div>
           <div className="text-center">
             <div className="w-16 h-16 bg-gold text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
               04
             </div>
             <h4 className="text-lg font-semibold text-forest mb-2">Global Delivery</h4>
             <p className="text-forest/70 text-sm">Efficient logistics network ensuring timely worldwide delivery</p>
           </div>
         </div>
       </div>
     </section>

      {/* CTA Section */}
      <section className="py-16 bg-forest text-cream">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Partner with Us?
          </h2>
          <p className="text-xl mb-8 text-cream/90">
            Join leading companies worldwide who trust AgroProm for their agricultural commodity needs
          </p>
          <Link 
            to="/contact"
            className="inline-flex items-center bg-gold text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gold-dark transition-colors duration-200"
          >
            Get in Touch
            <ArrowRight size={24} className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;