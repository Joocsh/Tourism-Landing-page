# Nómadas Tour - Guía de Instalación en Visual Code

## ¿Qué es este proyecto?

Este es el proyecto **Nómadas Tour**, una página web moderna para una agencia de expediciones en Nicaragua. Incluye:

- Página de inicio con hero section
- 3 expediciones principales (Cerro Negro, Cañón de Somoto, Corn Island)
- Archivo completo de destinos
- Sección "Sobre nosotros"
- Llamada a la acción con WhatsApp
- Diseño responsivo (funciona en móvil y escritorio)

---

## REQUISITOS PREVIOS

Antes de empezar, necesitas instalar dos cosas:

### 1. Node.js (Obligatorio)
**¿Qué es?** Es un entorno que permite ejecutar JavaScript fuera del navegador.

**Cómo instalarlo:**
1. Ve a https://nodejs.org
2. Descarga la versión LTS (recomendada)
3. Ejecuta el instalador y sigue los pasos
4. Al terminar, abre una terminal y escribe: `node --version`
5. Si ves un número de versión, ¡está instalado correctamente!

### 2. Visual Code (Recomendado)
**¿Qué es?** Es el editor de código que usarás para trabajar.

**Cómo instalarlo:**
1. Ve a https://code.visualstudio.com
2. Descarga para tu sistema operativo
3. Ejecuta el instalador y sigue los pasos

---

## PASOS DE INSTALACIÓN

### PASO 1: Abre la carpeta del proyecto en Visual Code

1. Abre Visual Code
2. Ve a: `File → Open Folder`
3. Selecciona la carpeta del proyecto `nomadas-tour`
4. Espera a que cargue (verás archivos en el lado izquierdo)

### PASO 2: Abre la terminal en Visual Code

**Opción 1 (Atajo teclado - más rápido):**
- En Windows/Linux: Presiona `Ctrl + Backtick` (backtick es ``)
- En Mac: Presiona `Cmd + Backtick`

**Opción 2 (Menú):**
- Ve a: `Terminal → New Terminal`

Verás una ventana negra en la parte inferior de Visual Code.

### PASO 3: Instala las dependencias

En la terminal, escribe este comando y presiona Enter:

```bash
npm install
```

Esto descargará todos los paquetes necesarios:
- React (librería de UI)
- Next.js (framework web)
- Tailwind CSS (estilos)
- Lucide React (iconos)

**Esto puede tardar 2-5 minutos.** Espera a que termine (verás un mensaje que dice algo como "added X packages").

### PASO 4: Inicia el servidor de desarrollo

En la misma terminal, escribe:

```bash
npm run dev
```

Verás algo como:
```
▲ Next.js 16.0.10
- Local:        http://localhost:3000
- Environments: .env.local
```

**¡Esto significa que el servidor está funcionando!**

### PASO 5: Abre en el navegador

Abre tu navegador favorito (Chrome, Firefox, Edge, Safari) y ve a:

```
http://localhost:3000
```

¡Deberías ver la página de Nómadas Tour cargada!

---

## ESTRUCTURA DEL PROYECTO

Aquí está lo que contiene cada carpeta:

```
nomadas-tour/
├── app/
│   ├── page.tsx          ← La página principal (donde está todo)
│   ├── layout.tsx        ← La estructura base HTML
│   └── globals.css       ← Estilos globales
├── public/
│   ├── cerro-negro.jpg   ← Imagen del volcán
│   ├── canon-somoto.jpg  ← Imagen del cañón
│   └── corn-island.jpg   ← Imagen de la isla
├── package.json          ← Lista de dependencias
├── tsconfig.json         ← Configuración de TypeScript
├── tailwind.config.js    ← Configuración de Tailwind CSS
├── postcss.config.js     ← Configuración de PostCSS
└── next.config.js        ← Configuración de Next.js
```

---

## COMANDOS ÚTILES

### Iniciar desarrollo (lo usarás más)
```bash
npm run dev
```
Accede a `http://localhost:3000`

### Construir para producción
```bash
npm run build
```
Crea una versión optimizada del proyecto.

### Iniciar servidor de producción
```bash
npm start
```
Ejecuta la versión compilada.

### Verificar errores de código
```bash
npm run lint
```
Busca problemas en el código.

---

## EDITAR EL PROYECTO

### Cambiar el contenido

Abre `app/page.tsx` en Visual Code. Encontrarás:

