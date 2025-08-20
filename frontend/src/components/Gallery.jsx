import React, { useState } from 'react';
import { galleryImages } from '../mock';
import { Play, X, ArrowLeft, ArrowRight } from 'lucide-react';

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('todas');
  
  const categories = [
    { id: 'todas', name: 'Todas' },
    { id: 'experiencia', name: 'Experiencias' },
    { id: 'operaciones', name: 'Operaciones' },
    { id: 'servicios', name: 'Servicios' },
    { id: 'flota', name: 'Flota' }
  ];

  const filteredImages = selectedCategory === 'todas' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setSelectedImage(filteredImages[nextIndex]);
  };

  const prevImage = () => {
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    const prevIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
    setSelectedImage(filteredImages[prevIndex]);
  };

  return (
    <section id="galeria" className="section-padding">
      <div className="dark-full-container">
        <div className="dark-content-container">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">Galería Exclusiva</h2>
            <p className="body-large text-white/70 max-w-2xl mx-auto">
              Explora el mundo de la aviación ejecutiva a través de nuestras imágenes y videos exclusivos. 
              Cada imagen cuenta una historia de lujo, performance y distinción.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 border-0 transition-all duration-400 ${
                  selectedCategory === category.id
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                className={`relative overflow-hidden cursor-pointer group ${
                  index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
                onClick={() => openModal(image)}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                    index === 0 ? 'h-96 md:h-full' : 'h-64'
                  }`}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center">
                    <Play size={48} className="text-white mb-4 mx-auto" />
                    <div className="text-white">
                      <h4 className="heading-3 mb-2">{image.title}</h4>
                      <p className="body-small capitalize">{image.category}</p>
                    </div>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-[#00FFD1] text-black px-2 py-1 text-xs font-medium uppercase">
                    {image.category}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Featured Video Section */}
          <div className="mt-16 p-8 border border-white/20 bg-white/5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="heading-1 mb-4">Video Destacado</h3>
                <p className="body-medium text-white/70 mb-6">
                  Experimenta la sensación de volar en nuestro helicóptero ejecutivo Bell 429. 
                  Un recorrido inmersivo que te mostrará las capacidades y el lujo de nuestra flota.
                </p>
                <button className="btn-primary group">
                  <Play size={20} />
                  Reproducir Video
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1551960472-1fbbabe8e086?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBoZWxpY29wdGVyfGVufDB8fHx8MTc1NTY2MDU2Mnww&ixlib=rb-4.1.0&q=85"
                  alt="Vista desde helicóptero"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <div className="w-16 h-16 bg-[#00FFD1] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                    <Play size={24} className="text-black ml-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-5xl w-full">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 bg-black/50 text-white p-2 hover:bg-black/70 transition-colors"
            >
              <X size={24} />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 text-white p-2 hover:bg-black/70 transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 text-white p-2 hover:bg-black/70 transition-colors"
            >
              <ArrowRight size={24} />
            </button>

            {/* Image */}
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="w-full h-auto max-h-[80vh] object-contain"
            />
            
            {/* Image Info */}
            <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm p-4">
              <h4 className="heading-3 text-white mb-2">{selectedImage.title}</h4>
              <p className="body-small text-white/70 capitalize">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};