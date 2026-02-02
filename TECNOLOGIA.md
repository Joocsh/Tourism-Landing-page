# Tecnología - Referencia Técnica

## Stack Tecnológico

Este proyecto usa las siguientes tecnologías:

### Frontend Framework
- **Next.js 16** - Framework React con SSR, SSG, y API routes
- **React 19** - Librería para construir interfaces de usuario
- **TypeScript** - JavaScript tipado para más seguridad

### Estilos
- **Tailwind CSS 4** - Utility-first CSS framework
- **PostCSS** - Procesador de CSS
- **Autoprefixer** - Compatibilidad automática con navegadores antiguos

### Iconos
- **Lucide React** - Librería de iconos SVG
  - `ArrowUpRight`, `MoveRight`, `Instagram`, `Facebook`, `Menu`, `X`, `Compass`, `Phone`

### Build & Runtime
- **Node.js** - Entorno de ejecución JavaScript
- **npm** - Gestor de paquetes

---

## Estructura de Archivos Explicada

```
nomadas-tour/
├── app/
│   ├── layout.tsx           # Componente raíz. Define HTML base
│   ├── page.tsx             # Página principal (/)
│   ├── globals.css          # Estilos globales Tailwind
│   └── ...                  # Otros componentes si los agregas
│
├── public/
│   ├── cerro-negro.jpg      # Imagen 1
│   ├── canon-somoto.jpg     # Imagen 2
│   └── corn-island.jpg      # Imagen 3
│
├── package.json             # Dependencias del proyecto
├── tsconfig.json            # Configuración de TypeScript
├── next.config.js           # Configuración de Next.js
├── tailwind.config.js       # Configuración de Tailwind
├── postcss.config.js        # Configuración de PostCSS
└── .gitignore               # Archivos a ignorar en git
```

---

## Archivo: app/page.tsx

Este es el archivo principal donde está todo el código de la página.

### Estructura interna:

```tsx
'use client';  // ← Directiva de cliente (interactividad)

import React, { useState } from 'react';
import { ...iconos } from 'lucide-react';

export default function Home() {
  
  // Estado para menú móvil
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Datos de expediciones
  const expeditions = [ ... ];
  
  // Datos de archivo
  const fullArchive = [ ... ];
  
  // Renderizado JSX
  return (
    <div className="...">
      {/* Navegación */}
      {/* Hero */}
      {/* Expediciones */}
      {/* Archivo */}
      {/* Visión */}
      {/* Footer */}
      {/* Menú móvil */}
    </div>
  );
}
```

### Secciones:

1. **Navegación** - Header fijo con logo y menú
2. **Hero** - Imagen de fondo con texto grande
3. **Expediciones** - Grid de 3 columnas con las 3 expediciones
4. **Archivo** - Lista vertical de todos los destinos
5. **Visión** - Sección about con imagen
6. **Footer** - CTA con WhatsApp y redes sociales
7. **Menú móvil** - Menú full-screen para móviles

---

## Archivo: app/layout.tsx

Define la estructura HTML base:

```tsx
export const metadata: Metadata = {
  title: 'Página Title',        // Título del navegador
  description: 'Descripción',   // Meta description para SEO
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        {children}  {/* Aquí se renderiza page.tsx */}
      </body>
    </html>
  );
}
```

---

## Archivo: app/globals.css

Estilos globales:

```css
@import 'tailwindcss';  /* Importa Tailwind */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;  /* Scroll suave */
}
```

---

## Tailwind CSS - Clases Importantes

### Layout
```
flex                  → display: flex
grid                  → display: grid
grid-cols-1           → 1 columna
grid-cols-3           → 3 columnas
gap-4                 → Espacio entre elementos
```

### Spacing
```
p-4                   → padding 16px
px-6                  → padding horizontal
py-8                  → padding vertical
m-4                   → margin 16px
mx-auto               → margin horizontal auto (centrado)
```

### Tipografía
```
font-black            → font-weight: 900
text-5xl              → font-size: 48px
text-slate-400        → color gris
uppercase             → text-transform: uppercase
italic                → font-style: italic
tracking-tighter      → letter-spacing negativo
```

