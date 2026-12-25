# Simon Kola — Portfolio

Portfolio personale multi-pagina di **Simon Kola** (Creative Full-Stack Developer, AI Architect & Digital Designer), costruito con l'impostazione editoriale e chiara ispirata agli **Archetipi G e H** (`federicodiluca.com` e `cristianuva.com`): ogni voce della navbar apre una **pagina dedicata** con breadcrumb, transizioni fluide ed effetti interattivi curati.

Anteprima live: **[simonkolaaa.github.io/new-portfolio/](https://simonkolaaa.github.io/new-portfolio/)** (il portfolio principale rimane invariato su `simonkolaaa.github.io`) · Licenza: [MIT](LICENSE)

## Com'è fatto

```text
[Browser / History Router + Lenis + GSAP] --> [Pagine Dedicate (src/pages/*) + WebGL Silk] --> [API Flask (Contatti & Arus AI)]
```

- **Architettura multi-pagina reale (`src/core/router.ts`, `src/context/RouterContext.tsx`)**: rotte dedicate (`/`, `/chi-sono`, `/progetti`, `/progetti/:id`, `/competenze`, `/contatti`) con breadcrumb semantici, titolo `<title>` dinamico per pagina e supporto deep-link su GitHub Pages via `public/404.html`.
- **WebGL Flowing Silk & micro-interazioni**: sfondo fluido in GLSL (`SilkBackground.tsx`) sensibile a puntatore e cambio pagina (niente sfera né griglia invasiva sopra il testo), card interattive con luce speculare + leggero **tilt 3D** (`InteractiveCard.tsx`), pulsanti **magnetici** (`MagneticButton.tsx`) e transizioni GSAP rispettose di `prefers-reduced-motion`.
- **Archetipo H (`HeroMicroDemo.tsx`)**: nella Home è presente un'anteprima interattiva dei flussi reali (`Paperclip AI`, `Full-Stack Web`, `Systems & Data`) con simulazione step-by-step accessibile (`role="status"`).
- **Icone brand ufficiali leggere e 100% self-hosted**: estratti solo i 23 path SVG ufficiali in `src/data/techIcons.ts` (rimossa la dipendenza barrel `simple-icons`), zero percentuali artificiali nelle competenze, font `@fontsource` locali (`Plus Jakarta Sans`, `Instrument Serif`, `Space Grotesk`, `Playfair Display`, `Inter`, `JetBrains Mono`) e zero richieste a CDN esterne per asset/font.
- **Tipografia dinamica & GitHub live**: il nome nella Home (`DynamicName.tsx`) alterna in modo fluido 5 font editoriali self-hosted (con cambio manuale al click e supporto `prefers-reduced-motion`), le frasi rotanti mantengono il font monospace `JetBrains Mono` in dimensione maggiorata per risaltare, e `/progetti` mostra automaticamente la **card profilo GitHub** di `simonkolaaa` (foto, bio, repo e followers) più le **ultime 6 repository pubbliche** con breve descrizione dedicata e redirect diretto al sito live quando presente (es. `CarFix`, `MQ`), tramite stale-while-revalidate automatico in `sessionStorage` (`src/core/github.ts`, `src/hooks/useRecentGitHubRepos.ts`).
- **GDPR Livello 1, EU AI Act & test**: solo 3 chiavi tecniche in `localStorage` (`sk_theme_mode`, `sk_preset_id`, `sk_lang`), modulo contatti con **honeypot** anti-spam e checkbox privacy obbligatoria, **Arus — AI Assistant** etichettato AI Act con rimando diretto a email e `/contatti`. Logica pura (`theme`, `contact`, `router`, `github`) testata con **Vitest**.

## Setup e sviluppo locale

Richiede **Node.js 22+** (e `npm`). Non servono file `.env` per il frontend statico.

```bash
npm install      # installa dipendenze e font self-hosted
npm run dev      # avvia Vite su http://localhost:5174
npm test         # esegue i unit test Vitest su src/core/
npm run build    # type-check (tsc -b) e build veloce in ./dist
npm run preview  # anteprima locale della build
```

Parametri URL utili: `?theme=dark|light|system`, `?preset=cobalt|violet|amber|crimson|monochrome`.

## Struttura del progetto

```text
.
|- .github/workflows/deploy.yml      # CI/CD GitHub Actions: test, build e deploy su GitHub Pages
|- public/                           # File statici serviti alla radice
|  |- 404.html                       # Redirect SPA deep-link + pagina errore 404
|  |- cookie-policy.html             # Cookie Policy GDPR Livello 1
|  |- privacy-policy.html            # Informativa Privacy GDPR (IT/EN)
|  |- robots.txt                     # Regole crawler SEO
|  |- site.webmanifest               # Manifest PWA base
|  |- sitemap.xml                    # Mappa completa di tutte le pagine
|  |- favicon.ico                    # Favicon
|  '- simonkola.png                  # Foto profilo e immagine Open Graph
|- src/
|  |- consts.ts                      # Unica fonte di verità per URL, contatti e flag SHOW_*
|  |- data/
|  |  |- site-data.ts                # Dati reali bilingui IT/EN e case study completi
|  |  '- techIcons.ts                # 23 path SVG ufficiali estratti in locale (build veloce)
|  |- config/aestheticConfig.ts      # Palette dark/light (Cobalt, Violet, Amber, Crimson, Mono) e parametri silk 3D
|  |- core/                          # Logica pura TypeScript (zero React) + test Vitest
|  |  |- contact.ts & .test.ts       # Validazione modulo, honeypot e fallback Arus
|  |  |- github.ts & .test.ts        # Profilo GitHub, descrizioni brevi, URL siti live e ultime 6 repo
|  |  |- router.ts & .test.ts        # Matching rotte multi-pagina e titoli dinamici
|  |  '- theme.ts & .test.ts         # Risoluzione tema system/light/dark e preset
|  |- hooks/
|  |  |- useGsapScroll.ts            # Hook GSAP ScrollTrigger rispettoso di reduced-motion
|  |  '- useRecentGitHubRepos.ts     # Feed live automatico profilo + ultime 6 repo GitHub (SWR + fallback)
|  |- context/
|  |  |- ExperienceContext.tsx       # Stato tema, preset, lingua, puntatore e wavePulse
|  |  '- RouterContext.tsx           # History API router e componente semantico <RouteLink>
|  |- pages/                         # Pagine dedicate (Home, About, Projects, Detail, Skills, Contact, 404)
|  |- components/
|  |  |- canvas/                     # SceneCanvas, SilkBackground, BackgroundField (R3F + GLSL)
|  |  |- sections/                   # NavbarHUD e SiteFooter condivisi
|  |  '- ui/                         # DynamicName, InteractiveCard, MagneticButton, Breadcrumb, PageShell, HeroMicroDemo, TechIcon, MoodSwitcher, ArusAssistant
|  |- main.tsx                       # Bootstrap React e import @fontsource self-hosted
|  |- App.tsx                        # Shell globale, router switch, skip-nav e Lenis
|  '- index.css                      # Token CSS, spotlight hover, accessibilità e reduced-motion
|- index.html                        # SEO, Open Graph, JSON-LD e script anti-flash tema
|- vite.config.ts                    # Configurazione Vite (porta 5174, chunk three-vendor)
|- vitest.config.ts                  # Configurazione Vitest
'- LICENSE                           # Licenza MIT
```

## Messa in produzione (Deploy)

Il deploy avviene automaticamente via GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) ad ogni push su `main`: `npm ci` → `npm test` → `npm run build` → pubblicazione di `./dist` come anteprima su **GitHub Pages** (`https://simonkolaaa.github.io/new-portfolio/`). Per promuoverlo come sito principale su `simonkolaaa.github.io` basterà impostare `base: '/'` in `vite.config.ts`.
