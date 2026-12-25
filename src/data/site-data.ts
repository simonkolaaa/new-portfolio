import {
  assetUrl,
  CONTACT_EMAIL,
  GITHUB_URL,
  GITHUB_SECONDARY_URL,
  INSTAGRAM_URL,
  ROADMAP_URL,
  SITE_URL,
} from '../consts';

export type Language = 'it' | 'en';

export type TechIconKey =
  | 'python'
  | 'react'
  | 'typescript'
  | 'flask'
  | 'rust'
  | 'go'
  | 'sql'
  | 'threejs'
  | 'tailwind'
  | 'git'
  | 'github'
  | 'docker'
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'json'
  | 'mermaid'
  | 'sqlite'
  | 'xml'
  | 'vscode'
  | 'cursor'
  | 'antigravity'
  | 'claude'
  | 'gemini'
  | 'n8n';

export type SoftSkillIconKey =
  | 'target'
  | 'users'
  | 'sun'
  | 'compass'
  | 'lightbulb'
  | 'heart'
  | 'layers'
  | 'palette';

export interface LocalizedText {
  it: string;
  en: string;
}

export interface ExperienceTool {
  name: string;
  iconKey?: TechIconKey;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  date: LocalizedText;
  description: LocalizedText;
  tools: ExperienceTool[];
}

export interface SelectedWork {
  id: string;
  index: string;
  filterKey: 'ai' | 'web' | 'systems';
  title: string;
  subtitle: LocalizedText;
  category: LocalizedText;
  year: string;
  description: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  deliverables: {
    it: string[];
    en: string[];
  };
  architectureHighlights: {
    it: string[];
    en: string[];
  };
  stack: ExperienceTool[];
  interactiveStages: {
    label: string;
    title: LocalizedText;
    detail: LocalizedText;
  }[];
  link: string;
}

export interface GitHubRepoItem {
  name: string;
  owner: string;
  description: LocalizedText;
  language: string;
  iconKey: TechIconKey;
  url: string;
}

export interface TechnicalSkill {
  name: string;
  category: 'Backend' | 'Frontend' | 'Systems & Data' | 'Tooling';
  level: 'core' | 'exploring';
  tag: string;
  iconKey: TechIconKey;
  usageSummary: LocalizedText;
  relatedProjects: string[];
}

export interface SoftSkill {
  name: LocalizedText;
  iconKey: SoftSkillIconKey;
  description: LocalizedText;
}

export interface HeroDemoTab {
  id: string;
  label: string;
  filename: string;
  stack: ExperienceTool[];
  steps: {
    title: LocalizedText;
    log: string;
  }[];
}

