# SitoTest

Catalogo dimostrativo realizzato con React, TypeScript e Vite. I prodotti e i
relativi prezzi sono dati fittizi; l'API statica è servita dal Worker Cloudflare.

## Sviluppo

Richiede Node.js 22.19 o successivo.

Avvia il Worker locale (costruisce prima gli asset) e, in un secondo terminale,
il server Vite:

```sh
npm run dev:worker
npm run dev
```

Il server Vite inoltra `/api` al Worker locale. L'API espone:

- `GET /api/products` restituisce le schede sintetiche.
- `GET /api/products/:slug` restituisce i dettagli del prodotto.

Verifica tipi e build:

```sh
npm run typecheck
npm run build
npm run preview
```

`npm run preview` serve la build con Wrangler, usando lo stesso runtime del Worker.

## Cloudflare Workers

Il progetto usa il Worker esistente `sitotest` e `wrangler.jsonc`. Vite crea
gli asset in `dist`; Wrangler li pubblica insieme al Worker API.

Workers Builds è collegato al branch `main`, con directory radice `/` e comando
di deploy `npx wrangler deploy`; il comando di build deve essere `npm run build`.
Il Worker serve il catalogo API e Cloudflare Static Assets gestisce il frontend
React e il fallback della single-page app. Non è richiesta una migrazione a Pages
né un database.
