# Simon Kola — Portfolio

Portfolio personale multi-pagina di **Simon Kola** (Creative Full-Stack Developer, AI Architect & Digital Designer), costruito con l'impostazione editoriale e chiara ispirata agli **Archetipi G e H** (`federicodiluca.com` e `cristianuva.com`): ogni voce della navbar apre una **pagina dedicata** con breadcrumb, transizioni fluide ed effetti interattivi curati.

Anteprima live: **[simonkolaaa.github.io/new-portfolio/](https://simonkolaaa.github.io/new-portfolio/)** (il portfolio principale rimane invariato su `simonkolaaa.github.io`) · Licenza: [MIT](LICENSE)

## Com'è fatto

```text
[Browser / History Router + Lenis + GSAP] --> [Pagine Dedicate (src/pages/*) + WebGL Silk] --> [API Flask (Contatti & Arus AI)]
```

- **Architettura multi-pagina reale (`src/core/router.ts`, `src/context/RouterContext.tsx`)**: rotte dedicate (`/`, `/chi-sono`, `/progetti`, `/progetti/:id`, `/competenze`, `/contatti`) con breadcrumb uniformi, safe-zone sfumata dietro la navbar floating, barra di avanzamento lettura separata a bordo viewport (`top-0`), CTA primaria `Contattami` e popover unico **`Aspetto`** nella navbar (tema `Sys`/`Dark`/`Light`, 5 accenti e intensità onda). Supporto deep-link su GitHub Pages via `public/404.html`.
- **WebGL Flowing Silk & tema default `Mono` (`0.50`)**: ogni apertura parte in automatico sul tema monocromatico **`Mono`** (nero, bianco e grigio neutro) con intensità onda **`0.50`** e vignettatura centrale per contrasto WCAG AA/AAA (`SilkBackground.tsx`, `SceneCanvas.tsx`), pausa automatica quando la tab è nascosta e rispetto di `prefers-reduced-motion`.
- **Editoriale-Tech, preview 16:10 & interazioni (`CaseStudyVisual.tsx`, `HeroMicroDemo.tsx`)**: parola chiave in *Instrument Serif* corsivo sugli H1/H2, nome dinamico sincronizzato con il pallino pulsante nel footer (`ExperienceContext.tsx`), frasi rotanti in `JetBrains Mono`, card **Case Study** con anteprima visiva 16:10 sia in Home sia su `/progetti` (`GitHub ↗` / `Live Demo ↗`), widget **`orchestrator.py`** con auto-sweep iniziale e barra di stato dinamica.
- **Chi sono, Competenze, Contatti & GitHub live**: `/chi-sono` con ritratto ravvicinato, bio orientata al valore e Bento 2 colonne **`Workflow & Approccio`** (`Ambiente & Strumenti` con icone che si colorano su hover + `Metodo & Collaborazione` + card `SimonKola Roadmaps`); `/competenze` con icone monocromatiche->colore, badge `Core`/`In esplorazione` e link cliccabili; `/contatti` compatta above-the-fold con `Stato & Disponibilità`; `/progetti` con card profilo GitHub e ultime 6 repo auto-aggiornate (`src/core/github.ts`, `src/hooks/useRecentGitHubRepos.ts`).
- **GDPR Livello 1, EU AI Act & test**: icone SVG locali (`src/data/techIcons.ts`), font `@fontsource` 100% self-hosted (`Plus Jakarta Sans`, `Instrument Serif`, `Space Grotesk`, `Playfair Display`, `Inter`, `JetBrains Mono`), trigger floating unico **`Arus AI`** con etichetta EU AI Act e contatto diretto, logica pura (`theme`, `contact`, `router`, `github`) testata con **Vitest**.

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
|  |  '- ui/                         # CaseStudyVisual, DynamicName, InteractiveCard, MagneticButton, Breadcrumb, PageShell, HeroMicroDemo, TechIcon, ArusAssistant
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
