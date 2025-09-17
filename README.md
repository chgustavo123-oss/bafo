# 📄 Product Requirements Document (PRD)
## Sitio Web BAFO

---

## 1. Resumen Ejecutivo
Breve introducción al proyecto:  
El sitio web busca dar presencia digital al BAFO, difundir actividades culturales, promocionar eventos y fortalecer la identidad del grupo frente a la comunidad y potenciales auspiciadores.

---

## 2. Objetivos del Proyecto
- **Primarios:** Difusión de actividades, identidad digital, facilitar comunicación con la comunidad.  
- **Secundarios:** Repositorio de fotos/videos, venta de entradas y apoyo a la autogestión.  
- **Indicadores de éxito:** visitas al sitio, contactos recibidos, asistencia a eventos.

---

## 3. Usuarios y Audiencia
- **Visitantes:** buscan información sobre eventos, fotos, historia.  
- **Integrantes del BAFO:** acceso a contenidos internos o documentación.  
- **Patrocinadores:** información clara sobre impacto cultural y contacto.

---

## 4. Alcance del Producto
### Secciones principales:
- **Home** (hero, bienvenida, próximas actividades)  
- **Quiénes Somos** (historia, misión, integrantes)  
- **Eventos** (calendario, noticias, entradas)  
- **Galería** (fotos, videos)  
- **Apóyanos** (donaciones, auspicios, contacto)  
- **Contacto** (formulario, redes sociales)  

*(Definir qué entra en la primera versión y qué puede quedar en versiones futuras).*

---

## 5. Requerimientos Funcionales
- Mostrar calendario de eventos.  
- Integración con redes sociales.  
- Formulario de contacto que llegue a correo oficial.  
- Diseño responsive (celular primero).  
- Galería multimedia optimizada.  

---

## 6. Requerimientos No Funcionales
- Velocidad de carga (optimización de imágenes).  
- Accesibilidad (textos alternativos, contraste, tipografía clara).  
- Seguridad básica (HTTPS, validación de formularios).  
- Mantenimiento simple por parte de integrantes del BAFO.

---

## 7. Contenido y Recursos
- Textos (historia, misión, descripciones de eventos).  
- Fotos y videos de presentaciones.  
- Logos, colores y elementos gráficos del BAFO.  
- Responsables: ¿quién redacta y quién provee fotos/videos?

---

## 8. Tecnología y Stack
- Opción 1: HTML, CSS, JS (estático, ligero).  
- Opción 2: Framework moderno (React, Astro, etc.) si se requiere actualización frecuente.  
- Hosting: GitHub Pages / Netlify / dominio propio.  

---

## 9. Identidad Visual & Design System

### Principios
- **Coherencia:** mantener un set de variables de diseño centralizadas para todo el sitio.  
- **Dualidad de marca:** se usarán dos modos según contexto de uso:  
  - **Modo Diurno (rojo/blanco):** identidad institucional, uso formal y claro.  
  - **Modo Nocturno (azul/negro):** identidad digital, uso moderno y enfocado en pantallas.  
- **Semántica antes que forma:** los estilos se nombrarán de manera descriptiva (ej. “primario”, “superficie”) y no con valores absolutos.  
- **Escalabilidad:** tipografía fluida, espaciado modular y componentes reutilizables.  

### Colores
- **Diurno:** Fondo blanco, texto negro, primario rojo BAFO (#E30613).  
- **Nocturno:** Fondo negro/gris carbón, texto claro, primario azul BAFO (#00AEEF).  
- Secundarios: grises neutros, acentos en rojo/azul según el modo.  

### Tipografía
- **Titulares:** Sans Serif geométrica y bold (ej. Montserrat, Poppins).  
- **Texto corrido:** Sans Serif legible (ej. Outfit, Open Sans, Lato).  
- **Jerarquía:** desde H1 (portada/hero) hasta H4 (subsecciones), con escala modular clara.  

### Componentes clave
- **Botones:** grandes (mínimo 44×44px), con contraste fuerte y estados visibles (hover, focus, active).  
- **Cards:** superficies con sombra sutil, esquinas redondeadas, imagen con texto descriptivo.  
- **Formularios:** campos con etiquetas claras, mensajes de error visibles y accesibles, opción de autocompletado.  
- **Toggle de tema:** botón accesible para cambiar entre modo diurno y nocturno, recordando la preferencia del usuario.  

---

## 10. Accesibilidad e Inclusividad

### Contraste y color
- Cumplir **WCAG 2.2 nivel AA**:  
  - Texto normal con contraste mínimo 4.5:1.  
  - Texto grande e íconos con contraste mínimo 3:1.  
- No usar color como único canal informativo (añadir texto, icono o patrón).  
- Estados interactivos siempre visibles con cambios múltiples (ej. color + subrayado).  

### Navegación con teclado
- Todo elemento interactivo debe poder usarse con Tab y Enter/Espacio.  
- Enlaces “Saltar al contenido” para accesibilidad al inicio de cada página.  
- Mantener indicadores de foco visibles en todos los navegadores.  

### Lectores de pantalla y semántica
- Estructura jerárquica de encabezados (H1 único por página).  
- Uso de landmarks semánticos: header, nav, main, footer.  
- Texto alternativo en imágenes y subtítulos/transcripciones en videos.  
- Formularios con etiquetas asociadas y mensajes de error accesibles.  

### Movimiento y animaciones
- Respetar la preferencia del usuario (`prefers-reduced-motion`).  
- Evitar animaciones bruscas o parallax excesivo.  
- Mantener scroll y transiciones suaves pero opcionales.  

### Formularios inclusivos
- Lenguaje claro e inclusivo en todos los campos.  
- Campos de nombre flexibles (un solo campo si es posible).  
- Género y pronombres como campos opcionales con opción “Prefiero no responder”.  
- Mensajes de error específicos y no culpabilizantes.  

### Internacionalización
- Sitio con atributo `lang="es"`, preparado para multilenguaje futuro.  
- Fechas y formatos adaptados al contexto local.  
- Posibilidad de traducir textos alternativos y descripciones.  

### Buenas prácticas de interacción
- Tamaño mínimo táctil de 44×44px en botones y enlaces.  
- No imponer límites de tiempo en formularios o procesos críticos.  
- Evitar contenidos que dependan exclusivamente de audio o video.  

### Rendimiento accesible
- Imágenes optimizadas y con alternativas de texto.  
- Fuentes web con carga rápida y buena legibilidad.  
- Páginas funcionales incluso con JavaScript limitado.  

### Validación
- Revisar con herramientas como Lighthouse, Axe y WAVE.  
- Pruebas de navegación solo con teclado.  
- Pruebas con lectores de pantalla (NVDA, VoiceOver).  
- Validar contraste y accesibilidad de todos los componentes.  

---

## 11. Ejemplos de aplicación de identidad

- **Header:** Logo rojo sobre blanco en modo diurno, logo azul sobre negro en modo nocturno.  
- **Hero:** Variante roja y clara en diurno; azul con fondo oscuro en nocturno.  
- **Eventos:** Cards con imágenes optimizadas, descripciones claras y botones accesibles.  
- **Galería:** Navegable con teclado, textos alternativos, opción de ampliar imágenes.  

---

## 12. Mantenimiento del Design System
- Documentar todas las decisiones de diseño y accesibilidad.  
- Revisar periódicamente el contraste y la inclusividad.  
- Incorporar feedback de integrantes y usuarios externos.  
- Mantener un archivo de referencia con tokens y componentes aprobados.  

