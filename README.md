<<<<<<< HEAD
# Mundo Digital - Tienda de Tecnología

## Requisitos previos (instalar en orden)

### 1. Node.js
- Ir a https://nodejs.org
- Descargar la versión LTS (la que dice "Recommended")
- Instalar normalmente (siguiente, siguiente, finalizar)
- Verificar: abrir terminal y escribir `node -v` (debe mostrar algo como v20.x.x)

### 2. npm (viene incluido con Node.js)
- Verificar: `npm -v`

---

## Cómo correr el proyecto

### Paso 1 - Entrar a la carpeta
```
cd mundo-digital
```

### Paso 2 - Instalar dependencias
```
npm install
```

### Paso 3 - Correr en modo desarrollo
```
npm run dev
```

Abre tu navegador en: http://localhost:5173

---

## Estructura del proyecto

```
mundo-digital/
├── public/
│   └── images/          <- Aquí van las imágenes de productos
├── src/
│   ├── components/      <- Componentes reutilizables
│   ├── pages/           <- Páginas principales
│   ├── context/         <- Estado global (carrito, usuario)
│   ├── data/            <- productos.js (base de datos simulada)
│   ├── styles/          <- CSS global
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json
```

---

## Cómo agregar imágenes de productos

1. Copia tus imágenes a la carpeta `public/images/`
2. En `src/data/productos.js` cambia el campo `imagen` de cada producto
3. Ejemplo: si tu imagen se llama `laptop.jpg`, pon `imagen: "/images/laptop.jpg"`

---

## Módulo de Administrador / Analítica

Para entrar al panel de administrador:
- Ve a http://localhost:5173/admin
- Usuario: `admin`
- Contraseña: `mundodigital2024`

---

## Despliegue gratuito (opcional)

### Frontend en Vercel:
1. Crear cuenta en https://vercel.com
2. Subir el proyecto a GitHub
3. En Vercel: "New Project" -> seleccionar el repositorio
4. Clic en Deploy

---

## Módulos incluidos

- Landing Page con carrusel y promociones
- Catálogo con filtros y búsqueda en tiempo real
- Detalle de producto con productos relacionados
- Carrito de compras (persistente con LocalStorage)
- Checkout con validaciones
- Confirmación de pedido
- Cálculo de envío dinámico
- Panel de analítica (admin)
- Historial de compras por usuario
- Políticas de la tienda
- Diseño 100% responsive
- SEO básico con metaetiquetas
=======
# ProyectoEconomia
>>>>>>> 395186e806f12ef3760a37fcaa7bf18adfe30016
