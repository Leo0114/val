# Valeria Ayala — Portafolio

Astro 7 + Tailwind CSS 4 + React (solo para el formulario). Español por defecto (`/`), inglés en `/en`.

## Comandos

| Comando           | Acción                                  |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Servidor local en `localhost:4321`      |
| `npm run build`   | Build de producción en `./dist/`        |
| `npx astro check` | Comprobación de tipos                   |

## Estructura

- `src/constants/{es,en}.json` — CV completo (contiene datos privados). **Solo** se lee desde `src/data/profile.ts`, que expone la parte pública.
- `src/i18n/ui.ts` — textos de la interfaz en ES/EN.
- `src/components/home/*` — secciones del inicio (un "programa de concierto").
- `src/content.config.ts` — colecciones `authors` y `blog` (esquemas zod).
- `src/content/blog/<es|en>/<slug>.md` — entradas del cuaderno. Las traducciones comparten `translationKey`.
- `src/pages/api/contact.ts` — único endpoint en servidor (Netlify Function) para el formulario.

## Nueva entrada del cuaderno

```md
---
title: "Título"
description: "Resumen breve (máx. 200 caracteres)"
lang: es
translationKey: mi-entrada      # opcional: enlaza con su versión en inglés
category: research              # article | research
author: valeria-ayala           # id en src/content/authors.json
pubDate: 2027-01-15
tags: ["Grieg", "piano"]
draft: false
---
```

## Variables de entorno

Copia `.env.example` a `.env` y completa `RESEND_API_KEY`, `CONTACT_TO_EMAIL` y `CONTACT_FROM_EMAIL` (remitente verificado en Resend). Sin ellas el formulario responde 503 y la página muestra el error con el correo directo.
