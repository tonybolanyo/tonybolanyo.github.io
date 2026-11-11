# Google Search Console - Sitemap Submission Guide

## 📋 Requisitos Previos
- ✅ Sitemap.xml generado en: `https://tonygb.com/sitemap.xml`
- ✅ Robots.txt accesible en: `https://tonygb.com/robots.txt`
- ✅ Sitio verificado en Google Search Console
- ✅ Acceso a tu cuenta de Google

---

## 🚀 Paso 1: Acceder a Google Search Console

1. Ve a **https://search.google.com/search-console**
2. Inicia sesión con tu cuenta de Google
3. Selecciona la propiedad **https://tonygb.com/**

---

## 📁 Paso 2: Navegar a Sitemaps

1. En el menú izquierdo, haz clic en **Sitemaps**
2. Deberías ver la sección "Sitemaps enviados"

---

## ✏️ Paso 3: Enviar el Sitemap

### Opción A: Envío Manual (Recomendado)

1. En el campo de texto que dice "Añadir un nuevo sitemap"
2. Escribe: `sitemap.xml`
3. Haz clic en el botón **ENVIAR**

**Resultado esperado:**
- Estado: ✓ Éxito
- Índice: Se muestra el número de URLs
- Enviado: Fecha y hora actual

### Opción B: URL Completa
Si prefieres usar la URL completa:
1. En el campo de entrada, escribe: `https://tonygb.com/sitemap.xml`
2. Haz clic en **ENVIAR**

---

## ✅ Paso 4: Verificar el Estado

1. Espera 2-5 minutos
2. Recarga la página (F5 o Ctrl+R)
3. Deberías ver:
   - ✓ Estado: "Éxito"
   - ✓ URLs enviadas: ~28 URLs (aproximadamente)
   - ✓ URLs indexadas: Se actualizará con el tiempo

---

## 📊 Paso 5: Monitorear el Progreso

### En Google Search Console:

1. **Cobertura** (menú izquierdo):
   - Muestra qué páginas están indexadas
   - Identifica errores de rastreo
   - Válido: URLs indexadas correctamente

2. **Rendimiento** (menú izquierdo):
   - Clics: Número de clics desde resultados de búsqueda
   - Impresiones: Veces que tu sitio aparece en resultados
   - CTR: Porcentaje de clics sobre impresiones
   - Posición media: Ranking promedio

3. **Core Web Vitals**:
   - Útil para optimizar experiencia de usuario
   - Impacta directamente en ranking

---

## 🔄 Paso 6: Bing Webmaster Tools (Opcional pero Recomendado)

### Para Bing:

1. Ve a **https://www.bing.com/webmasters**
2. Inicia sesión
3. Añade tu sitio o selecciona **https://tonygb.com/**
4. Ve a **Sitemaps**
5. Envía: `https://tonygb.com/sitemap.xml`

---

## 📈 Timeline Esperado

| Tiempo | Acción | Indicador |
|--------|--------|-----------|
| Inmediato | Sitemap enviado | Estado en GSC: Pendiente |
| 5-30 min | Google comienza a rastrear | URLs en "Enviado por el usuario" |
| 1-3 días | Indexación inicial | URLs indexadas en "Cobertura" |
| 1-2 semanas | Primeras impresiones | Datos en "Rendimiento" |
| 2-4 semanas | Ranking inicial | Primeros clics desde búsqueda |
| 1-3 meses | Ranking optimizado | Posiciones estables en SERPs |

---

## 🐛 Solución de Problemas

### Problema: "Error al enviar el sitemap"

**Solución:**
1. Verifica que el sitio esté verificado en GSC
2. Comprueba la URL: `https://tonygb.com/sitemap.xml`
3. Espera 5 minutos e intenta de nuevo
4. Limpia caché del navegador (Ctrl+Shift+Del)

### Problema: "Sitemap enviado pero 0 URLs indexadas"

**Solución:**
1. Esto es normal en las primeras 24 horas
2. Verifica en "Cobertura" > "Válido" después de 48 horas
3. Si persiste, revisa los errores en "Cobertura"

### Problema: "Sitemap duplicado"

**Solución:**
1. No es problema, GSC detecta automáticamente
2. Solo tienes que enviar una vez
3. No elimines el anterior, GSC lo maneja

---

## ✨ Información del Sitemap

**URL del Sitemap:**
```
https://tonygb.com/sitemap.xml
```

**URLs Incluidas (~28 URLs):**
- Homepage EN (prioridad: 1.0)
- Homepage ES (prioridad: 0.95)
- CV / Currículum (prioridad: 0.9)
- Proyectos (prioridad: 0.8)
- Contacto (prioridad: 0.7)
- Páginas alternativas EN/ES con hreflang

**Frecuencia de Cambio:**
- Homepage: Weekly
- Páginas principales: Monthly
- Archivos/Recursos: Yearly

**Última Actualización:**
- Se regenera automáticamente en cada build
- Timestamp: Siempre actual

---

## 🎯 Checklist Final

- [ ] PR #19 mergeado a `main`
- [ ] Sitio desplegado en GitHub Pages
- [ ] Acceso a Google Search Console verificado
- [ ] Sitemap.xml accesible en https://tonygb.com/sitemap.xml
- [ ] Robots.txt accesible en https://tonygb.com/robots.txt
- [ ] Sitemap enviado a Google Search Console
- [ ] Estado: ✓ Éxito (esperar 5-30 min para verificar)
- [ ] Monitorear "Cobertura" en próximas 24 horas
- [ ] Revisar "Rendimiento" en próximas 2 semanas

---

## 📞 Soporte

Si necesitas ayuda adicional:

1. **Google Search Console Help**: https://support.google.com/webmasters
2. **Sitemap Protocol**: https://www.sitemaps.org/
3. **Mobile-Friendly Test**: https://search.google.com/test/mobile-friendly

---

**Fecha de Creación:** 11/11/2026  
**Versión:** 1.0  
**Estado:** Listo para producción
