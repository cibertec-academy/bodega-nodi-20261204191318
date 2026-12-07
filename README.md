# 🏪 Bodega Nodi

Proyecto del curso **Desarrollo de Entornos Web** (Cibertec). Toda la clase hace una sola app: el panel de la Bodega Nodi. Cada grupo programa un módulo del menú.

## Cómo empezar

```bash
git clone https://github.com/cibertec-academy/bodega-nodi-20261204191318.git
cd bodega-nodi-20261204191318
npm install
npm run dev
```

Abre http://localhost:5173

## Dónde trabajas

| Carpeta | Quién |
|---|---|
| `src/modulos/g00-puntos/` | ⭐ **Ejemplo del docente**, ya funciona. Guíate de él. |
| `src/modulos/gNN-.../` | La carpeta de **tu grupo** (solo esa). Ya trae la parte gráfica: hazla funcionar. |
| `src/App.jsx`, `src/App.css` | Solo el docente. Si necesitas algo, avisa. |
| `public/*.json` | Los datos. No los cambies: los usan todos. |

| Grupo | Módulo | Grupo | Módulo |
|---|---|---|---|
| 01 | 🔎 Catálogo | 06 | 📦 Inventario |
| 02 | 🛒 Carrito | 07 | 📒 Fiado |
| 03 | 🛵 Delivery | 08 | 📝 Reclamos |
| 04 | 🙋 Clientes | 09 | 🚚 Proveedores |
| 05 | 🏷️ Ofertas | 10 | 🧺 Canastas |

## Cómo trabajamos con Git

1. **Únete:** en el Issue fijado «Inscríbete aquí», comenta solo `/unirme` y acepta la invitación que te llega.
2. **Crea tu rama desde `develop`:** `grupo-01`, `grupo-02`, … `grupo-10`.
3. **Trabaja y sube solo a tu rama** (Source Control › ✓ Commit › Sync Changes en VS Code).
4. **Pull Request:** el coordinador del grupo pide unir su rama → `develop`. Entra con la aprobación de **3 coordinadores**.

Nadie sube directo a `develop` ni a `main`: GitHub lo rechaza. `main` solo la actualiza el docente.

## Reglas

- Tu módulo debe verse bien de **día y de noche** (botón 🌙 arriba a la derecha).
- Usa las clases del kit (`tarjeta`, `kpis`, `boton`, `campo`, `filtros`, `tabla`, `alerta`, `etiqueta`, `vacio`, `grilla`, `producto`…): no inventes otros estilos.
