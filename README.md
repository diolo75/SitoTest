# SitoTest

Homepage statica di benvenuto, senza framework o dipendenze.

## Pubblicazione su Cloudflare Pages

Collega questo repository a Cloudflare Pages e imposta:

- Branch di produzione: `main`
- Framework preset: `None`
- Build command: lascia vuoto
- Build output directory: `.`

Non serve un comando di build: Cloudflare pubblica direttamente `index.html`
dalla radice del repository. Le build successive vengono avviate da Cloudflare
quando vengono pubblicate modifiche sul branch di produzione.
