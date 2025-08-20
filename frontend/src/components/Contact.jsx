import React, { useState } from 'react';
import { submitContactForm } from '../mock';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    empresa: '',
    servicio: '',
    mensaje: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await submitContactForm(formData);
      if (response.success) {
        setSubmitStatus('success');
        setFormData({
          nombre: '',
          email: '',
          telefono: '',
          empresa: '',
          servicio: '',
          mensaje: ''
        });
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = [
    'Venta de helicópteros',
    'Consultoría especializada',
    'Mantenimiento y soporte',
    'Entrenamiento de pilotos',
    'Financiamiento',
    'Otro'
  ];

  return (
    <section id="contacto" className="section-padding">
      <div className="dark-full-container">
        <div className="dark-content-container">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">Contáctanos</h2>
            <p className="body-large text-white/70 max-w-2xl mx-auto">
              ¿Listo para volar hacia tu futuro? Nuestros especialistas están aquí para 
              ayudarte a encontrar la solución perfecta para tus necesidades de aviación.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Form */}
            <div className="card-dark p-8">
              <h3 className="heading-1 mb-6">Solicita Información</h3>
              
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-[#00FFD1]/10 border border-[#00FFD1]/30 flex items-center space-x-3">
                  <CheckCircle size={20} className="text-[#00FFD1]" />
                  <span className="body-medium text-[#00FFD1]">
                    ¡Mensaje enviado exitosamente! Te contactaremos pronto.
                  </span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 text-red-400">
                  Hubo un error al enviar el mensaje. Por favor intenta nuevamente.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block body-medium text-white/80 mb-2">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-white/10 border border-white/20 px-4 py-3 text-white focus:border-[#00FFD1] focus:outline-none transition-colors"
                      placeholder="Tu nombre completo"
                    />
                  </div>
                  <div>
                    <label className="block body-medium text-white/80 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-white/10 border border-white/20 px-4 py-3 text-white focus:border-[#00FFD1] focus:outline-none transition-colors"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block body-medium text-white/80 mb-2">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleInputChange}
                      className="w-full bg-white/10 border border-white/20 px-4 py-3 text-white focus:border-[#00FFD1] focus:outline-none transition-colors"
                      placeholder="+57 300 123 4567"
                    />
                  </div>
                  <div>
                    <label className="block body-medium text-white/80 mb-2">
                      Empresa
                    </label>
                    <input
                      type="text"
                      name="empresa"
                      value={formData.empresa}
                      onChange={handleInputChange}
                      className="w-full bg-white/10 border border-white/20 px-4 py-3 text-white focus:border-[#00FFD1] focus:outline-none transition-colors"
                      placeholder="Nombre de tu empresa"
                    />
                  </div>
                </div>

                <div>
                  <label className="block body-medium text-white/80 mb-2">
                    Servicio de interés
                  </label>
                  <select
                    name="servicio"
                    value={formData.servicio}
                    onChange={handleInputChange}
                    className="w-full bg-white/10 border border-white/20 px-4 py-3 text-white focus:border-[#00FFD1] focus:outline-none transition-colors"
                  >
                    <option value="">Selecciona un servicio</option>
                    {services.map((service) => (
                      <option key={service} value={service} className="bg-black">
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block body-medium text-white/80 mb-2">
                    Mensaje
                  </label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleInputChange}
                    rows={5}
                    className="w-full bg-white/10 border border-white/20 px-4 py-3 text-white focus:border-[#00FFD1] focus:outline-none transition-colors"
                    placeholder="Cuéntanos sobre tus necesidades específicas..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
                  <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              
              {/* Contact Cards */}
              <div className="space-y-6">
                <div className="card-dark p-6 flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#00FFD1]/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-[#00FFD1]" />
                  </div>
                  <div>
                    <h4 className="heading-3 mb-2">Email</h4>
                    <p className="body-medium text-white/70">info@helicoptercorp.com</p>
                    <p className="body-medium text-white/70">ventas@helicoptercorp.com</p>
                  </div>
                </div>

                <div className="card-dark p-6 flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#00FFD1]/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-[#00FFD1]" />
                  </div>
                  <div>
                    <h4 className="heading-3 mb-2">Teléfono</h4>
                    <p className="body-medium text-white/70">+57 (1) 234-5678</p>
                    <p className="body-medium text-white/70">+57 300 123-4567</p>
                  </div>
                </div>

                <div className="card-dark p-6 flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#00FFD1]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-[#00FFD1]" />
                  </div>
                  <div>
                    <h4 className="heading-3 mb-2">Ubicación</h4>
                    <p className="body-medium text-white/70">
                      Aeropuerto Internacional El Dorado<br />
                      Hangar 15, Bogotá, Colombia
                    </p>
                  </div>
                </div>

                <div className="card-dark p-6 flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#00FFD1]/10 flex items-center justify-center flex-shrink-0">
                    <Clock size={24} className="text-[#00FFD1]" />
                  </div>
                  <div>
                    <h4 className="heading-3 mb-2">Horarios</h4>
                    <p className="body-medium text-white/70">
                      Lun - Vie: 8:00 AM - 6:00 PM<br />
                      Sáb: 9:00 AM - 2:00 PM<br />
                      Dom: Emergencias únicamente
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Card */}
              <div className="card-dark p-8 bg-gradient-to-br from-[#00FFD1]/5 to-transparent border-[#00FFD1]/30">
                <h4 className="heading-2 mb-4">¿Necesitas atención inmediata?</h4>
                <p className="body-medium text-white/70 mb-6">
                  Para consultas urgentes o emergencias, nuestro equipo está disponible 24/7 
                  para brindarte el soporte que necesitas.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="btn-primary flex-1">
                    Llamar Ahora
                  </button>
                  <button className="btn-secondary flex-1">
                    WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};