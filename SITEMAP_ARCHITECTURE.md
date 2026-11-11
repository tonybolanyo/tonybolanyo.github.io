# Arquitectura de Sitemaps - tonygb.com

## 📋 Resumen

Tu sitio ahora usa un **sitemap index** que referencia dos sitemaps independientes:

```
tonygb.com/sitemap_index.xml (principal - referencia ambos)
├── tonygb.com/sitemap.xml (página principal + CV + Proyectos)
└── tonygb.com/cancionero/sitemap.xml (todas las canciones)
```

Este es el estándar de Google y permite que cada repositorio genere su propio sitemap de forma independiente.

---

## 🏗️ Estructura

### 1. **Sitemap Index** (`sitemap_index.xml`)
- **Ubicación:** `tonygb.com/sitemap_index.xml`
- **Generado por:** Eleventy (archivo `src/sitemap-index.njk`)
- **Contiene:** Referencias a los dos sitemaps
- **Frecuencia:** Se regenera con cada build del sitio principal

```xml
<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>https://tonygb.com/sitemap.xml</loc>
  </sitemap>
  <sitemap>
    <loc>https://tonygb.com/cancionero/sitemap.xml</loc>
  </sitemap>
</sitemapindex>
```

### 2. **Sitemap Principal** (`sitemap.xml`)
- **Ubicación:** `tonygb.com/sitemap.xml`
- **Generado por:** Eleventy (archivo `src/sitemap.njk`)
- **Contiene:** Página principal, CV, Proyectos, Contacto (en EN y ES)
- **URLs en el índice:** ~10 URLs
- **Prioridades:**
  - Página principal: 1.0
  - CV: 0.9
  - Proyectos: 0.8
  - Contacto: 0.7

### 3. **Sitemap Cancionero** (`sitemap.xml` dentro de `/cancionero`)
- **Ubicación:** `tonygb.com/cancionero/sitemap.xml`
- **Generado por:** Node.js script (`scripts/generate-sitemap.mjs` en repo cancionero)
- **Contiene:** Página principal del cancionero + todas las canciones publicadas
- **URLs en el índice:** ~36 URLs (1 página principal + 35 canciones)
- **Prioridades:**
  - Página principal: 0.9
  - Cada canción: 0.8
- **Pattern de URLs:** `https://tonygb.com/cancionero/song/{id}`

---

## 🔄 Flujo de Generación

### En el Repo Principal (tonybolanyo.github.io)

```
npm run build
  └─> eleventy
      ├─> Genera sitemap.xml (colecciones de Eleventy)
      ├─> Genera sitemap_index.xml (archivo estático)
      └─> Copia robots.txt
  └─> node scripts/generate-seo-files.js
      └─> Genera robots.txt con referencia a sitemap_index.xml
```

### En el Repo Cancionero (cancionero)

```
npm run build
  └─> npm run generate-version
  └─> npm run generate-catalog
  └─> vite build (compilar React)
  └─> npm run generate-sitemap
      └─> Genera sitemap.xml leyendo /songs/*.md
```

---

## 📝 robots.txt

Ambos repositorios tienen un `robots.txt` que apunta a sus respectivos sitemaps:

### Repo Principal
```
Sitemap: https://tonygb.com/sitemap_index.xml
```

### Repo Cancionero
```
Sitemap: https://tonygb.com/cancionero/sitemap.xml
```

---

## 🔍 Búsqueda en Google

### Enviar a Search Console

1. **Sitemap Index (principal):**
   - Ir a Google Search Console
   - Property: tonygb.com
   - Sitemaps
   - Agregar sitemap: `https://tonygb.com/sitemap_index.xml`
   - Google rastreará automáticamente todos los sitemaps referenciados

2. **Sitemap Cancionero (opcional):**
   - También puedes agregar directamente: `https://tonygb.com/cancionero/sitemap.xml`
   - Pero no es necesario si ya está referenciado en el índice

### URLs Indexadas
Google verá automáticamente todas las URLs de ambos sitemaps cuando procese el índice.

---

## 🛠️ Mantenimiento

### Cuando actualizas canciones (cancionero repo):
1. Haces push a la rama principal
2. GitHub Actions ejecuta el workflow de deploy
3. El script `generate-sitemap.mjs` se ejecuta
4. El nuevo `sitemap.xml` se publica en `/cancionero/sitemap.xml`
5. Google lo rasstreará en su próximo crawl

### Cuando actualizas el sitio principal (este repo):
1. Haces push a la rama principal
2. El build de Eleventy genera `sitemap_index.xml` y `sitemap.xml`
3. El script SEO genera `robots.txt`
4. Google rasstreará el índice actualizado

---

## 📊 Datos en el Sitemap Cancionero

Cada canción extrae:
- **id:** De los metadatos YAML (ej: `agua-que-no-se-puede-evitar`)
- **title:** Del frontmatter YAML
- **status:** Solo incluye si `status: published`
- **updatedAt:** Usa `updatedAt` del frontmatter o timestamp del archivo
- **lastmod:** Fecha de última modificación

Ejemplo de canción incluida:
```xml
<url>
  <loc>tonygb.com/cancionero/song/agua-que-no-se-puede-evitar</loc>
  <lastmod>2026-11-01</lastmod>
  <priority>0.8</priority>
  <changefreq>monthly</changefreq>
</url>
```

---

## ✅ Validación

Para validar que los sitemaps son correctos:

```bash
# Validar XML con xmllint
xmllint --noout https://tonygb.com/sitemap_index.xml
xmllint --noout https://tonygb.com/sitemap.xml
xmllint --noout https://tonygb.com/cancionero/sitemap.xml

# O usar herramientas en línea:
# - XML Sitemap Validator
# - Google Search Console Preview
```

---

## 🚀 Próximos Pasos

1. **Submeter sitemap_index.xml a Google Search Console**
   - Property: tonygb.com
   - Sitemaps → Agregar sitemap
   - Ingresar: `sitemap_index.xml`

2. **Monitorear en Search Console**
   - Verificar que Google rastrea ambos sitemaps
   - Ver URLs indexadas por tipo
   - Monitorear errores de indexación

3. **Optimizar según necesidad**
   - Ajustar prioridades si es necesario
   - Cambiar `changefreq` según actualización real de contenido
   - Excluir URLs que no deberían estar indexadas

---

## 📚 Referencias

- [Sitemap XML Specification](https://www.sitemaps.org/)
- [Google Search Central - Sitemaps](https://developers.google.com/search/docs/beginner/sitemaps)
- [Sitemap Index Format](https://www.sitemaps.org/protocol.html#sitemapindex)
