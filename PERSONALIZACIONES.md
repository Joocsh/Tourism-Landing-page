# Personalizaciones - Nómadas Tour

Este archivo contiene ejemplos de cómo personalizar el proyecto.

## 1. CAMBIAR TEXTOS

### Cambiar el nombre de la empresa
Busca en `app/page.tsx` (línea ~50) y reemplaza:
```tsx
<span className="text-2xl font-black tracking-tighter uppercase italic text-white">Nómadas</span>
```

Por:
```tsx
<span className="text-2xl font-black tracking-tighter uppercase italic text-white">Tu Nombre</span>
```

### Cambiar el título principal (Hero)
Busca (línea ~75) y reemplaza:
```tsx
<h2 className="text-[12vw] md:text-[15vw] font-black leading-[0.75] uppercase italic tracking-tighter mb-8 opacity-90">
  Tierra <br /> <span className="text-[#d4ff00]">Viva</span>
</h2>
```

Por:
```tsx
<h2 className="text-[12vw] md:text-[15vw] font-black leading-[0.75] uppercase italic tracking-tighter mb-8 opacity-90">
  Tu Título <br /> <span className="text-[#d4ff00]">Principal</span>
</h2>
```

### Cambiar la descripción del hero
Busca (línea ~85) y reemplaza:
```tsx
<p className="max-w-md text-lg md:text-xl font-medium leading-tight text-slate-400">
  Nómadas Tour es la puerta a la Nicaragua que no aparece en los folletos convencionales. Cruda, salvaje y profundamente real.
</p>
```

---

## 2. CAMBIAR EXPEDICIONES

### Estructura del array `expeditions`

Busca en `app/page.tsx` (línea ~15):

```tsx
const expeditions = [
  {
    id: "01",
    name: "Cerro Negro",
    type: "Adrenalina Volcánica",
    desc: "Deslízate sobre la ceniza negra del volcán más joven y activo de la región.",
    img: "/cerro-negro.jpg",
    location: "León"
  },
  // ... más expediciones
];
```

### Agregar una nueva expedición

Añade un nuevo objeto al array:

```tsx
{
  id: "04",
  name: "Mi Nuevo Destino",
  type: "Mi Categoría",
  desc: "Descripción del lugar",
  img: "/ruta-imagen.jpg",
  location: "Ciudad"
},
```

### Cambiar orden de expediciones

Solo cambia el orden de los objetos en el array. El `id` se mostrará en orden.

---

## 3. CAMBIAR COLORES

Los colores principales están en varios lugares. Aquí están los más importantes:

### Color principal (Amarillo neón)
Busca `#d4ff00` en todo el archivo y reemplázalo.

Alternativas:
- Verde: `#00FF00`
- Rojo: `#FF0000`
- Azul: `#0066FF`
- Rosa: `#FF0099`
- Naranja: `#FF6600`

### Color de fondo oscuro
Busca `#0f110c` y reemplázalo.

Alternativas:
- Negro puro: `#000000`
- Gris oscuro: `#1a1a1a`
- Azul marino: `#001a33`

### Color de texto
Busca `#e0e2d9` y reemplázalo.

Alternativas:
- Blanco: `#ffffff`
- Gris claro: `#cccccc`

---

## 4. CAMBIAR IMÁGENES

### Reemplazar imagen del hero
Busca (línea ~65):
```tsx
<img 
  src="https://images.unsplash.com/photo-1542332213-31f87348057f?auto=format&fit=crop&q=80&w=2000" 
  className="w-full h-full object-cover grayscale opacity-40"
  alt="Montañas de Nicaragua"
/>
```

Reemplaza la URL por otra de Unsplash o tu propio servidor.

### Usar imágenes locales
1. Coloca la imagen en `/public`
2. Usa: `/nombre-imagen.jpg` en lugar de URL completa

Ejemplo:
```tsx
img: "/cerro-negro.jpg",  // Local
// En lugar de:
img: "https://example.com/cerro-negro.jpg",  // URL completa
```

---

## 5. CAMBIAR ESTILOS (TAILWIND)

### Cambiar tamaño de texto
Busca clases como `text-5xl` o `text-xl`:
- `text-sm` = pequeño (14px)
- `text-base` = normal (16px)
- `text-lg` = grande (18px)
- `text-xl` = muy grande (20px)
- `text-2xl` = enorme (24px)
- `text-5xl` = gigante (48px)

### Cambiar espaciado (padding/margin)
Busca clases como `p-12`, `px-6`, `mb-8`:
- `p-4` = padding de 16px en todos lados
- `px-6` = padding horizontal (left+right)
- `py-8` = padding vertical (top+bottom)
- `mt-4` = margin-top
- `mb-8` = margin-bottom

