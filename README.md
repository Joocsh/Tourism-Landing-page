# Nómadas Tour - Proyecto Next.js

**Tu sitio web de expediciones en Nicaragua está listo para ejecutarse localmente en Visual Code.**

## ¿Qué es esto?

Este es el proyecto completo de **Nómadas Tour** convertido de una aplicación React simple a un proyecto **Next.js 16 profesional** que funciona en tu computadora.

### Características incluidas:

- ✅ Página hero con imagen de fondo
- ✅ 3 expediciones principales (Cerro Negro, Cañón Somoto, Corn Island)
- ✅ Archivo de 7 destinos adicionales
- ✅ Sección "Sobre nosotros"
- ✅ CTA con WhatsApp integrado
- ✅ Redes sociales (Instagram, Facebook)
- ✅ Menú responsivo móvil
- ✅ 3 imágenes profesionales pre-generadas
- ✅ Diseño moderno con Tailwind CSS
- ✅ Completamente personalizable

## Inicio rápido (3 pasos)

### 1. Instala dependencias
```bash
npm install
```

### 2. Inicia el servidor
```bash
npm run dev
```

### 3. Abre en navegador
```
http://localhost:3000
```

**¡Eso es todo!** El sitio ya está corriendo.

## Archivos de ayuda incluidos

Lee estos archivos en orden según tu necesidad:

| Archivo | Tiempo | Para quién |
|---------|--------|-----------|
| **COMIENZA_AQUI.txt** | 5 min | Todos (empieza aquí) |
| **QUICK_START.txt** | 5 min | Los que tienen prisa |
| **INSTRUCCIONES.md** | 20 min | Quieren aprender bien |
| **PERSONALIZACIONES.md** | 15 min | Quieren personalizar ahora |
| **COMANDOS.txt** | 10 min | Referencia de comandos |
| **TECNOLOGIA.md** | 30 min | Gente avanzada |
| **RESUMEN_PROYECTO.txt** | 5 min | Resumen completo |

## Dónde editar

**app/page.tsx** - Aquí está TODO el código de la página.

- Línea 15-30: Datos de las 3 expediciones
- Línea 35-42: Destinos del archivo
- Línea 60: Logo/nombre
- Línea 75: Título hero
- Línea 85: Descripción del hero
- Línea 250: WhatsApp
- Línea 300: Menú móvil

## Cambios más comunes

### Cambiar el nombre
Busca "Nómadas" en `app/page.tsx` línea 60 y reemplaza.

### Cambiar color principal
Busca `#d4ff00` (amarillo neón) y reemplaza por otro color:
- Rojo: `#FF0000`
- Verde: `#00FF00`
- Azul: `#0066FF`

### Cambiar número WhatsApp
En `app/page.tsx` línea 250, busca `50588880000` y reemplaza por tu número.

### Agregar nuevo destino
Copia un objeto del array `expeditions` (línea 15) y adapta los datos.

### Cambiar imágenes
Reemplaza las rutas `/cerro-negro.jpg`, `/canon-somoto.jpg`, `/corn-island.jpg` en el array de expediciones.

## Stack tecnológico

- **Framework**: Next.js 16
- **React**: 19.2.0
- **Estilos**: Tailwind CSS 4
- **Iconos**: Lucide React
- **Lenguaje**: TypeScript
- **Build**: npm

## Comandos disponibles

```bash
npm run dev      # Inicia servidor de desarrollo (RECOMENDADO)
npm run build    # Compila para producción
npm start        # Ejecuta versión compilada
npm run lint     # Verifica errores de código
```

## Desplegar en internet

### Con Vercel (recomendado - gratis):
1. Sube a GitHub
2. Conecta en vercel.com
3. Auto-deploy en cada push

### Con Netlify:
1. Sube a GitHub
2. Conecta en netlify.com
3. Auto-deploy

## Requisitos previos

- **Node.js 18+** - [Descargar](https://nodejs.org)
- **Visual Code** - [Descargar](https://code.visualstudio.com)
- **npm** - Incluido con Node.js

## Estructura del proyecto

```
nomadas-tour/
├── app/
│   ├── page.tsx              ← Tu página principal
│   ├── layout.tsx            ← HTML base
│   └── globals.css           ← Estilos Tailwind
├── public/
│   ├── cerro-negro.jpg       ← Imagen 1
│   ├── canon-somoto.jpg      ← Imagen 2
│   └── corn-island.jpg       ← Imagen 3
├── package.json              ← Dependencias
├── tsconfig.json             ← Config TypeScript
├── next.config.js            ← Config Next.js
└── tailwind.config.js        ← Config Tailwind
```

## Solución de problemas

### "npm: command not found"
Instala Node.js desde https://nodejs.org

### "Port 3000 is already in use"
Usa otro puerto: `npm run dev -- -p 3001`

### Las imágenes no se cargan
Verifica que existan en `/public` con los nombres correctos

### Cambios no se ven
Guarda (Ctrl+S) y recarga el navegador (F5)

## Personalización avanzada

Para más detalles sobre personalizaciones, lee **PERSONALIZACIONES.md**.

Para referencia técnica, lee **TECNOLOGIA.md**.

## Recursos útiles

- [Next.js Docs](https://nextjs.org)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)

## Próximos pasos

1. Lee **COMIENZA_AQUI.txt** (si no lo has hecho)
2. Ejecuta `npm install && npm run dev`
3. Abre http://localhost:3000
4. Personaliza según necesites
5. ¡Comparte tu sitio!

## Soporte

Si tienes problemas:
1. Revisa los archivos de ayuda incluidos
2. Verifica que Node.js esté instalado correctamente
3. Intenta: `rm -rf node_modules && npm install`
4. Busca en Google el mensaje de error

---

**¡Listo para comenzar!** Lee COMIENZA_AQUI.txt para los próximos pasos. 🚀
