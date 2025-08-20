import React from 'react';
import { services } from '../mock';
import { Plane, Camera, Shield, Settings, ArrowRight, CheckCircle } from 'lucide-react';

const iconMap = {
  Plane,
  Camera,
  Shield,
  Settings
};

export const Services = () => {
  const handleContactClick = () => {
    const element = document.querySelector('#contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const additionalServices = [
    "Consultoría especializada en aviación",
    "Financiamiento flexible y personalizado", 
    "Seguro integral para aeronaves",
    "Entrenamiento y certificación de pilotos",
    "Servicios de hangar y almacenamiento",
    "Modernización y personalización de cabinas"
  ];

  return (
    <section id="servicios" className="section-padding">
      <div className="dark-full-container">
        <div className="dark-content-container">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">Servicios Especializados</h2>
            <p className="body-large text-white/70 max-w-2xl mx-auto">
              Más que venta de helicópteros, ofrecemos soluciones integrales para 
              satisfacer todas tus necesidades de aviación ejecutiva y corporativa.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {services.map((service) => {
              const IconComponent = iconMap[service.icon];
              
              return (
                <div
                  key={service.id}
                  className="card-dark p-8 text-center group hover:border-[#00FFD1] transition-all duration-400"
                >
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-[#00FFD1]/10 mx-auto flex items-center justify-center mb-4 group-hover:bg-[#00FFD1]/20 transition-colors">
                      <IconComponent size={32} className="text-[#00FFD1]" />
                    </div>
                    <h3 className="heading-2 mb-3">{service.title}</h3>
                    <p className="body-medium text-white/70">{service.description}</p>
                  </div>
                  
                  <button
                    onClick={handleContactClick}
                    className="btn-secondary w-full group-hover:bg-[#00FFD1] group-hover:text-black transition-all duration-400"
                  >
                    Más información
                  </button>
                </div>
              );
            })}
          </div>

          {/* Feature Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
            <div>
              <h3 className="display-medium mb-6">Compromiso con la Excelencia</h3>
              <p className="body-large text-white/80 mb-8">
                En Helicopter Corp, cada servicio está respaldado por más de 15 años de experiencia 
                en el sector aeronáutico. Nuestro equipo de especialistas certificados garantiza 
                los más altos estándares de calidad y seguridad.
              </p>
              
              <div className="space-y-4 mb-8">
                {additionalServices.map((service, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle size={20} className="text-[#00FFD1] flex-shrink-0" />
                    <span className="body-medium text-white/80">{service}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={handleContactClick}
                className="btn-primary group"
              >
                Solicitar Cotización
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="card-dark p-6 text-center">
                  <div className="heading-1 text-[#00FFD1] mb-2">24/7</div>
                  <div className="body-small text-white/70">Soporte técnico</div>
                </div>
                <div className="card-dark p-6 text-center">
                  <div className="heading-1 text-[#00FFD1] mb-2">100%</div>
                  <div className="body-small text-white/70">Certificaciones</div>
                </div>
                <div className="card-dark p-6 text-center">
                  <div className="heading-1 text-[#00FFD1] mb-2">50+</div>
                  <div className="body-small text-white/70">Técnicos expertos</div>
                </div>
                <div className="card-dark p-6 text-center">
                  <div className="heading-1 text-[#00FFD1] mb-2">15</div>
                  <div className="body-small text-white/70">Años experiencia</div>
                </div>
              </div>

              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/2868226/pexels-photo-2868226.jpeg"
                  alt="Servicio técnico especializado"
                  className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                  <div className="p-6">
                    <h4 className="heading-3 text-white mb-1">Centro de Mantenimiento</h4>
                    <p className="body-small text-white/70">Instalaciones de última generación</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Process Section */}
          <div className="border-t border-white/20 pt-16">
            <div className="text-center mb-12">
              <h3 className="heading-1 mb-4">Nuestro Proceso</h3>
              <p className="body-medium text-white/70">
                Un enfoque sistemático para garantizar tu completa satisfacción
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Consulta", desc: "Evaluamos tus necesidades específicas" },
                { step: "02", title: "Propuesta", desc: "Desarrollamos soluciones personalizadas" },
                { step: "03", title: "Ejecución", desc: "Implementamos con los más altos estándares" },
                { step: "04", title: "Soporte", desc: "Acompañamiento continuo post-venta" }
              ].map((item, index) => (
                <div key={index} className="text-center relative">
                  <div className="text-6xl font-bold text-[#00FFD1]/20 mb-4">{item.step}</div>
                  <h4 className="heading-3 mb-3">{item.title}</h4>
                  <p className="body-small text-white/70">{item.desc}</p>
                  
                  {index < 3 && (
                    <div className="hidden md:block absolute top-8 -right-4 w-8 h-0.5 bg-[#00FFD1]/30"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};