### Cambiar bordes
- `border` = borde de 1px
- `border-2` = borde de 2px
- `border-r` = solo derecha
- `border-t` = solo arriba
- `rounded-sm` = esquinas ligeramente redondeadas
- `rounded-lg` = esquinas muy redondeadas

---

## 6. AGREGAR SECCIONES NUEVAS

### Template básico de sección

```tsx
<section className="py-40 bg-[#0f110c] px-6 md:px-12">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-6xl font-black uppercase italic mb-12">Mi Sección</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      <div className="bg-[#141611] p-8 rounded-sm">
        <h3 className="text-2xl font-black mb-4">Título</h3>
        <p className="text-slate-400">Contenido aquí</p>
      </div>
    </div>
  </div>
</section>
```

Agrégalo en `app/page.tsx` después de una sección existente.

---

## 7. CAMBIAR ENLACES

### Cambiar enlace de WhatsApp
Busca (línea ~250):
```tsx
<a href="https://wa.me/50588880000" className="...">
```

Reemplaza `50588880000` por tu número (código país + número):
```tsx
<a href="https://wa.me/573001234567" className="...">  {/* Colombia */}
<a href="https://wa.me/5492236666666" className="..."> {/* Argentina */}
```

### Cambiar redes sociales
Busca (línea ~260) y reemplaza los href:
```tsx
<div className="w-20 h-20 border border-white/20 hover:border-[#d4ff00] flex items-center justify-center transition-all cursor-pointer">
  <Instagram size={32} />
</div>
```

Envuélvelo en un `<a>`:
```tsx
<a href="https://instagram.com/tuusuario" target="_blank" rel="noopener noreferrer">
  <div className="w-20 h-20 border border-white/20 hover:border-[#d4ff00] flex items-center justify-center transition-all cursor-pointer">
    <Instagram size={32} />
  </div>
</a>
```

---

## 8. CAMBIAR METADATOS

### Título del navegador y SEO
En `app/layout.tsx`, busca:
```tsx
export const metadata: Metadata = {
  title: 'Nómadas Tour - Expediciones en Nicaragua',
  description: 'Tierra Viva: Expediciones auténticas a la Nicaragua más salvaje y real',
}
```

Reemplaza con tus datos:
```tsx
export const metadata: Metadata = {
  title: 'Tu Empresa - Tu Descripción',
  description: 'Descripción corta para buscadores',
}
```

---

## 9. CAMBIAR EL MENÚ MÓVIL

Busca (línea ~300) el menú móvil:
```tsx
<div className="flex flex-col gap-8 text-6xl font-black italic uppercase tracking-tighter">
  <a href="#archivo" onClick={() => setIsMenuOpen(false)}>Archivo</a>
  <a href="#nosotros" onClick={() => setIsMenuOpen(false)}>Misión</a>
  <a href="#contacto" onClick={() => setIsMenuOpen(false)}>Reservar</a>
</div>
```

Cambiar textos de los enlaces.

---

## 10. EJEMPLOS DE COLORES COMPLETOS

### Tema Verde
```
Fondo: #1a4d2e
Acento: #2d6a4f
Texto: #f1f1f1
Primario: #52b788
```

### Tema Azul Marino
```
Fondo: #0a2e4a
Acento: #1679ab
Texto: #e8e8e8
Primario: #00d4ff
```

### Tema Naranja Cálido
```
Fondo: #2d1810
Acento: #d97706
Texto: #f3f4f6
Primario: #ff9500
```

### Para usar un tema completo:
1. Busca y reemplaza `#0f110c` → tu fondo
2. Busca y reemplaza `#d4ff00` → tu acento
3. Busca y reemplaza `#141611` → tu gris
4. Ajusta `text-slate-400` → `text-slate-300` o `text-slate-500` según sea necesario

---

## 11. CREAR UNA VERSIÓN OSCURA/CLARA (BONUS)

Añade esto en `app/page.tsx` después de los imports:

```tsx
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  
  // ... resto del código
```

Luego en el navbar, añade un botón:
```tsx
<button 
  onClick={() => setDarkMode(!darkMode)}
  className="p-2 rounded-sm hover:bg-[#d4ff00] hover:text-black transition-colors"
>
  {darkMode ? <Sun size={24} /> : <Moon size={24} />}
</button>
```

---

## PRÓXIMOS PASOS

1. Lee INSTRUCCIONES.md para entender mejor
2. Guarda los cambios con Ctrl+S
3. Actualiza el navegador (F5) para ver cambios
4. Experimenta sin miedo - puedes deshacer con Ctrl+Z

¡Diviértete personalizando!
