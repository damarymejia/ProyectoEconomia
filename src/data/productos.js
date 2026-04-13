// src/data/productos.js
// Base de datos simulada - Aquí puedes editar los productos
// Para agregar imágenes: copia el archivo a /public/images/ y pon la ruta aquí

export const productos = [
  {
    id: 1,
    nombre: "Laptop UltraSlim Pro 15",
    precio: 12999,
    precioAnterior: 15499,
    categoria: "laptops",
    imagen: "https://placehold.co/400x300/0a0a0f/00d4ff?text=Laptop+Pro",
    imagenes: [
      "https://placehold.co/600x450/0a0a0f/00d4ff?text=Laptop+Vista+1",
      "https://placehold.co/600x450/0a0a0f/00d4ff?text=Laptop+Vista+2",
    ],
    descripcion: "Laptop de alto rendimiento con procesador de última generación, pantalla 4K y batería de 12 horas. Ideal para profesionales y estudiantes.",
    specs: ["Procesador Intel Core i7 13a Gen", "16GB RAM DDR5", "512GB SSD NVMe", "Pantalla 15.6\" 4K OLED", "Batería 72Wh (12h)", "Windows 11 Pro"],
    etiqueta: "oferta",
    stock: 15,
    rating: 4.8,
    reviews: 234,
    ventas: 1200,
    categoriaRelacionada: "laptops"
  },
  {
    id: 2,
    nombre: "Smartphone Galaxy X Pro",
    precio: 8499,
    precioAnterior: null,
    categoria: "celulares",
    imagen: "https://placehold.co/400x300/0a0a0f/00d4ff?text=Galaxy+X+Pro",
    imagenes: [
      "https://placehold.co/600x450/0a0a0f/00d4ff?text=Phone+Vista+1",
      "https://placehold.co/600x450/0a0a0f/00d4ff?text=Phone+Vista+2",
    ],
    descripcion: "Smartphone flagship con cámara de 200MP, pantalla Dynamic AMOLED 120Hz y carga rápida de 65W.",
    specs: ["Snapdragon 8 Gen 3", "12GB RAM", "256GB almacenamiento", "Cámara 200MP + 50MP + 12MP", "Batería 5000mAh", "5G"],
    etiqueta: "nuevo",
    stock: 30,
    rating: 4.9,
    reviews: 512,
    ventas: 2100,
    categoriaRelacionada: "celulares"
  },
  {
    id: 3,
    nombre: "Audífonos Pro Noise Cancel",
    precio: 2299,
    precioAnterior: 3199,
    categoria: "accesorios",
    imagen: "https://placehold.co/400x300/0a0a0f/00d4ff?text=Audifonos+Pro",
    imagenes: [
      "https://placehold.co/600x450/0a0a0f/00d4ff?text=Audio+Vista+1",
    ],
    descripcion: "Audífonos inalámbricos con cancelación activa de ruido, 30 horas de batería y sonido de estudio.",
    specs: ["Cancelación activa de ruido", "Bluetooth 5.3", "30 horas de batería", "Driver 40mm", "Plegables", "Estuche incluido"],
    etiqueta: "oferta",
    stock: 45,
    rating: 4.7,
    reviews: 189,
    ventas: 890,
    categoriaRelacionada: "accesorios"
  },
  {
    id: 4,
    nombre: "Monitor Gaming 27\" 165Hz",
    precio: 5799,
    precioAnterior: null,
    categoria: "monitores",
    imagen: "https://placehold.co/400x300/0a0a0f/00d4ff?text=Monitor+165Hz",
    imagenes: [
      "https://placehold.co/600x450/0a0a0f/00d4ff?text=Monitor+Vista+1",
    ],
    descripcion: "Monitor gaming con panel IPS, 165Hz, 1ms de respuesta y resolución 2K para una experiencia de juego superior.",
    specs: ["Panel IPS 27\"", "2560x1440 QHD", "165Hz", "1ms GtG", "HDR400", "FreeSync Premium"],
    etiqueta: "mas-vendido",
    stock: 20,
    rating: 4.6,
    reviews: 97,
    ventas: 650,
    categoriaRelacionada: "monitores"
  },
  {
    id: 5,
    nombre: "Tablet DrawPad Ultra",
    precio: 6999,
    precioAnterior: 7999,
    categoria: "tablets",
    imagen: "https://placehold.co/400x300/0a0a0f/00d4ff?text=Tablet+Ultra",
    imagenes: [
      "https://placehold.co/600x450/0a0a0f/00d4ff?text=Tablet+Vista+1",
    ],
    descripcion: "Tablet profesional con lápiz óptico incluido, pantalla AMOLED de 12\" y potencia para diseño y estudio.",
    specs: ["Chip M2", "8GB RAM", "256GB", "Pantalla 12\" AMOLED", "Lápiz incluido", "Batería 10,090mAh"],
    etiqueta: "oferta",
    stock: 12,
    rating: 4.8,
    reviews: 143,
    ventas: 430,
    categoriaRelacionada: "tablets"
  },
  {
    id: 6,
    nombre: "Teclado Mecánico RGB TKL",
    precio: 1299,
    precioAnterior: null,
    categoria: "accesorios",
    imagen: "https://placehold.co/400x300/0a0a0f/00d4ff?text=Teclado+RGB",
    imagenes: [
      "https://placehold.co/600x450/0a0a0f/00d4ff?text=Teclado+Vista+1",
    ],
    descripcion: "Teclado mecánico TKL con switches Cherry MX Red, retroiluminación RGB personalizable y construcción en aluminio.",
    specs: ["Switches Cherry MX Red", "Formato TKL", "RGB por tecla", "Cuerpo aluminio", "Cable desmontable", "N-Key Rollover"],
    etiqueta: "nuevo",
    stock: 60,
    rating: 4.5,
    reviews: 78,
    ventas: 320,
    categoriaRelacionada: "accesorios"
  },
  {
    id: 7,
    nombre: "Laptop Gaming Beast 17",
    precio: 19999,
    precioAnterior: 22999,
    categoria: "laptops",
    imagen: "https://placehold.co/400x300/0a0a0f/00d4ff?text=Gaming+Beast",
    imagenes: [
      "https://placehold.co/600x450/0a0a0f/00d4ff?text=Gaming+Vista+1",
    ],
    descripcion: "Laptop gaming de alto rendimiento con RTX 4070, pantalla 240Hz y sistema de refrigeración avanzado.",
    specs: ["Intel Core i9 13a Gen", "32GB RAM DDR5", "1TB SSD NVMe", "RTX 4070 8GB", "Pantalla 17.3\" 240Hz", "Windows 11"],
    etiqueta: "oferta",
    stock: 8,
    rating: 4.9,
    reviews: 67,
    ventas: 280,
    categoriaRelacionada: "laptops"
  },
  {
    id: 8,
    nombre: "Mouse Inalámbrico Pro",
    precio: 699,
    precioAnterior: null,
    categoria: "accesorios",
    imagen: "https://placehold.co/400x300/0a0a0f/00d4ff?text=Mouse+Pro",
    imagenes: [
      "https://placehold.co/600x450/0a0a0f/00d4ff?text=Mouse+Vista+1",
    ],
    descripcion: "Mouse inalámbrico ergonómico con sensor óptico de 25,600 DPI, 70 horas de batería y 7 botones programables.",
    specs: ["Sensor 25,600 DPI", "Inalámbrico 2.4GHz + Bluetooth", "70h batería", "7 botones", "Ergonómico", "Compatible Win/Mac"],
    etiqueta: "mas-vendido",
    stock: 80,
    rating: 4.4,
    reviews: 201,
    ventas: 1050,
    categoriaRelacionada: "accesorios"
  },
  {
    id: 9,
    nombre: "Cámara Web 4K StreamCam",
    precio: 1899,
    precioAnterior: 2499,
    categoria: "accesorios",
    imagen: "https://placehold.co/400x300/0a0a0f/00d4ff?text=WebCam+4K",
    imagenes: [
      "https://placehold.co/600x450/0a0a0f/00d4ff?text=Cam+Vista+1",
    ],
    descripcion: "Cámara web 4K con micrófono integrado de cancelación de ruido, ideal para streaming y videollamadas profesionales.",
    specs: ["Resolución 4K 30fps", "1080p 60fps", "Micrófono dual con NC", "Autofocus IA", "Campo visual 90°", "USB-C"],
    etiqueta: "oferta",
    stock: 25,
    rating: 4.6,
    reviews: 112,
    ventas: 490,
    categoriaRelacionada: "accesorios"
  },
  {
    id: 10,
    nombre: "SSD Externo 2TB NVMe",
    precio: 1599,
    precioAnterior: null,
    categoria: "almacenamiento",
    imagen: "https://placehold.co/400x300/0a0a0f/00d4ff?text=SSD+2TB",
    imagenes: [
      "https://placehold.co/600x450/0a0a0f/00d4ff?text=SSD+Vista+1",
    ],
    descripcion: "SSD externo ultracompacto con velocidades de hasta 2,000 MB/s, resistente a golpes y compatible con USB 3.2.",
    specs: ["Capacidad 2TB", "Lectura 2,000 MB/s", "Escritura 1,800 MB/s", "USB 3.2 Gen 2", "IP55 resistente", "Compatible Win/Mac/PS5"],
    etiqueta: "nuevo",
    stock: 35,
    rating: 4.7,
    reviews: 88,
    ventas: 370,
    categoriaRelacionada: "almacenamiento"
  },
  {
    id: 11,
    nombre: "Smartwatch FitPro X5",
    precio: 2999,
    precioAnterior: 3799,
    categoria: "wearables",
    imagen: "https://placehold.co/400x300/0a0a0f/00d4ff?text=Smartwatch+X5",
    imagenes: [
      "https://placehold.co/600x450/0a0a0f/00d4ff?text=Watch+Vista+1",
    ],
    descripcion: "Smartwatch con pantalla AMOLED, GPS integrado, monitoreo de salud 24/7 y batería de 7 días.",
    specs: ["Pantalla AMOLED 1.9\"", "GPS + GLONASS", "Monitor cardíaco", "SpO2 y estrés", "7 días batería", "Resistente al agua 5ATM"],
    etiqueta: "oferta",
    stock: 22,
    rating: 4.5,
    reviews: 156,
    ventas: 720,
    categoriaRelacionada: "wearables"
  },
  {
    id: 12,
    nombre: "Router WiFi 6E Mesh",
    precio: 3499,
    precioAnterior: null,
    categoria: "redes",
    imagen: "https://placehold.co/400x300/0a0a0f/00d4ff?text=Router+WiFi6",
    imagenes: [
      "https://placehold.co/600x450/0a0a0f/00d4ff?text=Router+Vista+1",
    ],
    descripcion: "Router WiFi 6E con cobertura hasta 250m², soporte para 100+ dispositivos y velocidades de hasta 7.8 Gbps.",
    specs: ["WiFi 6E (6GHz)", "Hasta 7,800 Mbps", "Cobertura 250m²", "100+ dispositivos", "4 puertos LAN 2.5G", "MU-MIMO 8x8"],
    etiqueta: "nuevo",
    stock: 18,
    rating: 4.8,
    reviews: 45,
    ventas: 210,
    categoriaRelacionada: "redes"
  }
];

export const categorias = [
  { id: "todos", nombre: "Todos" },
  { id: "laptops", nombre: "Laptops" },
  { id: "celulares", nombre: "Celulares" },
  { id: "tablets", nombre: "Tablets" },
  { id: "monitores", nombre: "Monitores" },
  { id: "accesorios", nombre: "Accesorios" },
  { id: "almacenamiento", nombre: "Almacenamiento" },
  { id: "wearables", nombre: "Wearables" },
  { id: "redes", nombre: "Redes" },
];

export const banners = [
  {
    id: 1,
    titulo: "Laptops de Nueva Generación",
    subtitulo: "Hasta 30% de descuento en modelos seleccionados",
    cta: "Ver laptops",
    categoria: "laptops",
    color: "#00d4ff"
  },
  {
    id: 2,
    titulo: "Smartphones 2024",
    subtitulo: "Los mejores flagships al precio más competitivo",
    cta: "Explorar celulares",
    categoria: "celulares",
    color: "#7c3aed"
  },
  {
    id: 3,
    titulo: "Accesorios Gaming",
    subtitulo: "Lleva tu setup al siguiente nivel",
    cta: "Ver accesorios",
    categoria: "accesorios",
    color: "#f59e0b"
  }
];