### Colores
```
text-white            → color blanco
bg-[#d4ff00]         → color de fondo personalizado
text-slate-400        → color gris predefinido
opacity-40            → opacidad
```

### Responsive
```
md:grid-cols-2        → En pantallas medianas (768px+)
md:px-12              → Padding diferente en móvil vs escritorio
lg:text-8xl           → Tamaño diferente en pantallas grandes
```

### Transiciones
```
transition-all        → Anima todas las propiedades
transition-transform  → Anima transformaciones
duration-500          → Duración 500ms
hover:scale-105       → Escala al 105% al pasar mouse
```

---

## package.json - Dependencias

```json
{
  "dependencies": {
    "react": "19.2.0",              // Librería UI
    "react-dom": "19.2.0",          // Renderizado DOM
    "next": "16.0.10",              // Framework
    "lucide-react": "^0.454.0"      // Iconos
  },
  "devDependencies": {
    "typescript": "^5",              // Tipado
    "tailwindcss": "^4.1.9",        // Estilos
    "postcss": "^8.5",              // Procesador CSS
    "autoprefixer": "^10.4.20"      // Prefijos CSS
  }
}
```

---

## Flujo de datos

```
Usuario abre http://localhost:3000
         ↓
   next.config.js
         ↓
   app/layout.tsx (HTML base)
         ↓
   app/page.tsx (componente principal)
         ↓
   Tailwind CSS (estilos)
         ↓
   Página renderizada en navegador
```

---

## Ciclo de vida en desarrollo

1. **npm run dev** - Inicia servidor en http://localhost:3000
2. Cambias app/page.tsx
3. Fast Refresh detecta el cambio
4. Recompila automáticamente
5. Navegador recarga (sin perder estado)
6. Ves los cambios al instante

---

## Performance

- **Next.js** - Optimiza automáticamente:
  - Code splitting
  - Pre-rendering de rutas
  - Minificación automática
  
- **Tailwind** - Genera solo CSS que usas
- **Images** - Optimización de imágenes en producción

---

## SEO

Metaetiquetas en `app/layout.tsx`:
```tsx
title: 'Título - Nómadas Tour'           // H1 del navegador
description: 'Descripción de 160 chars'  // Preview en Google
```

---

## Componentes Reutilizables

Para agregar un componente reutilizable:

1. Crea: `components/MiComponente.tsx`
2. Escribe el componente
3. Importa en `app/page.tsx`
4. Usa: `<MiComponente prop="valor" />`

Ejemplo:
```tsx
// components/Tarjeta.tsx
export default function Tarjeta({ titulo, descripcion }) {
  return (
    <div className="bg-[#141611] p-8">
      <h3 className="text-2xl font-black">{titulo}</h3>
      <p className="text-slate-400">{descripcion}</p>
    </div>
  );
}

// app/page.tsx
import Tarjeta from '@/components/Tarjeta';

// Uso:
<Tarjeta titulo="Mi Tarjeta" descripcion="Contenido" />
```

---

## Despliegue

### Build para producción:
```bash
npm run build
npm start
```

### Con Vercel (recomendado):
1. Conecta repositorio GitHub en vercel.com
2. Vercel compila automáticamente
3. Auto-deploy en cada push

---

## Variables de entorno

Si necesitas agregar variables (ejemplo: API keys):

1. Crea `.env.local`
2. Agrega: `NEXT_PUBLIC_MI_VAR=valor`
3. Accede en código: `process.env.NEXT_PUBLIC_MI_VAR`

---

## Recursos

- **Next.js Docs:** https://nextjs.org/docs
- **React Docs:** https://react.dev
- **Tailwind Docs:** https://tailwindcss.com
- **Lucide Icons:** https://lucide.dev
- **TypeScript:** https://typescriptlang.org

---

## Tips de desarrollo

1. **React DevTools** - Extensión Chrome para debuggear React
2. **Console.log** - Usa para debug: `console.log("[v0] valor:", value)`
3. **Tailwind IntelliSense** - Extensión VS Code con autocompletado
4. **Prettier** - Formateador automático de código
5. **ESLint** - Verificador de código: `npm run lint`

---

¡Eso es la base técnica! Para preguntas específicas, consulta la documentación oficial de cada librería.
