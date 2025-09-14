import React from 'react';
import { Car, Sparkles, Shield, Wrench, Zap, Palette } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Car,
      title: 'Detailing Exterior',
      description: 'Spălare profesională, degresare, aplicare ceară de protecție',
      image: 'https://images.pexels.com/photos/3862618/pexels-photo-3862618.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Sparkles,
      title: 'Detailing Interior',
      description: 'Curățare tapițerie, plafon, plastic, tratare piele',
      image: 'https://images.pexels.com/photos/6872665/pexels-photo-6872665.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Shield,
      title: 'Correzione Vernici',
      description: 'Polish în 1-3 pași pentru eliminarea zgarieturilor',
      image: 'https://images.pexels.com/photos/5214044/pexels-photo-5214044.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Palette,
      title: 'Ceramic Coating',
      description: 'Protecție CARLEXX certificată, durabilitate 2-5 ani',
      image: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Wrench,
      title: 'Detailing Motor',
      description: 'Curățare și protecție compartiment motor',
      image: 'https://images.pexels.com/photos/3612194/pexels-photo-3612194.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Zap,
      title: 'Retapițare Plafoane',
      description: 'Renovare plafon auto și aplicare steluțe LED',
      image: 'https://images.pexels.com/photos/5214061/pexels-photo-5214061.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  const handleBookService = () => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40721930111';
    } else {
      navigator.clipboard.writeText('0721 930 111');
      window.dispatchEvent(new CustomEvent('showToast', { 
        detail: { message: 'Numărul de telefon a fost copiat!' } 
      }));
    }
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-background to-dark-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-poppins font-bold text-4xl md:text-5xl mb-6">
            Serviciile <span className="text-primary">Noastre</span>
          </h2>
          <p className="font-inter text-lg text-text-muted max-w-2xl mx-auto">
            Oferim servicii complete de detailing auto pentru a-ți restabili mașina la standardele unui showroom
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index} 
                className="bg-dark-card rounded-2xl overflow-hidden shadow-dark hover:shadow-gold transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-card to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <div className="bg-primary/20 backdrop-blur-sm rounded-full p-3">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="font-poppins font-semibold text-xl mb-3 text-white">
                    {service.title}
                  </h3>
                  <p className="font-inter text-text-muted mb-4">
                    {service.description}
                  </p>
                  <button
                    onClick={handleBookService}
                    className="text-primary hover:text-accent-hover font-inter font-medium transition-colors duration-200"
                  >
                    Rezervă Acum →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;