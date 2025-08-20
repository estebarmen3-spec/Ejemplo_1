import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

export const Hero = () => {
  const handleScrollToContact = () => {
    const element = document.querySelector('#contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToCatalog = () => {
    const element = document.querySelector('#catalogo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="hero-section">
      <div className="dark-full-container">
        <div className="dark-content-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="display-huge">
                  Vuela hacia el
                  <span className="text-[#00FFD1] block">futuro que deseas</span>
                </h1>
                
                <p className="body-large max-w-xl">
                  En un mundo donde cada segundo cuenta y la experiencia es un lujo, 
                  ofrecer soluciones de transporte aéreo se vuelve sinónimo de innovación, 
                  prestigio y libertad.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#00FFD1]"></div>
                    <span className="body-medium">Acceso inmediato sin escalas</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#00FFD1]"></div>
                    <span className="body-medium">Privacidad total y confort premium</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#00FFD1]"></div>
                    <span className="body-medium">Símbolo de liderazgo y distinción</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleScrollToContact}
                  className="btn-primary group"
                >
                  Reservar Demo
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button
                  onClick={handleScrollToCatalog}
                  className="btn-secondary group"
                >
                  <Play size={20} />
                  Ver Catálogo
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20">
                <div>
                  <div className="heading-2 text-[#00FFD1]">500+</div>
                  <div className="body-small text-white/70">Helicópteros vendidos</div>
                </div>
                <div>
                  <div className="heading-2 text-[#00FFD1]">15</div>
                  <div className="body-small text-white/70">Años de experiencia</div>
                </div>
                <div>
                  <div className="heading-2 text-[#00FFD1]">98%</div>
                  <div className="body-small text-white/70">Satisfacción del cliente</div>
                </div>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1543861596-9a8035ab6cad?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBoZWxpY29wdGVyfGVufDB8fHx8MTc1NTY2MDU2Mnww&ixlib=rb-4.1.0&q=85"
                  alt="Helicóptero ejecutivo de lujo"
                  className="w-full h-[600px] object-cover dark-transition hover:scale-105"
                />
                
                {/* Overlay with stats */}
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="bg-black/60 backdrop-blur-md p-6 border border-white/20">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="heading-3 text-white">Bell 429 Executive</div>
                        <div className="body-small text-white/70">Desde $34.000 M COP</div>
                      </div>
                      <div className="text-[#00FFD1]">
                        <ArrowRight size={24} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-32 h-32 border border-[#00FFD1]/30 bg-[#00FFD1]/5"></div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border border-white/20 bg-white/5"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};