import React, { useState } from 'react';
import { subscribeNewsletter } from '../mock';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribeStatus, setSubscribeStatus] = useState(null);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setIsSubscribing(true);
    setSubscribeStatus(null);

    try {
      const response = await subscribeNewsletter(email);
      if (response.success) {
        setSubscribeStatus('success');
        setEmail('');
      }
    } catch (error) {
      setSubscribeStatus('error');
    } finally {
      setIsSubscribing(false);
    }
  };

  const quickLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Catálogo', href: '#catalogo' },
    { name: 'Galería', href: '#galeria' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Contacto', href: '#contacto' }
  ];

  const services = [
    'Venta de Helicópteros',
    'Mantenimiento',
    'Entrenamiento',
    'Consultoría',
    'Financiamiento',
    'Seguros'
  ];

  const handleNavClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#121212] border-t border-white/10">
      
      {/* Newsletter Section */}
      <div className="dark-full-container py-16">
        <div className="dark-content-container">
          <div className="text-center mb-12">
            <h3 className="heading-1 mb-4">Mantente Informado</h3>
            <p className="body-medium text-white/70 max-w-2xl mx-auto">
              Suscríbete a nuestro newsletter y recibe las últimas noticias sobre 
              aviación ejecutiva, nuevos modelos y ofertas exclusivas.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="max-w-lg mx-auto">
            <div className="flex gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Tu email aquí"
                className="flex-1 bg-white/10 border border-white/20 px-4 py-3 text-white focus:border-[#00FFD1] focus:outline-none transition-colors"
                required
              />
              <button
                type="submit"
                disabled={isSubscribing}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubscribing ? 'Enviando...' : 'Suscribirse'}
                <ArrowRight size={18} />
              </button>
            </div>
            
            {subscribeStatus === 'success' && (
              <p className="text-[#00FFD1] text-center mt-3">¡Suscripción exitosa!</p>
            )}
            {subscribeStatus === 'error' && (
              <p className="text-red-400 text-center mt-3">Error en la suscripción</p>
            )}
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="dark-full-container py-16 border-t border-white/10">
        <div className="dark-content-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            
            {/* Company Info */}
            <div className="lg:col-span-1">
              <h3 className="text-2xl font-bold text-[#00FFD1] mb-6">HELICOPTER CORP</h3>
              <p className="body-medium text-white/70 mb-6">
                Líderes en venta de helicópteros ejecutivos y corporativos en Latinoamérica. 
                Más de 15 años de experiencia ofreciendo soluciones de aviación de lujo.
              </p>
              
              {/* Social Media */}
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-[#00FFD1]/20 transition-colors">
                  <Facebook size={20} className="text-white hover:text-[#00FFD1]" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-[#00FFD1]/20 transition-colors">
                  <Twitter size={20} className="text-white hover:text-[#00FFD1]" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-[#00FFD1]/20 transition-colors">
                  <Instagram size={20} className="text-white hover:text-[#00FFD1]" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-[#00FFD1]/20 transition-colors">
                  <Linkedin size={20} className="text-white hover:text-[#00FFD1]" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="heading-2 mb-6">Enlaces Rápidos</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className="body-medium text-white/70 hover:text-[#00FFD1] transition-colors cursor-pointer"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="heading-2 mb-6">Servicios</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service}>
                    <span className="body-medium text-white/70 hover:text-[#00FFD1] transition-colors cursor-pointer">
                      {service}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="heading-2 mb-6">Contacto</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin size={20} className="text-[#00FFD1] flex-shrink-0 mt-1" />
                  <div className="body-small text-white/70">
                    Aeropuerto Internacional El Dorado<br />
                    Hangar 15, Bogotá, Colombia
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone size={20} className="text-[#00FFD1] flex-shrink-0" />
                  <div className="body-small text-white/70">
                    +57 (1) 234-5678
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Mail size={20} className="text-[#00FFD1] flex-shrink-0" />
                  <div className="body-small text-white/70">
                    info@helicoptercorp.com
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="dark-full-container py-8 border-t border-white/10">
        <div className="dark-content-container">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="body-small text-white/60 mb-4 md:mb-0">
              © 2025 Helicopter Corp. Todos los derechos reservados.
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="body-small text-white/60 hover:text-[#00FFD1] transition-colors">
                Política de Privacidad
              </a>
              <a href="#" className="body-small text-white/60 hover:text-[#00FFD1] transition-colors">
                Términos de Servicio
              </a>
              <a href="#" className="body-small text-white/60 hover:text-[#00FFD1] transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};