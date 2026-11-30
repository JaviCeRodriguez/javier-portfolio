# Testing guide — Blog local con MDX

## Status

Ready for review

## Cómo arrancar

```bash
pnpm install
pnpm content   # opcional si vas a correr solo lint; predev/prebuild ya lo ejecutan
pnpm dev
```

Abrí `http://localhost:3000`.

## Escenarios

### Índice

1. Ir a `/blog`.
2. Verificar que aparecen solo los 3 posts publicados (`elegir-tecnologia-cuando-programamos-con-agentes`, `importancia-de-hacer-networking`, `ways-del-agente-suelto-al-proceso-compartido`), ordenados por fecha descendente.
3. Confirmar covers, títulos, excerpts y fechas en `es-AR`.
4. Confirmar que ya no existe el estado “cuaderno desconectado” / Zenblog.

### Artículo + Callout

1. Abrir `/blog/importancia-de-hacer-networking`.
2. Verificar header, cover con `next/image`, cuerpo MDX.
3. Verificar el `Callout` tip cerca del inicio.
4. Verificar el diagrama Mermaid del bloque `@render mermaid` (SVG o fallback de código).

### Mermaid / Ways

1. Abrir `/blog/ways-del-agente-suelto-al-proceso-compartido`.
2. Confirmar tipografía editorial y media sin overflow horizontal (desktop + móvil).

### 404

1. Abrir `/blog/este-slug-no-existe`.
2. Debe mostrar la experiencia not-found del sitio.

### Navegación / regresiones

1. Homepage `/` usable.
2. Nav desktop y menú móvil.
3. `prefers-reduced-motion`: sin animaciones ruidosas en el artículo.

## Build checks

```bash
pnpm lint
pnpm build
```

Ambos deben pasar. El build debe generar 3 rutas SSG bajo `/blog/[slug]`.

## Limitaciones conocidas

- No hay preview pública de `draft: true` en v1.
- `/blogs/` sigue siendo scratchpad gitignored; la fuente publicada es `content/blog/`.
- Tablas con `@render table` no se portaron al mapa MDX en v1 (solo Mermaid + Callout).
- Security scanners Snyk/Sonar no se ejecutaron en este entorno; registrar si se piden en Gate 3.