export const SITE_DATA = {
  identity: {
    firstName: 'Simon',
    lastName: 'Kola',
    fullName: 'Simon Kola',
    role: {
      it: 'Creative Full-Stack Developer, AI Architect & Digital Designer',
      en: 'Creative Full-Stack Developer, AI Architect & Digital Designer',
    },
    location: {
      it: 'Italia · Disponibile per progetti e collaborazioni',
      en: 'Italy · Available for projects and collaborations',
    },
    status: {
      it: 'Disponibile per nuove collaborazioni',
      en: 'Available for new collaborations',
    },
    avatar: assetUrl('/simonkola.png'),
    website: SITE_URL,
    github: GITHUB_URL,
    githubSecondary: GITHUB_SECONDARY_URL,
    instagram: INSTAGRAM_URL,
    roadmapUrl: ROADMAP_URL,
    email: CONTACT_EMAIL,
  },

  hero: {
    summary: {
      it: 'Sviluppo applicazioni web full-stack, architetture con AI e sistemi backend ad alte prestazioni unendo ingegneria solida e interfacce curate.',
      en: 'I build full-stack web applications, AI-powered architectures, and high-performance backend systems combining solid engineering with refined interfaces.',
    },
    taglines: {
      it: [
        'Appassionato di tecnologia per creare soluzioni concrete.',
        'Sempre a imparare, sempre a programmare.',
        'Problem solver per natura.',
        'Trasformo il caffè in codice pulito.',
        'Software Engineer in continua crescita.',
      ],
      en: [
        'Passionate about building meaningful technology.',
        'Always learning, always coding.',
        'Problem solver at heart.',
        'Turning coffee into clean code.',
        'Software Engineer in continuous growth.',
      ],
    },
    demoTabs: [
      {
        id: 'paperclip',
        label: 'Paperclip AI',
        filename: 'orchestrator.py',
        stack: [
          { name: 'Python', iconKey: 'python' },
          { name: 'Flask', iconKey: 'flask' },
          { name: 'React', iconKey: 'react' },
          { name: 'TypeScript', iconKey: 'typescript' },
        ],
        steps: [
          {
            title: { it: 'Analisi & Piano task', en: 'Task analysis & plan' },
            log: '[planner] objective parsed -> 3 dependent tasks queued',
          },
          {
            title: { it: 'Esecuzione multi-agente', en: 'Multi-agent execution' },
            log: '[workers] flask-api + react-ui agents synchronized',
          },
          {
            title: { it: 'Verifica deterministica', en: 'Deterministic check' },
            log: '[verifier] schema + type checks passed -> ready',
          },
        ],
      },
      {
        id: 'web',
        label: 'Full-Stack Web',
        filename: 'app.tsx',
        stack: [
          { name: 'React', iconKey: 'react' },
          { name: 'Tailwind CSS', iconKey: 'tailwind' },
          { name: 'Three.js', iconKey: 'threejs' },
          { name: 'Git', iconKey: 'git' },
        ],
        steps: [
          {
            title: { it: 'UI mobile-first & accessibile', en: 'Mobile-first accessible UI' },
            log: '[ui] responsive grid + ARIA + dark/light ready',
          },
          {
            title: { it: 'QR menu & esperienza interattiva', en: 'QR menu & interactive UX' },
            log: '[ux] sub-second load, zero external trackers',
          },
          {
            title: { it: 'Build statica & deploy CI/CD', en: 'Static build & CI/CD deploy' },
            log: '[deploy] tsc + vitest + vite build -> GitHub Pages',
          },
        ],
      },
      {
        id: 'systems',
        label: 'Systems & Data',
        filename: 'engine.rs',
        stack: [
          { name: 'Rust', iconKey: 'rust' },
          { name: 'Go', iconKey: 'go' },
          { name: 'SQL', iconKey: 'sql' },
          { name: 'Docker', iconKey: 'docker' },
        ],
        steps: [
          {
            title: { it: 'Core performante & sicuro', en: 'Fast, memory-safe core' },
            log: '[core] rust/go worker pool initialized cleanly',
          },
          {
            title: { it: 'Automazione & diagnostica', en: 'Automation & diagnostics' },
            log: '[ops] scheduled checks & JSON/XML parsing active',
          },
          {
            title: { it: 'Persistenza relazionale SQL', en: 'SQL relational persistence' },
            log: '[db] indexed queries committed with ACID safety',
          },
        ],
      },
    ] satisfies HeroDemoTab[],
  },

  about: {
    heading: {
      it: 'Chi Sono',
      en: 'About Me',
    },
    message: {
      it: 'Ciao sono Simon. Progetto e sviluppo applicazioni web full-stack, architetture con IA e servizi backend unendo ingegneria solida e cura per l’interfaccia. Lavoro principalmente con Python, Flask, React, TypeScript e SQL, integrando workflow automatizzati e strumenti di sviluppo moderni, mentre approfondisco Rust, Go e grafica interattiva WebGL/Three.js per sistemi sempre più veloci.',
      en: 'Hi, I’m Simon. I design and build full-stack web applications, AI-powered architectures, and backend services combining solid engineering with refined UI craft. I mainly work with Python, Flask, React, TypeScript, and SQL alongside modern automation workflows, while deepening Rust, Go, and interactive WebGL/Three.js graphics for ever-faster systems.',
    },
    facts: [
      {
        label: { it: 'Formazione', en: 'Education' },
        value: { it: 'Diploma in Informatica · 80/100', en: 'Computer Science Diploma · 80/100' },
      },
      {
        label: { it: 'Base', en: 'Location' },
        value: { it: 'Italia (anche remoto)', en: 'Italy (remote-friendly)' },
      },
      {
        label: { it: 'Focus', en: 'Focus' },
        value: { it: 'Full-Stack, AI Agents & Backend', en: 'Full-Stack, AI Agents & Backend' },
      },
    ],
  },

  experiences: {
    heading: {
      it: 'Percorso ed Esperienze',
      en: 'Education & Experience',
    },
    items: [
      {
        id: 'cs-studies',
        role: {
          it: 'Linguaggi & Core Stack',
          en: 'Languages & Core Stack',
        },
        date: {
          it: 'Quotidiano',
          en: 'Daily',
        },
        description: {
          it: 'Sviluppo quotidiano full-stack tra backend Python/Flask, interfacce React/TypeScript, database relazionali SQL e sperimentazione con Rust e Go.',
          en: 'Day-to-day full-stack engineering across Python/Flask backends, React/TypeScript interfaces, relational SQL databases, and Rust/Go exploration.',
        },
        tools: [
          { name: 'Python', iconKey: 'python' },
          { name: 'Flask', iconKey: 'flask' },
          { name: 'HTML5', iconKey: 'html5' },
          { name: 'CSS3', iconKey: 'css3' },
          { name: 'JavaScript', iconKey: 'javascript' },
          { name: 'TypeScript', iconKey: 'typescript' },
          { name: 'JSON', iconKey: 'json' },
          { name: 'Mermaid', iconKey: 'mermaid' },
          { name: 'React', iconKey: 'react' },
          { name: 'Go', iconKey: 'go' },
          { name: 'Rust', iconKey: 'rust' },
          { name: 'SQLite', iconKey: 'sqlite' },
          { name: 'XML', iconKey: 'xml' },
        ],
      },
      {
        id: 'ide',
        role: {
          it: 'IDE & Ambienti di Sviluppo',
          en: 'IDEs & Development Workflow',
        },
        date: {
          it: '2024 – Presente',
          en: '2024 – Present',
        },
        description: {
          it: 'Utilizzo quotidiano di ambienti moderni e flussi AI-assisted per scrivere, revisionare e verificare codice con rapidità e rigore.',
          en: 'Daily use of modern editors and AI-assisted workflows to author, review, and verify software cleanly and efficiently.',
        },
        tools: [
          { name: 'VS Code', iconKey: 'vscode' },
          { name: 'Cursor', iconKey: 'cursor' },
          { name: 'Antigravity', iconKey: 'antigravity' },
        ],
      },
      {
        id: 'tools',
        role: {
          it: 'Strumenti & Infrastruttura',
          en: 'Tools & Infrastructure',
        },
        date: {
          it: 'Tecnologie',
          en: 'Technologies',
        },
        description: {
          it: 'Versioning collaborativo, containerizzazione, automazione di workflow e integrazione di modelli AI nei processi di sviluppo.',
          en: 'Collaborative version control, containerization, workflow automation, and AI model integration inside development pipelines.',
        },
        tools: [
          { name: 'GitHub', iconKey: 'github' },
          { name: 'Docker', iconKey: 'docker' },
          { name: 'Claude AI', iconKey: 'claude' },
          { name: 'Google Gemini', iconKey: 'gemini' },
          { name: 'n8n', iconKey: 'n8n' },
        ],
      },
    ] satisfies ExperienceItem[],
  },

  teamwork: {
    heading: {
      it: 'Progetti in Team',
      en: 'Team Projects',
    },
    message: {
      it: 'Durante il mio percorso scolastico e personale ho collaborato a diversi progetti in team, sviluppando logiche backend in Python (Flask) e interfacce web responsive. Lavorare in gruppo mi ha insegnato a comunicare in modo chiaro, risolvere problemi complessi insieme e strutturare codice pulito e manutenibile.',
      en: 'During my academic and personal journey, I have collaborated on several team projects, developing Python (Flask) backend logic and responsive web interfaces. Working in groups taught me to communicate clearly, solve complex problems together, and maintain clean, readable code.',
    },
  },

  selectedWorks: [
    {
      id: 'paperclip-ai',
      index: '01',
      filterKey: 'ai',
      title: 'Paperclip AI Agent System',
      subtitle: {
        it: 'Architettura Multi-Agente & Orchestrazione Workflow',
        en: 'Multi-Agent Architecture & Workflow Orchestration',
      },
      category: {
        it: 'AI Architecture · Full-Stack',
        en: 'AI Architecture · Full-Stack',
      },
      year: '2025 – 2026',
      description: {
        it: 'Architettura software multi-agente progettata per lo sviluppo assistito da AI e l’orchestrazione di workflow complessi. Coordina agenti specializzati, memoria contestuale condivisa e interfaccia di controllo web.',
        en: 'Multi-agent software architecture designed for AI-assisted development and complex workflow orchestration. Coordinates specialized agents, shared contextual memory, and a web control dashboard.',
      },
      challenge: {
        it: 'Coordinare più agenti AI sullo stesso progetto senza perdere il contesto, evitando conflitti tra task paralleli e garantendo output verificabili.',
        en: 'Coordinating multiple AI agents on the same codebase without losing context, avoiding parallel task conflicts, and keeping outputs verifiable.',
      },
      solution: {
        it: 'Separazione netta tra agente Planner, agenti esecutivi e fase di verifica deterministica, orchestrati da API Python/Flask e supervisionati tramite dashboard React + TypeScript.',
        en: 'Clean separation between Planner, worker agents, and deterministic verification, orchestrated via Python/Flask APIs and supervised in a React + TypeScript dashboard.',
      },
      deliverables: {
        it: [
          'Core di orchestrazione Python & Flask',
          'Dashboard di monitoraggio React + TypeScript',
          'Gestione stato condiviso e workflow verificati',
        ],
        en: [
          'Python & Flask orchestration core',
          'React + TypeScript monitoring dashboard',
          'Shared state management and verified workflows',
        ],
      },
      architectureHighlights: {
        it: [
          'Orchestrazione multi-agente con scomposizione strutturata dei task',
          'Backend in Python & Flask con gestione dello stato e API REST',
          'Interfaccia React + TypeScript per monitoraggio dei flussi operativi',
        ],
        en: [
          'Multi-agent orchestration with structured task decomposition',
          'Python & Flask backend with state management and REST APIs',
          'React + TypeScript interface for live workflow monitoring',
        ],
      },
      stack: [
        { name: 'Python', iconKey: 'python' },
        { name: 'Flask', iconKey: 'flask' },
        { name: 'React', iconKey: 'react' },
        { name: 'TypeScript', iconKey: 'typescript' },
        { name: 'AI Agents' },
      ],
      interactiveStages: [
        {
          label: '01 · Plan',
          title: { it: 'Pianificazione Task', en: 'Task Planning' },
          detail: {
            it: 'L’agente Planner scompone l’obiettivo in sotto-task ordinati e assegna le priorità esecutive.',
            en: 'The Planner agent breaks down the objective into ordered subtasks and assigns execution priorities.',
          },
        },
        {
          label: '02 · Execute',
          title: { it: 'Esecuzione Coordinata', en: 'Coordinated Execution' },
          detail: {
            it: 'Gli agenti specializzati operano su backend Flask e frontend TypeScript mantenendo contesto sincronizzato.',
            en: 'Specialized agents execute across the Flask backend and TypeScript frontend with synchronized context.',
          },
        },
        {
          label: '03 · Verify',
          title: { it: 'Verifica & Consolidamento', en: 'Verification & Output' },
          detail: {
            it: 'Controlli di coerenza automatizzati validano l’output prima della pubblicazione nella dashboard.',
            en: 'Automated consistency checks validate the output before consolidating it in the dashboard.',
          },
        },
      ],
      link: GITHUB_URL,
    },
    {
      id: 'simon-kola-design',
      index: '02',
      filterKey: 'web',
      title: 'Simon Kola Design',
      subtitle: {
        it: 'Ecosistemi Digitali, QR Menu Interattivi & Web UX',
        en: 'Digital Ecosystems, Interactive QR Menus & Web UX',
      },
      category: {
        it: 'Digital Design · Interactive Web',
        en: 'Digital Design · Interactive Web',
      },
      year: '2024 – 2026',
      description: {
        it: 'Progettazione di ecosistemi digitali, QR menu interattivi mobile-first, restyling visivo e siti web curati per il settore hospitality e attività locali.',
        en: 'Design and build of digital ecosystems, mobile-first interactive QR menus, visual restylings, and clean web experiences for hospitality venues and local businesses.',
      },
      challenge: {
        it: 'Molti locali e attività hanno menu PDF lenti da leggere su smartphone o siti datati che non riflettono la qualità dell’esperienza fisica.',
        en: 'Many venues rely on clunky PDF menus on mobile or outdated websites that fail to reflect the quality of their physical experience.',
      },
      solution: {
        it: 'Interfacce mobile-first veloci, tipografia chiara, QR menu interattivi facili da aggiornare e identità visiva coerente con attenzione a responsive e accessibilità.',
        en: 'Fast mobile-first interfaces, clear typography, easy-to-browse interactive QR menus, and cohesive visual identities built with responsive accessibility in mind.',
      },
      deliverables: {
        it: [
          'QR Menu interattivi mobile-first',
          'Restyling visivo e design system modulare',
          'Web experience veloci e GDPR-ready',
        ],
        en: [
          'Mobile-first interactive QR menus',
          'Visual restyling and modular design system',
          'Fast, GDPR-ready web experiences',
        ],
      },
      architectureHighlights: {
        it: [
          'QR menu interattivi rapidi pensati per la lettura immediata da smartphone',
          'Identità visive coerenti, UI/UX accessibile e design responsive',
          'Frontend performanti in React e Tailwind CSS orientati alla chiarezza',
        ],
        en: [
          'Fast interactive QR menus engineered for effortless smartphone reading',
          'Cohesive visual identities, accessible UI/UX, and responsive layouts',
          'Performant React and Tailwind CSS frontends focused on clarity',
        ],
      },
      stack: [
        { name: 'React', iconKey: 'react' },
        { name: 'UI/UX' },
        { name: 'Interactive Web', iconKey: 'threejs' },
        { name: 'Branding' },
        { name: 'Tailwind CSS', iconKey: 'tailwind' },
      ],
      interactiveStages: [
        {
          label: '01 · UX',
          title: { it: 'Esperienza Mobile-First', en: 'Mobile-First Experience' },
          detail: {
            it: 'Struttura chiara per categorie, navigazione immediata e caricamento rapido al tavolo.',
            en: 'Clear category hierarchy, effortless browsing, and fast load times at the table.',
          },
        },
        {
          label: '02 · Brand',
          title: { it: 'Restyling Visivo', en: 'Visual Restyling' },
          detail: {
            it: 'Palette e tipografia su misura per allineare presenza fisica e immagine digitale del locale.',
            en: 'Bespoke palette and typography aligning physical venue identity with its digital presence.',
          },
        },
        {
          label: '03 · Delivery',
          title: { it: 'Web Performance & Accessibilità', en: 'Web Performance & Accessibility' },
          detail: {
            it: 'Codice pulito, responsive su ogni dispositivo e privo di dipendenze superflue.',
            en: 'Clean, responsive code across every device with zero unnecessary bloat.',
          },
        },
      ],
      link: SITE_URL,
    },
    {
      id: 'high-performance-systems',
      index: '03',
      filterKey: 'systems',
      title: 'Systems & Tooling',
      subtitle: {
        it: 'Automazione Backend, Database & Diagnostica Tecnica',
        en: 'Backend Automation, Databases & Technical Diagnostics',
      },
      category: {
        it: 'Systems Engineering · Automation',
        en: 'Systems Engineering · Automation',
      },
      year: '2024 – 2026',
      description: {
        it: 'Sviluppo software, automazione backend, gestione di database relazionali SQL e diagnostica tecnica IT combinando la solidità di Rust e Go con la flessibilità di Python.',
        en: 'Software development, backend automation, relational SQL database management, and technical IT diagnostics combining Rust and Go reliability with Python flexibility.',
      },
      challenge: {
        it: 'Ridurre attività manuali ripetitive, garantire integrità dei dati relazionali e mantenere servizi e tool diagnostici rapidi e prevedibili.',
        en: 'Eliminating repetitive manual work, preserving relational data integrity, and keeping diagnostic tooling fast and predictable.',
      },
      solution: {
        it: 'Moduli nativi e concorrenti in Rust e Go per le operazioni critiche, orchestrati con script Python, database SQLite/SQL normalizzati e container Docker.',
        en: 'Native concurrent modules in Rust and Go for performance-sensitive paths, paired with Python automation, normalized SQLite/SQL schemas, and Docker.',
      },
      deliverables: {
        it: [
          'CLI e utility concorrenti in Rust / Go',
          'Automazione flussi e bot in Python',
          'Schemi SQL relazionali e diagnostica tecnica',
        ],
        en: [
          'Concurrent CLIs and utilities in Rust / Go',
          'Python workflow automation and bots',
          'Relational SQL schemas and technical diagnostics',
        ],
      },
      architectureHighlights: {
        it: [
          'CLI e utility di elaborazione concorrente in Rust e Go',
          'Automazione di flussi operativi, bot e integrazioni API in Python',
          'Modellazione e ottimizzazione di database SQLite / SQL',
        ],
        en: [
          'CLIs and concurrent processing utilities built with Rust and Go',
          'Operational workflow automation, bots, and API integrations in Python',
          'SQLite / SQL schema modeling and query optimization',
        ],
      },
      stack: [
        { name: 'Rust', iconKey: 'rust' },
        { name: 'Go', iconKey: 'go' },
        { name: 'Python', iconKey: 'python' },
        { name: 'SQL', iconKey: 'sql' },
        { name: 'Docker', iconKey: 'docker' },
      ],
      interactiveStages: [
        {
          label: '01 · Core',
          title: { it: 'Moduli Rust & Go', en: 'Rust & Go Modules' },
          detail: {
            it: 'Componenti veloci e memory-safe per elaborazioni ripetitive e tool da riga di comando.',
            en: 'Fast, memory-safe components for repetitive processing and command-line tools.',
          },
        },
        {
          label: '02 · Auto',
          title: { it: 'Automazione Python', en: 'Python Automation' },
          detail: {
            it: 'Script e servizi asincroni per monitoraggio, parsing dati JSON/XML e notifiche.',
            en: 'Scripts and async services for monitoring, JSON/XML parsing, and notifications.',
          },
        },
        {
          label: '03 · Data',
          title: { it: 'Persistenza SQL & Diagnostica', en: 'SQL Persistence & Diagnostics' },
          detail: {
            it: 'Schemi relazionali ordinati, integrità dei dati e strumenti di verifica tecnica.',
            en: 'Normalized relational schemas, data integrity, and technical verification tooling.',
          },
        },
      ],
      link: GITHUB_URL,
    },
  ] satisfies SelectedWork[],

  githubRepos: [
    {
      name: 'portfolio-backend',
      owner: 'simonkolaaa',
      description: {
        it: 'Backend API Python/Flask per il modulo di contatto e l’assistente AI Arus.',
        en: 'Python/Flask API backend powering the contact form and Arus AI Assistant.',
      },
      language: 'Python',
      iconKey: 'python',
      url: `${GITHUB_URL}/portfolio-backend`,
    },
    {
      name: 'checkfeed-bot',
      owner: 'simonkolaaa',
      description: {
        it: 'Automazione e monitoraggio di flussi informativi e notifiche backend.',
        en: 'Backend automation and monitoring for information feeds and notifications.',
      },
      language: 'Python',
      iconKey: 'python',
      url: `${GITHUB_URL}/checkfeed-bot`,
    },
    {
      name: 'developer-roadmap',
      owner: 'simonkolaaa',
      description: {
        it: 'Piattaforma interattiva per orientarsi tra percorsi e tecnologie di sviluppo.',
        en: 'Interactive platform to explore developer learning paths and technologies.',
      },
      language: 'TypeScript',
      iconKey: 'typescript',
      url: ROADMAP_URL,
    },
    {
      name: 'Repo5M',
      owner: 'SimonKolaa',
      description: {
        it: 'Raccolta di progetti ed esercitazioni full-stack e di rete del quinto anno.',
        en: 'Collection of fifth-year full-stack and networking projects.',
      },
      language: 'Python / Web',
      iconKey: 'html5',
      url: `${GITHUB_SECONDARY_URL}/Repo5M`,
    },
    {
      name: 'Progetto_5M',
      owner: 'SimonKolaa',
      description: {
        it: 'Applicazione web con database relazionale e logica backend sviluppata in team.',
        en: 'Team-built web application with relational database and backend logic.',
      },
      language: 'Python / SQL',
      iconKey: 'sql',
      url: `${GITHUB_SECONDARY_URL}/Progetto_5M`,
    },
    {
      name: 'freqtrade',
      owner: 'SimonKolaa',
      description: {
        it: 'Fork e sperimentazione tecnica con bot algoritmico open-source in Python.',
        en: 'Fork and technical experimentation with an open-source Python algorithmic bot.',
      },
      language: 'Python',
      iconKey: 'python',
      url: `${GITHUB_SECONDARY_URL}/freqtrade`,
    },
  ] satisfies GitHubRepoItem[],

  skills: {
    heading: {
      it: 'Competenze',
      en: 'Skills',
    },
    technical: [
      {
        name: 'Python',
        category: 'Backend',
        level: 'core',
        tag: 'AI Agents · Backend · Automation',
        iconKey: 'python',
        usageSummary: {
          it: 'Linguaggio principale per API Flask, orchestrazione di agenti AI (Paperclip) e script di automazione.',
          en: 'Primary language for Flask APIs, AI agent orchestration (Paperclip), and automation scripts.',
        },
        relatedProjects: ['Paperclip AI Agent System', 'portfolio-backend', 'checkfeed-bot'],
      },
      {
        name: 'React',
        category: 'Frontend',
        level: 'core',
        tag: 'UI Architecture · SPA',
        iconKey: 'react',
        usageSummary: {
          it: 'Interfacce reattive, componenti modulari, dashboard e web application responsive.',
          en: 'Reactive interfaces, modular components, dashboards, and responsive web applications.',
        },
        relatedProjects: ['Paperclip AI Agent System', 'Simon Kola Design'],
      },
      {
        name: 'TypeScript',
        category: 'Frontend',
        level: 'core',
        tag: 'Type-Safe Applications',
        iconKey: 'typescript',
        usageSummary: {
          it: 'Codice frontend tipizzato, contratti dati chiari e test unitari affidabili con Vitest.',
          en: 'Type-safe frontend code, clear data contracts, and reliable unit tests with Vitest.',
        },
        relatedProjects: ['Paperclip AI Agent System', 'developer-roadmap'],
      },
      {
        name: 'Flask',
        category: 'Backend',
        level: 'core',
        tag: 'REST APIs · Microservices',
        iconKey: 'flask',
        usageSummary: {
          it: 'Sviluppo di backend RESTful puliti, gestione form, endpoint AI e architettura Blueprint.',
          en: 'Clean RESTful backend development, form handling, AI endpoints, and Blueprint architecture.',
        },
        relatedProjects: ['Paperclip AI Agent System', 'portfolio-backend'],
      },
      {
        name: 'Rust',
        category: 'Systems & Data',
        level: 'exploring',
        tag: 'Memory-Safe Systems',
        iconKey: 'rust',
        usageSummary: {
          it: 'Esplorazione e sviluppo di tool CLI e componenti orientati a prestazioni e sicurezza.',
          en: 'Building CLI tooling and components focused on performance and memory safety.',
        },
        relatedProjects: ['Systems & Tooling'],
      },
      {
        name: 'Go',
        category: 'Systems & Data',
        level: 'exploring',
        tag: 'Concurrent Tooling',
        iconKey: 'go',
        usageSummary: {
          it: 'Servizi backend concorrenti leggeri e utility di supporto infrastrutturale.',
          en: 'Lightweight concurrent backend services and infrastructure utilities.',
        },
        relatedProjects: ['Systems & Tooling'],
      },
      {
        name: 'SQL',
        category: 'Systems & Data',
        level: 'core',
        tag: 'SQLite · Relational Modeling',
        iconKey: 'sql',
        usageSummary: {
          it: 'Progettazione schemi relazionali, query strutturate, vincoli di integrità e join.',
          en: 'Relational schema design, structured queries, integrity constraints, and joins.',
        },
        relatedProjects: ['Systems & Tooling', 'Progetto_5M'],
      },
      {
        name: 'Three.js / WebGL',
        category: 'Frontend',
        level: 'exploring',
        tag: 'Interactive Shaders · R3F',
        iconKey: 'threejs',
        usageSummary: {
          it: 'Superfici interattive GLSL e animazioni fluide integrate con React Three Fiber.',
          en: 'Interactive GLSL surfaces and smooth animations integrated via React Three Fiber.',
        },
        relatedProjects: ['simonkolaaa.github.io', 'Simon Kola Design'],
      },
      {
        name: 'Tailwind CSS',
        category: 'Frontend',
        level: 'core',
        tag: 'Design Systems · Responsive',
        iconKey: 'tailwind',
        usageSummary: {
          it: 'Layout responsive mobile-first, design system coerenti e token semantici dark/light.',
          en: 'Mobile-first responsive layouts, consistent design systems, and dark/light semantic tokens.',
        },
        relatedProjects: ['Simon Kola Design', 'simonkolaaa.github.io'],
      },
      {
        name: 'Git',
        category: 'Tooling',
        level: 'core',
        tag: 'GitHub · CI/CD · Docker',
        iconKey: 'git',
        usageSummary: {
          it: 'Gestione repository, branching, GitHub Actions per deploy statico e workflow Docker.',
          en: 'Repository management, branching, GitHub Actions static deploys, and Docker workflows.',
        },
        relatedProjects: ['simonkolaaa.github.io', 'All GitHub Repositories'],
      },
    ] satisfies TechnicalSkill[],

    soft: [
      {
        name: { it: 'Lavorare per Obiettivi', en: 'Goal-Oriented' },
        iconKey: 'target',
        description: {
          it: 'Priorità chiare e consegne ordinate, partendo sempre dal valore concreto del progetto.',
          en: 'Clear priorities and structured deliveries focused on real project impact.',
        },
      },
      {
        name: { it: 'Collaborazione', en: 'Collaboration' },
        iconKey: 'users',
        description: {
          it: 'Comunicazione trasparente in team, ascolto attivo e condivisione delle decisioni tecniche.',
          en: 'Transparent team communication, active listening, and shared technical ownership.',
        },
      },
      {
        name: { it: 'Positività', en: 'Positivity' },
        iconKey: 'sun',
        description: {
          it: 'Approccio costruttivo anche davanti a bug complessi o scadenze serrate.',
          en: 'Constructive mindset even when navigating tricky bugs or tight deadlines.',
        },
      },
      {
        name: { it: 'Adattabilità', en: 'Adaptability' },
        iconKey: 'compass',
        description: {
          it: 'Rapidità nell’apprendere nuovi stack, strumenti e contesti lavorativi diversi.',
          en: 'Quick to adopt new stacks, tooling, and evolving team workflows.',
        },
      },
      {
        name: { it: 'Problem Solving', en: 'Problem Solving' },
        iconKey: 'lightbulb',
        description: {
          it: 'Analisi metodica del problema, scomposizione in parti semplici e soluzioni pulite.',
          en: 'Methodical root-cause analysis, clear decomposition, and clean solutions.',
        },
      },
      {
        name: { it: 'Empatia', en: 'Empathy' },
        iconKey: 'heart',
        description: {
          it: 'Attenzione alle esigenze reali degli utenti finali e al lavoro dei colleghi.',
          en: 'Focus on genuine end-user needs and smooth day-to-day collaboration.',
        },
      },
      {
        name: { it: 'Organizzazione', en: 'Organization' },
        iconKey: 'layers',
        description: {
          it: 'Architetture modulari, documentazione aggiornata e flussi di lavoro ordinati.',
          en: 'Modular architectures, up-to-date READMEs, and disciplined workflows.',
        },
      },
      {
        name: { it: 'Creatività', en: 'Creativity' },
        iconKey: 'palette',
        description: {
          it: 'Equilibrio tra funzionalità tecnica, estetica pulita e interazioni memorabili.',
          en: 'Balancing engineering discipline with clean aesthetics and engaging interaction.',
        },
      },
    ] satisfies SoftSkill[],
  },
};
