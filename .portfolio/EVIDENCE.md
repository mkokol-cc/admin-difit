# EVIDENCE — admin-difit

Evidencia técnica extraída por inspección remota (GitHub API) sin clonado local del repositorio.

## Archivos y artefactos clave
- `package.json` — Manifiesto Node/Angular: dependencias y scripts.
- `tsconfig.json` — Archivo relevante de implementación/configuración.
- `vite.config.ts` — Archivo relevante de implementación/configuración.
- `client/index.html` — Archivo relevante de implementación/configuración.
- `client/src/hooks/use-toast.ts` — Archivo relevante de implementación/configuración.
- `client/src/index.css` — Archivo relevante de implementación/configuración.
- `client/src/lib/queryClient.ts` — Archivo relevante de implementación/configuración.
- `client/src/lib/utils.ts` — Archivo relevante de implementación/configuración.
- `server/index.ts` — Archivo relevante de implementación/configuración.
- `server/routes.ts` — Definición de rutas/navegación.
- `server/static.ts` — Archivo relevante de implementación/configuración.
- `server/storage.ts` — Archivo relevante de implementación/configuración.
- `server/vite.ts` — Archivo relevante de implementación/configuración.
- `client/src/App.tsx` — Archivo relevante de implementación/configuración.
- `client/src/components/layout.tsx` — Archivo relevante de implementación/configuración.
- `client/src/components/ui/accordion.tsx` — Archivo relevante de implementación/configuración.
- `client/src/components/ui/alert-dialog.tsx` — Archivo relevante de implementación/configuración.
- `client/src/components/ui/alert.tsx` — Archivo relevante de implementación/configuración.
- `client/src/components/ui/avatar.tsx` — Archivo relevante de implementación/configuración.
- `client/src/components/ui/badge.tsx` — Archivo relevante de implementación/configuración.
- `client/src/components/ui/breadcrumb.tsx` — Archivo relevante de implementación/configuración.
- `client/src/components/ui/button-group.tsx` — Archivo relevante de implementación/configuración.
- `client/src/components/ui/button.tsx` — Archivo relevante de implementación/configuración.
- `client/src/components/ui/calendar.tsx` — Archivo relevante de implementación/configuración.
- `client/src/components/ui/card.tsx` — Archivo relevante de implementación/configuración.

## Señales técnicas (búsqueda en código)
- **Testing:**
  - `server/vite.ts:25` — `process.exit(1);`
- **CI/CD:**
  - `server/storage.ts:9` — `getUserByUsername(username: string): Promise<User | undefined>;`
  - `server/storage.ts:24` — `async getUserByUsername(username: string): Promise<User | undefined> {`
  - `client/src/components/ui/chart.tsx:6` — `// Format: { THEME_NAME: CSS_SELECTOR }`
  - `client/src/components/ui/form.tsx:22` — `name: TName`
  - `client/src/components/ui/form.tsx:34` — `<FormFieldContext.Provider value={{ name: props.name }}>`

## Nota de trazabilidad
Las conclusiones del TECHNICAL_PROFILE se basan en los archivos listados arriba y en la metadata de GitHub (commits, lenguajes, árbol). No se ejecutó el proyecto ni se realizaron pruebas en runtime.
