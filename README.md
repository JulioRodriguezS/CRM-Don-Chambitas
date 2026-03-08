# Señor Chambitas 🔧

<div align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <br><br>
  <p><strong>El hub de oficios de confianza de tu vecindario</strong></p>
</div>

---

## 📖 Sobre el Proyecto

**Señor Chambitas** es una landing page premium (estilo Dark Luxury) diseñada para conectar a maestros de oficios locales (plomeros, electricistas, albañiles, etc.) con los vecinos que requieren sus servicios. 

La página está construida con tecnologías web puras (Vanilla) enfocadas en el rendimiento, accesibilidad y una experiencia visual inmersiva mediante animaciones y efectos 3D.

---

## 🚀 Características Principales

- **Diseño Dark Luxury**: Interfaz moderna, oscura y elegante.
- **Responsivo**: Se adapta a móviles, tablets y monitores grandes sin perder calidad estructural mediante Mobile-First.
- **Animaciones Avanzadas**: Sistema de partículas dinámicas, flip-cards 3D interactivos y un efecto *ScrollReveal* inmersivo.
- **Micro-interacciones**: Hover states, glows pulsantes y contadores numéricos en tiempo real para las estadísticas.
- **Formulario Integrado**: Funcionalidad preparada para redirigir mensajes directamente a WhatsApp.

---

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica de las distintas secciones.
- **CSS3 (Vanilla)**: Variables CSS para la paleta de colores centralizada, Flexbox/Grid para layouts, transiciones y animaciones `@keyframes`.
- **JavaScript (ES6)**: Lógica de UI interactiva (menú móvil, scroll suave, validación de formularios y contadores dinámicos). **Sin dependencias ni librerías externas**.

---

## ⚙️ Instalación y Uso Local

Dado que es un proyecto frontend estático puro, la instalación y ejecución local es directa:

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/tu-repositorio.git
   ```
2. **Navega a la carpeta del proyecto**
   ```bash
   cd tu-repositorio
   ```
3. **Abre el proyecto**
   Simplemente haz doble clic sobre el archivo `index.html` para abrirlo en tu navegador favorito, o utiliza extensiones como **Live Server** en VS Code para tener entorno de desarrollo con recarga automática.

---

## 🎨 Paleta de Colores

| Token CSS          | Valor     | Uso                        |
|--------------------|-----------|----------------------------|
| `--primary-500`    | `#3B82F6` | Color base principal       |
| `--primary-400`    | `#60A5FA` | Hover states, textos accent|
| `--primary-700`    | `#1D4ED8` | Gradientes profundos       |
| `--bg-primary`     | `#000000` | Fondo principal            |
| `--bg-secondary`   | `#09090B` | Fondo de secciones alternas|
| `--text-primary`   | `#FFFFFF` | Textos principales         |
| `--text-tertiary`  | `#A1A1AA` | Textos secundarios         |

---

## 📁 Estructura del Proyecto

```text
/
├── index.html          # Estructura semántica completa
├── styles.css          # Estilos core, tokens y media queries
├── script.js           # Lógica interactiva de las animaciones
├── README.md           # Documentación del proyecto (este archivo)
└── images/             # Carpeta de recursos gráficos 
    ├── logo.png            
    ├── hero_visual.png     
    └── service_*.png       # (Archivos a gestionar manualmente)
```

---

## 🖼️ Gestión de Imágenes e Íconos

Las tarjetas de los servicios utilizan un contenedor con la clase `.service-card-front`. Para añadir imágenes fotográficas en lugar de gráficos vectoriales:

1. Guarda las fotografías en `/images/`.
2. En `index.html`, ubica el servicio y reemplaza el contenedor `<div class="service-svg-bg">` por:
   ```html
   <img src="images/service_1.png" alt="Albañilería" class="service-image">
   ```
3. El frontend está listo. Los estilos en `styles.css` garantizan que la imagen ocupe todo el marco (`object-fit: cover`) de manera fluida y se amplíe al *hover* (`scale: 1.06`).

---

## ✨ Funciones JavaScript Clave

- `initParticles()`: Despliega 50 partículas de luz ambiental dinámica manipulando el DOM y calculando posicionamiento en CSS.
- `initNavbar()`: Control del *sticky header*, detección del scroll global, y toggle del menú hamburguesa para versión móvil.
- `initCounters()`: Genera el incremento progresivo simulado al revelar los números estadísticos del *Hero*.
- `initFlipCards()`: Activa los giros 3D bidireccionales en las tarjetas de servicios (respondiendo a interacciones táctiles en dispositivos móviles y mousehover en escritorios).

---

## 🔧 Personalización

### Modificar Números de Contacto (WhatsApp)
En `index.html`, podrás vincular el formulario con tu WhatsApp. Busca `https://wa.me/` y personaliza tu enlace con este formato:
```text
https://wa.me/521XXXXXXXXXX?text=Hola%20Equipo%20Señor%20Chambitas...
```

---

## 🤝 Contribuyendo

¡Las sugerencias y contribuciones son siempre bienvenidas! Para contribuir:

1. Haz un **Fork** de este repositorio.
2. Crea una rama para tu característica o corrección: `git checkout -b feature/MiNuevaCaracteristica`
3. Haz Commit de tus cambios: `git commit -m 'Añadí X característica increíble'`
4. Sube la rama temporal: `git push origin feature/MiNuevaCaracteristica`
5. Abre un **Pull Request** para revisión.

---

## 📄 Licencia

© 2026 Señor Chambitas. Todos los derechos reservados.  
Construido cuidadosamente para las familias y los prestadores de oficio de nuestra comunidad 🇲🇽.
