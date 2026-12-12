# ☕ Café Aroma: landing page

**🔗 Demo en vivo:** https://landing-cafe-aroma.vercel.app


Landing page responsive para una cafetería de especialidad, hecha con **React + Vite**.

## Funcionalidades
- Diseño responsive para celular, tablet y computador, con menú hamburguesa en móvil
- Menú de productos con filtro por categoría (estado con `useState`)
- Formulario de reservas con validación: nombre, celular colombiano y fecha futura
- Mensaje de confirmación personalizado
- Precios formateados en pesos colombianos con `Intl.NumberFormat`
- Contenido separado en `src/data.js` para editarlo fácilmente

## Cómo correrlo
```bash
npm install
npm run dev      # abre http://localhost:5173
npm run build    # genera la versión final en /dist
```
