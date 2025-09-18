[English version](README.md)

# Tony Bolaño - Sitio Web Personal y CV

Una web personal moderna, bilingüe y accesible construida con [Eleventy (11ty)](https://11ty.dev) y desplegada en GitHub Pages. Incluye una sección completa de currículum, portafolio de proyectos y capacidades de blog.

## 🌟 Funcionalidades

### Funcionalidad Principal
- **🌍 Soporte Bilingüe**: Traducciones completas en inglés y español
- **🌙 Tema Claro/Oscuro**: Detección automática del sistema con alternador manual
- **📱 Completamente Responsive**: Enfoque mobile-first
- **♿ Enfocado en Accesibilidad**: Cumple WCAG 2.1 AA
- **⚡ Alto Rendimiento**: Optimizado para velocidad y SEO
- **📄 CV Integrado**: Currículum profesional con descarga PDF

### Características Técnicas
- **Generación de Sitio Estático**: Construido con Eleventy (11ty)
- **CSS Moderno**: Custom properties, Grid, Flexbox
- **Mejora Progresiva**: Funciona sin JavaScript
- **Datos Estructurados**: JSON-LD para mejor SEO
- **GitHub Pages**: Despliegue automatizado

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js 18+ (recomendado)
- npm o yarn
- Git

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tonybolanyo/tonybolanyo.github.io.git
   cd tonybolanyo.github.io
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Ver el sitio**
   Abre [http://localhost:8080](http://localhost:8080) en tu navegador

### Comandos de Compilación

```bash
# Desarrollo con recarga en vivo
npm run dev

# Compilación de producción
npm run build:production

# Limpiar directorio de compilación
npm run clean

# Debug Eleventy
npm run debug
```

## 📁 Estructura del Proyecto

```
tonybolanyo.github.io/
├── src/                          # Archivos fuente
│   ├── _data/                    # Archivos de datos globales
│   │   ├── author.json          # Información personal (bilingüe)
│   │   ├── cv.json              # Datos del CV (bilingüe)
│   │   ├── navigation.json       # Navegación del sitio
│   │   └── site.json            # Configuración del sitio
│   ├── _includes/               # Plantillas y layouts
│   │   ├── layouts/
│   │   │   ├── base.njk        # Plantilla HTML base
│   │   │   └── cv.njk          # Layout específico del CV
│   │   ├── partials/
│   │   │   ├── header.njk      # Cabecera del sitio
│   │   │   └── footer.njk      # Pie del sitio
│   │   └── components/         # Componentes reutilizables
│   ├── assets/                  # Assets estáticos
│   │   ├── css/
│   │   │   └── main.css        # Hoja de estilos principal
│   │   ├── js/
│   │   │   └── main.js         # Funcionalidad JavaScript
│   │   └── images/             # Imágenes y gráficos
│   ├── pages/                   # Contenido de páginas
│   │   ├── index.md            # Página de inicio (Inglés)
│   │   ├── cv/                 # Sección CV
│   │   ├── projects.md         # Página de proyectos
│   │   ├── contact.md          # Página de contacto
│   │   └── es/                 # Páginas en español
│   │       ├── index.md        # Página de inicio (Español)
│   │       ├── cv/             # Sección CV (Español)
│   │       ├── proyectos.md    # Proyectos (Español)
│   │       └── contacto.md     # Contacto (Español)
│   └── robots.txt              # Archivo robots para SEO
├── .github/
│   └── workflows/
│       └── deploy.yml          # Despliegue GitHub Actions
├── .eleventy.js                # Configuración de Eleventy
├── package.json                # Dependencias y scripts
├── CNAME                       # Configuración dominio personalizado
└── README.md                   # Este archivo
```

## 🎨 Personalización

### Actualizar Información Personal

1. **Información Básica**: Edita `src/_data/author.json`
2. **Contenido del CV**: Edita `src/_data/cv.json`
3. **Configuración del Sitio**: Edita `src/_data/site.json`
4. **Navegación**: Edita `src/_data/navigation.json`

### Añadir Nuevo Contenido

#### Nueva Página
1. Crea archivo markdown en `src/pages/`
2. Añade frontmatter con layout y metadatos
3. Actualiza navegación en `src/_data/navigation.json`

#### Nuevo Idioma
1. Añade datos de idioma a todos los archivos JSON en `src/_data/`
2. Crea estructura de páginas correspondiente en `src/pages/[idioma]/`
3. Actualiza el selector de idioma en la plantilla del header

### Estilos

El sitio usa propiedades CSS personalizadas para tematización fácil:

```css
:root {
  --color-primary: #2563eb;
  --color-text: #1f2937;
  --color-background: #ffffff;
  /* ... más variables */
}

[data-theme="dark"] {
  --color-text: #f9fafb;
  --color-background: #111827;
  /* ... sobrescrituras tema oscuro */
}
```

## 🚀 Despliegue

### GitHub Pages (Recomendado)

1. **Configuración del Repositorio**
   - Nombre del repositorio: `[usuario].github.io`
   - Habilita GitHub Pages en configuración del repositorio
   - Establece fuente como "GitHub Actions"

2. **Dominio Personalizado** (Opcional)
   - Actualiza archivo `CNAME` con tu dominio
   - Configura DNS para apuntar a GitHub Pages

3. **Despliegue Automático**
   - Push a rama `main` activa el despliegue
   - GitHub Actions compila y despliega automáticamente

### Despliegue Manual

```bash
# Compilar para producción
npm run build:production

# Despliega el directorio _site a tu proveedor de hosting
```

## 🔧 Configuración

### Variables de Entorno

Crea archivo `.env` para desarrollo local:

```env
ELEVENTY_ENV=development
SITE_URL=http://localhost:8080
```

### GitHub Actions

El flujo de trabajo de despliegue en `.github/workflows/deploy.yml` maneja:
- Configuración de Node.js e instalación de dependencias
- Generación de compilación de producción  
- Despliegue a GitHub Pages

## 📊 Rendimiento

Este sitio está optimizado para rendimiento:

- **Puntuación Lighthouse**: 100/100/100/100 (Rendimiento/Accesibilidad/Mejores Prácticas/SEO)
- **First Contentful Paint**: < 1.5s
- **Cumulative Layout Shift**: 0
- **Total Blocking Time**: < 100ms

### Características de Optimización
- Minificación de CSS y JavaScript
- Optimización de imágenes y carga diferida
- CSS crítico inlineado
- Headers de caché eficientes

## ♿ Accesibilidad

El sitio cumple estándares WCAG 2.1 AA:

- Estructura HTML semántica
- Soporte de navegación por teclado
- Compatibilidad con lectores de pantalla
- Cumplimiento de contraste de color
- Gestión de foco
- Texto alternativo para imágenes

## 🌐 Compatibilidad de Navegadores

- Chrome/Edge 88+
- Firefox 78+
- Safari 14+
- Navegadores móviles con soporte ES2017

## 📝 Licencia

Licencia MIT - siéntete libre de usar esto como plantilla para tu propio sitio.

## 🤝 Contribuir

Este es un sitio web personal, pero las sugerencias y mejoras son bienvenidas:

1. Haz fork del repositorio
2. Crea una rama de funcionalidad
3. Haz tus cambios
4. Envía un pull request

## 📞 Contacto

- **Email**: tony@tonygb.com
- **LinkedIn**: [linkedin.com/in/tonybolanyo](https://linkedin.com/in/tonybolanyo)
- **GitHub**: [@tonybolanyo](https://github.com/tonybolanyo)
- **Sitio Web**: [tonygb.com](https://tonygb.com)

---

**Construido con ❤️ usando Eleventy, estándares web modernos y accesibilidad en mente.**