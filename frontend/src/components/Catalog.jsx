import React, { useState } from 'react';
import { helicopters } from '../mock';
import { ArrowRight, Users, Gauge, Zap, Settings } from 'lucide-react';

export const Catalog = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  
  const categories = ['Todos', 'Ejecutivo', 'Corporativo', 'Turismo', 'Lujo'];
  
  const filteredHelicopters = selectedCategory === 'Todos' 
    ? helicopters 
    : helicopters.filter(h => h.category === selectedCategory);

  const handleContactClick = (helicopterName) => {
    const element = document.querySelector('#contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="catalogo" className="section-padding">
      <div className="dark-full-container">
        <div className="dark-content-container">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">Catálogo de Helicópteros</h2>
            <p className="body-large text-white/70 max-w-2xl mx-auto">
              Descubre nuestra exclusiva flota de helicópteros de última generación, 
              diseñados para satisfacer las más altas exigencias de lujo y performance.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 border-0 transition-all duration-400 ${
                  selectedCategory === category
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Helicopters Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {filteredHelicopters.map((helicopter) => (
              <div
                key={helicopter.id}
                className="card-dark p-0 overflow-hidden group"
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={helicopter.image}
                    alt={helicopter.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#00FFD1] text-black px-3 py-1 text-sm font-medium">
                      {helicopter.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-black/60 backdrop-blur-sm text-white px-3 py-1 text-sm">
                      {helicopter.price}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="heading-1 mb-4">{helicopter.name}</h3>
                  
                  {/* Specifications */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center space-x-3">
                      <Users size={20} className="text-[#00FFD1]" />
                      <div>
                        <div className="body-small text-white/60">Pasajeros</div>
                        <div className="body-medium">{helicopter.specifications.pasajeros}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Gauge size={20} className="text-[#00FFD1]" />
                      <div>
                        <div className="body-small text-white/60">Velocidad</div>
                        <div className="body-medium">{helicopter.specifications.velocidad}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Zap size={20} className="text-[#00FFD1]" />
                      <div>
                        <div className="body-small text-white/60">Alcance</div>
                        <div className="body-medium">{helicopter.specifications.alcance}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Settings size={20} className="text-[#00FFD1]" />
                      <div>
                        <div className="body-small text-white/60">Motor</div>
                        <div className="body-small">{helicopter.specifications.motor}</div>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="heading-3 mb-3">Características destacadas</h4>
                    <ul className="space-y-2">
                      {helicopter.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-3">
                          <div className="w-1.5 h-1.5 bg-[#00FFD1]"></div>
                          <span className="body-small text-white/80">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => handleContactClick(helicopter.name)}
                      className="btn-primary flex-1 group"
                    >
                      Solicitar Información
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="btn-secondary">
                      Agendar Demo
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16 p-12 border border-white/20 bg-white/5">
            <h3 className="heading-1 mb-4">¿No encuentras lo que buscas?</h3>
            <p className="body-medium text-white/70 mb-6">
              Contamos con una amplia gama de helicópteros adicionales y podemos ayudarte 
              a encontrar la aeronave perfecta para tus necesidades específicas.
            </p>
            <button
              onClick={() => handleContactClick()}
              className="btn-primary"
            >
              Contactar Especialista
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};