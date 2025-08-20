// Mock data for Helicopter Corp website

export const helicopters = [
  {
    id: 1,
    name: "Bell 429 Executive",
    category: "Ejecutivo",
    price: "$34.000 M COP",
    image: "https://images.unsplash.com/photo-1543861596-9a8035ab6cad?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBoZWxpY29wdGVyfGVufDB8fHx8MTc1NTY2MDU2Mnww&ixlib=rb-4.1.0&q=85",
    specifications: {
      pasajeros: "8",
      alcance: "740 km",
      velocidad: "278 km/h",
      motor: "Pratt & Whitney PW207D1"
    },
    features: [
      "Cabina ejecutiva de lujo",
      "Sistema de navegación avanzado",
      "Asientos de cuero premium",
      "Sistema de entretenimiento integrado"
    ]
  },
  {
    id: 2,
    name: "Airbus H135 Corporate",
    category: "Corporativo",
    price: "$24.800 M COP",
    image: "https://images.unsplash.com/photo-1558597576-f1a962543f35?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBoZWxpY29wdGVyfGVufDB8fHx8MTc1NTY2MDU2Mnww&ixlib=rb-4.1.0&q=85",
    specifications: {
      pasajeros: "7",
      alcance: "635 km",
      velocidad: "250 km/h",
      motor: "Safran Arrius 2B2Plus"
    },
    features: [
      "Tecnología Fenestron",
      "Cockpit de cristal",
      "Bajo nivel de ruido",
      "Mantenimiento simplificado"
    ]
  },
  {
    id: 3,
    name: "Robinson R66 Turbine",
    category: "Turismo",
    price: "$4.800 M COP",
    image: "https://images.unsplash.com/photo-1495554698253-681539e9ea84?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxoZWxpY29wdGVyfGVufDB8fHx8MTc1NTY2MDU3M3ww&ixlib=rb-4.1.0&q=85",
    specifications: {
      pasajeros: "5",
      alcance: "648 km",
      velocidad: "200 km/h",
      motor: "Rolls-Royce RR300"
    },
    features: [
      "Motor turbina confiable",
      "Cabina espaciosa",
      "Instrumentos digitales",
      "Fácil mantenimiento"
    ]
  },
  {
    id: 4,
    name: "Leonardo AW109 Grand New",
    category: "Lujo",
    price: "$51.200 M COP",
    image: "https://images.unsplash.com/photo-1563561686990-f0ef5b3e0b7c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw0fHxoZWxpY29wdGVyfGVufDB8fHx8MTc1NTY2MDU3M3ww&ixlib=rb-4.1.0&q=85",
    specifications: {
      pasajeros: "8",
      alcance: "930 km",
      velocidad: "311 km/h",
      motor: "Pratt & Whitney PW207C"
    },
    features: [
      "Tren de aterrizaje retráctil",
      "Cabina VIP personalizable",
      "Aviónica integrada",
      "Performance superior"
    ]
  }
];

export const galleryImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1551960472-1fbbabe8e086?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBoZWxpY29wdGVyfGVufDB8fHx8MTc1NTY2MDU2Mnww&ixlib=rb-4.1.0&q=85",
    title: "Vista panorámica desde cabina",
    category: "experiencia"
  },
  {
    id: 2,
    url: "https://images.pexels.com/photos/2868226/pexels-photo-2868226.jpeg",
    title: "Helicóptero en vuelo nocturno",
    category: "operaciones"
  },
  {
    id: 3,
    url: "https://images.pexels.com/photos/3834331/pexels-photo-3834331.jpeg",
    title: "Aterrizaje ejecutivo",
    category: "servicios"
  },
  {
    id: 4,
    url: "https://images.pexels.com/photos/104757/pexels-photo-104757.jpeg",
    title: "Flota corporativa",
    category: "flota"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Carlos Mendoza",
    company: "CEO, Grupo Empresarial",
    text: "La adquisición de nuestro helicóptero ha transformado completamente nuestra operación. Eficiencia y distinción en cada vuelo.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "María González",
    company: "Directora, Inversiones Premium",
    text: "El servicio de Helicopter Corp superó todas nuestras expectativas. Profesionalismo y calidad excepcionales.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b386?w=150&h=150&fit=crop&crop=face"
  }
];

export const services = [
  {
    id: 1,
    title: "Transporte Ejecutivo",
    description: "Soluciones de movilidad aérea para empresarios y ejecutivos",
    icon: "Plane"
  },
  {
    id: 2,
    title: "Turismo Aéreo",
    description: "Experiencias exclusivas con vistas espectaculares",
    icon: "Camera"
  },
  {
    id: 3,
    title: "Servicios Especializados",
    description: "Vigilancia, inspección y operaciones especiales",
    icon: "Shield"
  },
  {
    id: 4,
    title: "Mantenimiento",
    description: "Servicio técnico especializado y certificado",
    icon: "Settings"
  }
];

// Mock function to simulate form submission
export const submitContactForm = async (formData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Formulario enviado:', formData);
      resolve({ success: true, message: 'Formulario enviado exitosamente' });
    }, 1000);
  });
};

export const subscribeNewsletter = async (email) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Suscripción newsletter:', email);
      resolve({ success: true, message: 'Suscripción exitosa' });
    }, 800);
  });
};