- **Línea 10-30:** Los datos de las 3 expediciones
- **Línea 35-42:** Los destinos del archivo
- **Línea 60-80:** El texto del hero
- Busca cualquier texto que quieras cambiar y edítalo

**Después de guardar (Ctrl+S), la página se actualiza automáticamente en el navegador.**

### Cambiar los colores

Los colores están en `app/page.tsx`:
- `bg-[#0f110c]` = Negro oscuro de fondo
- `bg-[#d4ff00]` = Amarillo neón
- `bg-[#141611]` = Gris oscuro

Cámbialos por otros códigos de color (ej: `#FF6B6B`, `#4ECDC4`).

### Cambiar las imágenes

En `app/page.tsx`, en la sección de expediciones (líneas 15-30), cambia las URLs de las imágenes:

```tsx
img: "/cerro-negro.jpg",  // Aquí va la ruta de la imagen
```

---

## SOLUCIÓN DE PROBLEMAS

### Error: "npm: command not found"
**Problema:** Node.js no está instalado o no está en el PATH.

**Solución:**
1. Instala Node.js desde https://nodejs.org
2. Reinicia Visual Code
3. Abre una nueva terminal

### Error: "EADDRINUSE: address already in use"
**Problema:** El puerto 3000 ya está siendo usado.

**Solución:**
1. En la terminal, escribe: `npm run dev -- -p 3001`
2. Abre `http://localhost:3001` en el navegador

### Las imágenes no se cargan
**Problema:** Las rutas de las imágenes no son correctas.

**Solución:**
1. Verifica que los archivos `.jpg` existan en `/public`
2. En `app/page.tsx`, las rutas deben ser: `/cerro-negro.jpg`, `/canon-somoto.jpg`, `/corn-island.jpg`

### La página no se actualiza automáticamente
**Problema:** Fast Refresh no está funcionando.

**Solución:**
1. Presiona Ctrl+Shift+P en Visual Code
2. Escribe "reload window"
3. Presiona Enter

### El servidor no inicia en absoluto
**Problema:** Faltan dependencias o hay conflicto de versiones.

**Solución:**
```bash
# Elimina las dependencias
rm -rf node_modules

# Borra el caché
npm cache clean --force

# Instala de nuevo
npm install

# Inicia el servidor
npm run dev
```

---

## PERSONALIZACIÓN

### Cambiar el nombre del sitio
Ve a `app/layout.tsx` y busca:
```tsx
title: 'Nómadas Tour - Expediciones en Nicaragua',
```

### Cambiar descripciones
En `app/page.tsx`, busca el array `expeditions` (línea 15) y cambia los textos.

### Agregar nuevos destinos
En `app/page.tsx`, busca el array `fullArchive` (línea 35) y agrega más objetos:
```tsx
{ name: "Tu Destino", tag: "Tu Categoría" },
```

---

## CREAR UN REPOSITORIO EN GITHUB (OPCIONAL)

Si quieres versionar tu código:

1. Crea una cuenta en https://github.com (gratis)
2. Crea un nuevo repositorio llamado `nomadas-tour`
3. En Visual Code, abre la terminal y ejecuta:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/TU_USUARIO/nomadas-tour.git
git branch -M main
git push -u origin main
```

---

## DESPLEGAR EN VERCEL (OPTIONAL)

Para que el sitio esté disponible en internet:

1. Ve a https://vercel.com
2. Haz clic en "Sign up" (gratis)
3. Conecta tu cuenta de GitHub
4. Selecciona el repositorio `nomadas-tour`
5. Haz clic en "Deploy"

¡En pocos segundos tu sitio estará disponible en una URL pública!

---

## AYUDA ADICIONAL

- **Documentación de Next.js:** https://nextjs.org/docs
- **Documentación de React:** https://react.dev
- **Documentación de Tailwind:** https://tailwindcss.com
- **Iconos disponibles:** https://lucide.dev

---

## RESUMEN RÁPIDO

```bash
# 1. Abre la carpeta en VS Code

# 2. Abre terminal: Ctrl + Backtick

# 3. Instala dependencias
npm install

# 4. Inicia el servidor
npm run dev

# 5. Abre http://localhost:3000 en el navegador

# 6. ¡Listo! Edita app/page.tsx y verás los cambios en tiempo real
```

---

¡Listo! Ahora tienes Nómadas Tour ejecutándose localmente. ¡Que disfrutes explorando Nicaragua virtualmente!
