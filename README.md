# Procedimiento Administrativo Chile

MVP frontend para estudiar Procedimiento Administrativo chileno como mapa procedural, simulador visual y entrenamiento de examen de grado.

## Stack

- React + TypeScript + Vite
- TailwindCSS
- Framer Motion
- React Flow
- Recharts
- Lucide React
- LocalStorage
- Exportacion PDF client-side con `html2canvas` + `jspdf`

## Ejecutar localmente

```bash
npm install
npm run dev
```

Build de produccion:

```bash
npm run build
npm run preview
```

## Estructura

```txt
src/
  components/        Buscador, fichas, checklist, panel juridico
  data/              Contenido normativo local y mapas
  exam/              Simulador oral de grado
  hooks/             Persistencia LocalStorage
  pages/             Modos especiales
  rpg/               Misiones juridicas gamificadas
  utils/             Exportacion PDF
  visualizations/    React Flow, radar, metro, timeline, entidades
```

## Modulos incluidos

- Mapa procedural central con zoom, nodos, bifurcaciones y capas.
- Capas: simple, examen, estrategica, doctrinal y litigacion.
- Radar procedural por etapa.
- Timeline de plazos y consecuencias.
- Flujograma interactivo para recursos administrativos.
- Autopsia del acto administrativo.
- Expropiacion cinematica basada en DL 2.186.
- Modo metro del procedimiento.
- Mapa de entidades.
- Misiones RPG juridicas.
- Simulador oral de examen de grado.
- Flashcards, checklist imprimible y exportacion de fichas PDF.

## Fuentes juridicas iniciales

Contenido inicial verificado el 17-05-2026 en Ley Chile / BCN:

- Ley 19.880: https://www.bcn.cl/leychile/navegar?idNorma=210676
- DL 2.186: https://www.bcn.cl/leychile/navegar?idNorma=6848
- Ley 18.575: https://www.bcn.cl/leychile/navegar?idNorma=29967
- Constitucion Politica: https://www.bcn.cl/leychile/navegar?idNorma=242302

La app evita jurisprudencia no verificada: los espacios de jurisprudencia aparecen como pendientes cuando no hay fuente cargada.

## GitHub

```bash
git init
git add .
git commit -m "Create procedural administrative law study app"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/procedimiento-admin-chile.git
git push -u origin main
```

## Vercel

1. Crear un nuevo proyecto en Vercel.
2. Importar el repositorio de GitHub.
3. Framework Preset: `Vite`.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Deploy.

## Notas de escalabilidad

- El contenido juridico vive en `src/data/legalContent.ts`.
- Cada norma contiene fuente, fecha de verificacion y conexiones con nodos.
- Para ampliar el sistema, agregar nuevos nodos al arreglo `proceduralNodes` y sus enlaces a `procedureEdges`.
- Para procedimientos especiales, crear datasets paralelos y una vista React Flow propia reutilizando los tipos de `src/types.ts`.
