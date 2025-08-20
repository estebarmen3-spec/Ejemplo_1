import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Catálogo', href: '#catalogo' },
    { name: 'Galería', href: '#galeria' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Contacto', href: '#contacto' },
  ];

  const handleNavClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="dark-header">
      <div className="dark-logo">
        HELICOPTER CORP
      </div>
      
      {/* Desktop Navigation */}
      <nav className="dark-nav hidden md:flex">
        {navLinks.map((link) => (
          <button
            key={link.name}
            onClick={() => handleNavClick(link.href)}
            className="dark-nav-link hover:text-white transition-colors duration-300"
          >
            {link.name}
          </button>
        ))}
        <button
          onClick={() => handleNavClick('#contacto')}
          className="btn-primary"
        >
          Reservar Demo
        </button>
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-white z-20"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-95 z-15 md:hidden">
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-white text-xl font-medium hover:text-[#00FFD1] transition-colors duration-300"
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('#contacto')}
              className="btn-primary text-lg px-8 py-4"
            >
              Reservar Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
};