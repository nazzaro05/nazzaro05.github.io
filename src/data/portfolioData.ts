import heroHomelabImg from '../assets/images/hero_homelab_editorial_1795881656398.jpg';
import projectHomelabImg from '../assets/images/project_homelab_cloud_1795881655630.jpg';
import projectSecurityImg from '../assets/images/project_network_security_1795881655858.jpg';
import {
  HomeLabNode,
  LocalizedText,
  ProjectCaseStudy,
  ProofMetric,
  StackDomain,
  TechStackItem,
  TimelineEntry,
} from '../types';

export const CONTACT_INFO = {
  name: 'Francesco Nazzaro',
  email: 'nazzaro2005@gmail.com',
  githubUrl: 'https://nazzaro05.github.io',
  githubLabel: 'nazzaro05.github.io',
  location: {
    it: 'Avellino, Italia',
    en: 'Avellino, Italy',
  },
  availability: {
    it: 'Disponibile per ruoli Junior IT, Sistemi & Stage',
    en: 'Available for Junior IT, Systems & Internship roles',
  },
  heroImage: heroHomelabImg,
  heroImageAlt: {
    it: 'Server compatto Linux e storage SSD in configurazione HomeLab minimale',
    en: 'Compact Linux server and SSD storage in a minimalist HomeLab configuration',
  },
};

export const PROOF_METRICS: ProofMetric[] = [
  {
    id: 'diploma',
    value: '100/100',
    label: {
      it: 'Diploma Informatica & TLC',
      en: 'IT & Telecom Diploma',
    },
    context: {
      it: 'ITT Guido Dorso · 2019–2024',
      en: 'ITT Guido Dorso · 2019–2024',
    },
  },
  {
    id: 'homelab',
    value: '4+',
    label: {
      it: 'Servizi Self-Hosted Attivi',
      en: 'Active Self-Hosted Services',
    },
    context: {
      it: 'Docker · Nginx · WireGuard VPN',
      en: 'Docker · Nginx · WireGuard VPN',
    },
  },
  {
    id: 'courses',
    value: '2024–2026',
    label: {
      it: 'Formazione Continua & AI',
      en: 'Continuous Training & AI',
    },
    context: {
      it: 'Univ. del Sannio · Cybersecurity · PHP',
      en: 'Univ. of Sannio · Cybersecurity · PHP',
    },
  },
  {
    id: 'reliability',
    value: 'B2 · 1.5y',
    label: {
      it: 'Inglese Tecnico & Volontariato',
      en: 'Technical English & Volunteering',
    },
    context: {
      it: 'Misericordia Avellino · BLS-D & I Liv.',
      en: 'Misericordia Avellino · BLS-D & Level I',
    },
  },
];

export const HOMELAB_NODES: HomeLabNode[] = [
  {
    id: 'remote-client',
    order: '01',
    label: {
      it: 'Accesso Remoto',
      en: 'Remote Access',
    },
    shortRole: {
      it: 'Ingresso controllato',
      en: 'Controlled ingress',
    },
    layer: {
      it: 'Perimetro Esterno',
      en: 'External Perimeter',
    },
    protocol: 'Zero Exposed Ports',
    summary: {
      it: 'Nessuna porta dei servizi interni o dei container è esposta direttamente su Internet. L’intera infrastruttura resta invisibile a scansioni esterne non autorizzate.',
      en: 'No internal service or container ports are exposed directly to the public Internet. The entire infrastructure remains invisible to unauthorized external scans.',
    },
    securityNote: {
      it: 'Superficie d’attacco ridotta al minimo: il traffico amministrativo e applicativo passa esclusivamente attraverso canali autenticati.',
      en: 'Minimal attack surface: administrative and application traffic flows exclusively through authenticated channels.',
    },
    highlights: {
      it: [
        'Nessun port forwarding diretto verso container o database',
        'Separazione tra rete domestica e servizi esposti via reverse proxy',
        'Accesso amministrativo vincolato a chiavi crittografiche',
      ],
      en: [
        'No direct port forwarding to containers or databases',
        'Separation between home LAN and proxied application services',
        'Administrative access restricted to cryptographic keys',
      ],
    },
    technologies: ['TCP/IP', 'WireGuard'],
    relatedProjectId: 'homelab-private-cloud',
  },
  {
    id: 'wireguard-vpn',
    order: '02',
    label: {
      it: 'Tunnel WireGuard',
      en: 'WireGuard Tunnel',
    },
    shortRole: {
      it: 'VPN cifrata a basso overhead',
      en: 'Low-overhead encrypted VPN',
    },
    layer: {
      it: 'Livello Trasporto VPN',
      en: 'VPN Transport Layer',
    },
    protocol: 'UDP / 51820',
    summary: {
      it: 'WireGuard fornisce accesso remoto cifrato verso la rete locale dell’HomeLab con consumi di CPU trascurabili, ideale per hardware riconvertito.',
      en: 'WireGuard provides encrypted remote access into the HomeLab LAN with negligible CPU overhead, ideal for repurposed hardware.',
    },
    securityNote: {
      it: 'Autenticazione peer-to-peer basata su chiavi pubbliche/private; i pacchetti non autenticati vengono scartati silenziosamente.',
      en: 'Peer-to-peer public/private key authentication; unauthenticated packets are silently dropped.',
    },
    highlights: {
      it: [
        'Accesso sicuro a dashboard, Portainer e appunti da qualsiasi rete',
        'Handshake rapido e riconnessione trasparente su rete mobile',
        'Controllo granulare degli IP consentiti (AllowedIPs)',
      ],
      en: [
        'Secure access to dashboards, Portainer, and study apps from any network',
        'Fast handshake and seamless roaming on mobile networks',
        'Granular subnet control via AllowedIPs',
      ],
    },
    technologies: ['WireGuard', 'Linux', 'TCP/IP'],
    relatedProjectId: 'homelab-private-cloud',
  },
  {
    id: 'nginx-proxy',
    order: '03',
    label: {
      it: 'Nginx Reverse Proxy',
      en: 'Nginx Reverse Proxy',
    },
    shortRole: {
      it: 'Routing & Web Server',
      en: 'Routing & Web Server',
    },
    layer: {
      it: 'Livello Applicativo HTTP',
      en: 'HTTP Application Layer',
    },
    protocol: 'HTTP/S · 80 / 443',
    summary: {
      it: 'Nginx gestisce tutto il routing interno verso i servizi self-hosted e serve le Single Page Application didattiche con regole ottimizzate e dashboard centralizzata.',
      en: 'Nginx handles all internal routing to self-hosted services and serves educational Single Page Applications with optimized rules and a centralized homepage dashboard.',
    },
    securityNote: {
      it: 'Punto unico di ingresso applicativo: isola i container dietro virtual host dedicati e centralizza log e header HTTP.',
      en: 'Single application entry point: isolates containers behind dedicated virtual hosts and centralizes access logs and HTTP headers.',
    },
    highlights: {
      it: [
        'Routing SPA statiche tramite direttiva try_files $uri /index.html;',
        'Dashboard centralizzata per monitoraggio e link rapidi ai servizi',
        'Reverse proxy verso backend Node/Bun e interfacce locali',
      ],
      en: [
        'Static SPA routing via try_files $uri /index.html;',
        'Centralized homepage dashboard for active services and study resources',
        'Reverse proxying to Bun/Node backends and local management UIs',
      ],
    },
    technologies: ['Nginx', 'Vite & Bun', 'React & TypeScript'],
    relatedProjectId: 'educational-web-platforms',
  },
  {
    id: 'docker-host',
    order: '04',
    label: {
      it: 'Docker & Portainer',
      en: 'Docker & Portainer',
    },
    shortRole: {
      it: 'Orchestrazione container',
      en: 'Container orchestration',
    },
    layer: {
      it: 'Isolamento Servizi',
      en: 'Service Isolation',
    },
    protocol: 'Bridge Networks',
    summary: {
      it: 'Stack di containerizzazione gestito con Docker e Portainer per distribuire, isolare e monitorare ogni servizio locale senza sporcare il sistema host.',
      en: 'Containerization stack managed through Docker and Portainer to deploy, isolate, and monitor local services without polluting the host OS.',
    },
    securityNote: {
      it: 'Policy di aggiornamento consapevole: strumenti automatici come Watchtower vengono valutati con cautela per prevenire breaking changes o regressioni inattese.',
      en: 'Deliberate update policy: automated updaters like Watchtower are evaluated carefully to avoid breaking changes or unexpected regressions.',
    },
    highlights: {
      it: [
        'Reti bridge dedicate per limitare la comunicazione inter-container',
        'Monitoraggio rapido di stato, log e risorse da Portainer',
        'Deploy ripetibile e backup ordinato dei volumi persistenti',
      ],
      en: [
        'Dedicated bridge networks restricting inter-container communication',
        'Rapid container health, log, and resource monitoring via Portainer',
        'Repeatable deployments and structured persistent volume backups',
      ],
    },
    technologies: ['Docker & Portainer', 'Nginx', 'Linux'],
    relatedProjectId: 'homelab-private-cloud',
  },
  {
    id: 'linux-storage',
    order: '05',
    label: {
      it: 'Linux Host & Storage',
      en: 'Linux Host & Storage',
    },
    shortRole: {
      it: 'OS, Shell & Dischi SSD',
      en: 'OS, Shell & SSD Drives',
    },
    layer: {
      it: 'Sistema & Hardware',
      en: 'OS & Hardware Layer',
    },
    protocol: 'fstab · POSIX / ext4',
    summary: {
      it: 'Vecchio laptop e SSD recuperati trasformati in server Linux affidabile: shell Zsh personalizzata, montaggio automatico dischi via fstab e monitoraggio hardware Conky.',
      en: 'Repurposed laptop and spare SSDs turned into a reliable Linux server: customized Zsh shell, automatic disk mounting via fstab, and real-time Conky hardware telemetry.',
    },
    securityNote: {
      it: 'Analisi filesystem: NTFS limita i permessi POSIX nativi (chmod/chown). La migrazione a ext4 o btrfs garantisce integrità e permessi corretti per volumi Docker e root Nginx.',
      en: 'Filesystem trade-off: NTFS restricts native POSIX permissions (chmod/chown). Migrating to ext4 or btrfs ensures permission integrity for Docker volumes and Nginx roots.',
    },
    highlights: {
      it: [
        'Separazione rigorosa privilegi utente/root in ambiente Zsh',
        'Auto-mount deterministico tramite UUID in /etc/fstab',
        'Tracciamento real-time CPU, RAM, dischi e temperature con Conky',
      ],
      en: [
        'Strict user/root privilege separation inside a minimal Zsh environment',
        'Deterministic UUID-based automounting in /etc/fstab',
        'Real-time CPU, RAM, disk, and thermal tracking with Conky',
      ],
    },
    technologies: ['Linux', 'Zsh & Bash', 'Conky & fstab'],
    relatedProjectId: 'linux-hardening-storage',
  },
];

export const STACK_DOMAIN_LABELS: Record<StackDomain, LocalizedText> = {
  systems: { it: 'Sistemi & Linux', en: 'Systems & Linux' },
  infra: { it: 'Container & Reti', en: 'Containers & Networking' },
  web: { it: 'Sviluppo Web', en: 'Web Development' },
  security: { it: 'Cybersecurity', en: 'Cybersecurity' },
};

export const TECH_STACK: TechStackItem[] = [
  {
    id: 'linux',
    name: 'Linux',
    domain: 'systems',
    usage: {
      it: 'Amministrazione quotidiana server e desktop, systemd, permessi POSIX e gestione storage.',
      en: 'Daily server & desktop administration, systemd services, POSIX permissions, and storage management.',
    },
    relatedNodes: ['wireguard-vpn', 'docker-host', 'linux-storage'],
    projectCategory: 'infrastructure',
    relatedProjectId: 'linux-hardening-storage',
  },
  {
    id: 'zsh-bash',
    name: 'Zsh & Bash',
    domain: 'systems',
    usage: {
      it: 'Scripting operativo, prompt reattivo minimale, gestione privilegi utente/root e automazioni.',
      en: 'Operational scripting, minimal reactive prompt, user/root privilege hygiene, and automation.',
    },
    relatedNodes: ['linux-storage'],
    projectCategory: 'infrastructure',
    relatedProjectId: 'linux-hardening-storage',
  },
  {
    id: 'conky-fstab',
    name: 'Conky & fstab',
    domain: 'systems',
    usage: {
      it: 'Montaggio automatico SSD all’avvio via UUID e monitoraggio real-time di CPU, RAM e temperature.',
      en: 'UUID-based SSD automounting at boot and real-time CPU, RAM, and thermal monitoring.',
    },
    relatedNodes: ['linux-storage'],
    projectCategory: 'infrastructure',
    relatedProjectId: 'linux-hardening-storage',
  },
  {
    id: 'docker',
    name: 'Docker & Portainer',
    domain: 'infra',
    usage: {
      it: 'Isolamento container, reti interne dedicate, gestione volumi e policy di aggiornamento controllate.',
      en: 'Container isolation, dedicated internal networks, volume management, and controlled update policies.',
    },
    relatedNodes: ['docker-host'],
    projectCategory: 'infrastructure',
    relatedProjectId: 'homelab-private-cloud',
  },
  {
    id: 'nginx',
    name: 'Nginx',
    domain: 'infra',
    usage: {
      it: 'Reverse proxy centrale per HomeLab e web server ad alte prestazioni per SPA statiche e backend.',
      en: 'Central HomeLab reverse proxy and high-performance web server for static SPAs and backends.',
    },
    relatedNodes: ['nginx-proxy', 'docker-host'],
    projectCategory: 'infrastructure',
    relatedProjectId: 'homelab-private-cloud',
  },
  {
    id: 'wireguard',
    name: 'WireGuard VPN',
    domain: 'infra',
    usage: {
      it: 'Tunnel cifrato leggero per accedere in sicurezza alla LAN domestica senza esporre porte pubbliche.',
      en: 'Lightweight encrypted tunnel for secure remote LAN access without exposing public service ports.',
    },
    relatedNodes: ['remote-client', 'wireguard-vpn'],
    projectCategory: 'infrastructure',
    relatedProjectId: 'homelab-private-cloud',
  },
  {
    id: 'vite-bun',
    name: 'Vite & Bun',
    domain: 'web',
    usage: {
      it: 'Bundler e runtime moderni per build istantanee, consumi di memoria ridotti e deploy con systemd/pm2.',
      en: 'Modern bundler and runtime for rapid builds, minimal memory footprint, and systemd/pm2 deployment.',
    },
    relatedNodes: ['nginx-proxy'],
    projectCategory: 'development',
    relatedProjectId: 'educational-web-platforms',
  },
  {
    id: 'react-ts',
    name: 'React & TypeScript',
    domain: 'web',
    usage: {
      it: 'Interfacce tipizzate, veloci e accessibili per piattaforme di studio e applicazioni web leggere.',
      en: 'Type-safe, fast, accessible interfaces for study platforms and lightweight web applications.',
    },
    relatedNodes: ['nginx-proxy'],
    projectCategory: 'development',
    relatedProjectId: 'educational-web-platforms',
  },
  {
    id: 'php-web',
    name: 'PHP & Web Stack',
    domain: 'web',
    usage: {
      it: 'Sviluppo backend server-side, gestione richieste HTTP e principi di sicurezza delle web app.',
      en: 'Server-side web development, HTTP request handling, and secure web application fundamentals.',
    },
    relatedNodes: ['nginx-proxy'],
    projectCategory: 'development',
    relatedProjectId: 'educational-web-platforms',
  },
  {
    id: 'kali',
    name: 'Kali Linux',
    domain: 'security',
    usage: {
      it: 'Analisi traffico wireless 802.11, audit controllati in laboratorio e verifica vulnerabilità di rete.',
      en: '802.11 wireless traffic analysis, controlled lab security testing, and network vulnerability audits.',
    },
    relatedNodes: ['remote-client'],
    projectCategory: 'cybersecurity',
    relatedProjectId: 'wifi-dos-maturita',
  },
  {
    id: 'htb',
    name: 'Hack The Box',
    domain: 'security',
    usage: {
      it: 'Laboratori pratici hands-on di ricognizione, enumerazione servizi ed exploitation orientati a certificazioni.',
      en: 'Hands-on labs covering reconnaissance, service enumeration, and exploitation geared toward certifications.',
    },
    relatedNodes: ['remote-client', 'linux-storage'],
    projectCategory: 'cybersecurity',
    relatedProjectId: 'htb-network-defense',
  },
  {
    id: 'tcpip',
    name: 'TCP/IP & 802.11',
    domain: 'security',
    usage: {
      it: 'Fondamenta di routing, switching, frame wireless e difesa perimetrale applicate a sistemi reali.',
      en: 'Routing, switching, wireless frame mechanics, and perimeter defense applied to real systems.',
    },
    relatedNodes: ['remote-client', 'wireguard-vpn', 'nginx-proxy'],
    projectCategory: 'cybersecurity',
    relatedProjectId: 'wifi-dos-maturita',
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'homelab-private-cloud',
    category: 'infrastructure',
    year: '2025–2026',
    featured: true,
    image: projectHomelabImg,
    imageAlt: {
      it: 'Componenti hardware HomeLab con SSD SATA, scheda madre e cablaggio ordinato',
      en: 'HomeLab hardware components including SATA SSDs, motherboard, and structured cabling',
    },
    title: {
      it: 'Cloud Privato Self-Hosted su Hardware Riconvertito',
      en: 'Self-Hosted Private Cloud on Repurposed Hardware',
    },
    subtitle: {
      it: 'Orchestrazione Docker, reverse proxy Nginx e accesso VPN WireGuard',
      en: 'Docker orchestration, Nginx reverse proxy, and WireGuard VPN access',
    },
    summary: {
      it: 'Trasformazione di un vecchio laptop e SSD inutilizzati in un cloud privato completo, isolato dalla rete esterna e accessibile da remoto tramite tunnel VPN cifrato.',
      en: 'Transformed an old laptop and spare SSDs into a complete private cloud, isolated from external port exposure and accessible remotely over an encrypted VPN tunnel.',
    },
    context: {
      it: 'L’obiettivo era creare un ambiente reale e replicabile per gestire servizi self-hosted, siti didattici e strumenti di studio senza dipendere da piattaforme terze e con consumi energetici minimi.',
      en: 'The goal was to build a realistic, repeatable production-like environment to host personal services and educational sites with minimal power consumption and zero third-party cloud lock-in.',
    },
    decisions: {
      it: [
        'Isolamento di ogni servizio in container Docker orchestrati via Portainer senza esporre porte direttamente sulla WAN.',
        'Instradamento centralizzato tramite Nginx Reverse Proxy con dashboard unificata come homepage operativa.',
        'Accesso remoto protetto via WireGuard VPN per mantenere l’intera superficie amministrativa privata.',
        'Valutazione critica degli aggiornamenti automatici (es. Watchtower): evitato l’auto-update cieco per scongiurare breaking changes e downtime imprevisti.',
      ],
      en: [
        'Isolated every service inside Docker containers managed with Portainer with zero direct WAN port exposure.',
        'Centralized internal traffic routing through an Nginx Reverse Proxy paired with a unified operational homepage dashboard.',
        'Secured remote connectivity via a WireGuard VPN tunnel to keep all management interfaces strictly private.',
        'Evaluated automated updaters (e.g., Watchtower) critically, favoring deliberate updates over blind auto-upgrades to prevent breaking changes.',
      ],
    },
    outcomes: {
      it: [
        'Infrastruttura stabile 24/7 su hardware recuperato a costo zero',
        'Zero porte applicative esposte direttamente all’esterno',
        'Deploy rapido di nuovi servizi e web app in pochi minuti',
      ],
      en: [
        'Stable 24/7 private infrastructure on zero-cost repurposed hardware',
        'Zero container ports directly exposed to the external network',
        'Rapid deployment of new local services and web apps within minutes',
      ],
    },
    stack: ['Docker', 'Portainer', 'Nginx', 'WireGuard', 'Linux'],
    snippetTitle: {
      it: 'Estratto configurazione Nginx Reverse Proxy',
      en: 'Nginx Reverse Proxy Configuration Excerpt',
    },
    snippetLanguage: 'nginx',
    snippet: `server {
    listen 80;
    server_name dashboard.homelab.lan;

    # Traffico consentito solo dalla LAN / Tunnel WireGuard
    allow 10.8.0.0/24;
    allow 192.168.1.0/24;
    deny all;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}`,
    relatedNodeId: 'docker-host',
  },
  {
    id: 'wifi-dos-maturita',
    category: 'cybersecurity',
    year: '2024',
    image: projectSecurityImg,
    imageAlt: {
      it: 'Banco di analisi radiofrequenza con adattatore wireless dual-band e strumentazione da laboratorio',
      en: 'RF analysis bench with dual-band wireless adapter and laboratory analyzer equipment',
    },
    title: {
      it: 'Analisi Vulnerabilità Wi-Fi 2.4 GHz & DoS 802.11',
      en: '2.4 GHz Wi-Fi Vulnerability Analysis & 802.11 DoS',
    },
    subtitle: {
      it: 'Progetto di Maturità — ITT Guido Dorso (100/100)',
      en: 'High School Capstone Project — ITT Guido Dorso (100/100)',
    },
    summary: {
      it: 'Ricerca e dimostrazione controllata in laboratorio di un attacco Denial of Service su rete Wi-Fi 2.4 GHz tramite Kali Linux e frame di deautenticazione 802.11.',
      en: 'Controlled laboratory research and live demonstration of a Denial of Service attack against a 2.4 GHz Wi-Fi network using Kali Linux and 802.11 deauthentication frames.',
    },
    context: {
      it: 'Sviluppato come elaborato finale del diploma in Informatica e Telecomunicazioni per dimostrare concretamente quanto le reti wireless prive di protezione dei management frame siano vulnerabili a interruzioni di servizio.',
      en: 'Developed as the final IT & Telecommunications capstone to demonstrate concretely how wireless networks lacking management frame protection remain vulnerable to service disruption.',
    },
    decisions: {
      it: [
        'Allestimento di una rete test dedicata e completamente isolata per eseguire le prove nel pieno rispetto etico e normativo.',
        'Analisi del protocollo IEEE 802.11 e della struttura non cifrata dei frame di gestione (Deauthentication / Disassociation).',
        'Documentazione delle contromisure difensive: adozione di WPA3, 802.11w (Protected Management Frames) e segmentazione su banda 5 GHz.',
      ],
      en: [
        'Built a dedicated, strictly isolated test wireless network to run ethical and controlled demonstrations.',
        'Analyzed IEEE 802.11 protocol behavior and unencrypted management frame mechanics (Deauthentication / Disassociation).',
        'Documented concrete mitigations: WPA3 adoption, 802.11w Protected Management Frames (PMF), and 5 GHz segmentation.',
      ],
    },
    outcomes: {
      it: [
        'Valutazione finale di diploma 100/100',
        'Dimostrazione pratica chiara del legame tra protocollo di rete e hardening difensivo',
      ],
      en: [
        'Contributed to a 100/100 final graduation score',
        'Clear practical proof linking protocol mechanics to defensive wireless hardening',
      ],
    },
    stack: ['Kali Linux', 'IEEE 802.11', 'Wi-Fi 2.4 GHz', 'Network Defense'],
    snippetTitle: {
      it: 'Workflow di verifica controllata (Lab Isolato)',
      en: 'Controlled Verification Workflow (Isolated Lab)',
    },
    snippetLanguage: 'bash',
    snippet: `# 1. Abilitazione monitor mode su interfaccia di test
sudo airmon-ng start wlan0

# 2. Cattura canali e verifica supporto PMF (802.11w) sul proprio AP di test
sudo airodump-ng --band bg --bssid <LAB_AP_BSSID> wlan0mon

# Contromisura raccomandata su Access Point:
# Enable IEEE 802.11w (PMF = Required) + WPA3-SAE`,
    relatedNodeId: 'remote-client',
  },
  {
    id: 'educational-web-platforms',
    category: 'development',
    year: '2025–2026',
    title: {
      it: 'Piattaforme Web Didattiche Ad Alte Prestazioni',
      en: 'High-Performance Educational Web Platforms',
    },
    subtitle: {
      it: 'Appunti strutturati per Architettura dei Calcolatori, Analisi Matematica e Fisica',
      en: 'Structured study portals for Computer Architecture, Mathematical Analysis, and Physics',
    },
    summary: {
      it: 'Sviluppo e self-hosting di web app dedicate all’organizzazione di appunti universitari complessi, costruite con Vite e Bun per tempi di build fulminei e consumi minimi.',
      en: 'Designed, built, and self-hosted custom web platforms for organizing complex academic study notes using Vite and Bun for rapid builds and low memory usage.',
    },
    context: {
      it: 'Le piattaforme generiche per appunti risultano spesso lente o dispersive su materie scientifiche dense. Ho creato siti leggeri e consultabili istantaneamente da desktop e smartphone direttamente dal mio HomeLab.',
      en: 'Generic note tools often feel sluggish for dense STEM subjects. I engineered focused, fast-loading web apps hosted directly on my HomeLab for instant desktop and mobile access.',
    },
    decisions: {
      it: [
        'Scelta di Vite e Bun come toolchain moderna per minimizzare tempi di compilazione e impronta in RAM sul server locale.',
        'Configurazione Nginx con try_files $uri /index.html; per il routing pulito delle SPA statiche senza errori 404 al refresh.',
        'Adozione di systemd / pm2 per i servizi backend basati su Bun, garantendo riavvio automatico in caso di crash o reboot del nodo.',
      ],
      en: [
        'Adopted Vite and Bun as a modern toolchain to minimize build times and RAM footprint on the home server.',
        'Configured Nginx with try_files $uri /index.html; for clean client-side SPA routing without refresh 404 errors.',
        'Used systemd / pm2 process management for active Bun backend services to ensure automatic recovery after crashes or reboots.',
      ],
    },
    outcomes: {
      it: [
        'Tre aree disciplinari organizzate: Architettura dei Calcolatori, Analisi Matematica, Fisica',
        'Caricamento quasi istantaneo e bassissimo consumo di risorse sul server host',
      ],
      en: [
        'Three structured STEM domains: Computer Architecture, Mathematical Analysis, Physics',
        'Near-instant page loads with minimal host server resource consumption',
      ],
    },
    stack: ['Vite', 'Bun', 'React', 'TypeScript', 'Nginx', 'systemd'],
    snippetTitle: {
      it: 'Routing SPA Nginx & Servizio systemd per Bun',
      en: 'Nginx SPA Routing & systemd Unit for Bun',
    },
    snippetLanguage: 'nginx',
    snippet: `# Nginx static SPA fallback
location / {
    root /var/www/study-portal/dist;
    index index.html;
    try_files $uri $uri/ /index.html;
}

# systemd unit (Estratto resilienza processo Bun)
# ExecStart=/usr/local/bin/bun run start
# Restart=on-failure
# RestartSec=3`,
    relatedNodeId: 'nginx-proxy',
  },
  {
    id: 'linux-hardening-storage',
    category: 'infrastructure',
    year: '2025',
    title: {
      it: 'Amministrazione Linux, Shell Zsh & Ottimizzazione Storage',
      en: 'Linux Administration, Zsh Environment & Storage Tuning',
    },
    subtitle: {
      it: 'Auto-mount fstab, telemetria Conky e analisi migrazione NTFS → ext4/btrfs',
      en: 'fstab automounting, Conky hardware monitoring, and NTFS → ext4/btrfs analysis',
    },
    summary: {
      it: 'Messa a punto dell’ambiente Linux host: configurazione Zsh reattiva con gestione chiara dei privilegi, montaggio automatico SSD via fstab e monitoraggio termico Conky.',
      en: 'Fine-tuned Linux host environment featuring a minimal Zsh setup with strict user/root privilege awareness, UUID-based SSD automounting, and real-time Conky hardware monitoring.',
    },
    context: {
      it: 'Un server costruito con componenti eterogenei richiede controllo puntuale su dischi, permessi e temperature per prevenire corruzione dati e instabilità nel lungo periodo.',
      en: 'A server built from heterogeneous repurposed components requires tight control over disks, permissions, and thermals to prevent data corruption and instability over time.',
    },
    decisions: {
      it: [
        'Configurazione deterministica di /etc/fstab tramite UUID per montare gli SSD secondari in modo affidabile a ogni avvio.',
        'Setup di Conky per monitorare costantemente CPU, RAM, utilizzo dischi e temperature del portatile server.',
        'Valutazione del compromesso filesystem: identificati i limiti di NTFS sui permessi POSIX (chmod/chown) e definita la migrazione a ext4/btrfs per volumi Docker e root Nginx.',
      ],
      en: [
        'Configured deterministic UUID-based entries in /etc/fstab so secondary SSDs mount reliably on every reboot.',
        'Set up Conky to continuously track CPU load, RAM utilization, disk I/O, and laptop thermal headroom.',
        'Evaluated filesystem trade-offs: identified NTFS limitations on native POSIX permissions (chmod/chown) and planned ext4/btrfs migration for Docker volumes and Nginx roots.',
      ],
    },
    outcomes: {
      it: [
        'Workflow da terminale veloce, pulito e con chiara separazione utente/root',
        'Visibilità continua sulla salute hardware e maggiore affidabilità dei volumi Linux',
      ],
      en: [
        'Fast, clean terminal workflow with unmistakable user/root separation',
        'Continuous visibility into hardware health and improved Linux volume reliability',
      ],
    },
    stack: ['Linux', 'Zsh', 'fstab', 'Conky', 'ext4 / btrfs'],
    snippetTitle: {
      it: 'Configurazione mount affidabile in /etc/fstab',
      en: 'Reliable SSD Mount Entry in /etc/fstab',
    },
    snippetLanguage: 'bash',
    snippet: `# Mount deterministico via UUID su filesystem POSIX nativo (ext4)
UUID=8f3c2a1b-4d5e-6f70-8901-abcdef123456  /mnt/homelab-ssd  ext4  defaults,noatime,nofail  0  2

# Verifica preventiva senza riavvio
sudo mount -a && df -hT /mnt/homelab-ssd`,
    relatedNodeId: 'linux-storage',
  },
  {
    id: 'htb-network-defense',
    category: 'cybersecurity',
    year: '2025–2026',
    title: {
      it: 'Percorso Pratico Penetration Testing & Network Defense',
      en: 'Hands-On Penetration Testing & Network Defense Track',
    },
    subtitle: {
      it: 'Hack The Box, fondamenta TCP/IP e metodologia offensiva/difensiva',
      en: 'Hack The Box labs, TCP/IP foundations, and offensive/defensive methodology',
    },
    summary: {
      it: 'Allenamento continuo su scenari realistici tramite Hack The Box per tradurre la teoria su TCP/IP, routing e sistemi Linux in competenze operative di sicurezza.',
      en: 'Continuous hands-on training across realistic Hack The Box scenarios, translating TCP/IP, routing, and Linux administration theory into operational security skills.',
    },
    context: {
      it: 'Prima di mettere in sicurezza o testare un sistema è indispensabile saperlo costruire. Questo percorso affianca lo studio sistemistico con laboratori pratici orientati alle certificazioni di settore.',
      en: 'Before securing or testing a system, you must understand how to build it. This track pairs systems engineering with practical labs aligned with industry certifications.',
    },
    decisions: {
      it: [
        'Approccio metodico: enumerazione ordinata dei servizi, analisi dei protocolli di rete e documentazione di ogni vulnerabilità individuata.',
        'Collegamento diretto tra le tecniche viste in laboratorio e l’hardening reale del proprio HomeLab (least privilege, isolamento porte, logging).',
      ],
      en: [
        'Methodical workflow: structured service enumeration, protocol-level packet reasoning, and concise documentation of every finding.',
        'Direct feedback loop translating lab discoveries into real hardening measures on my own HomeLab (least privilege, port isolation, logging).',
      ],
    },
    outcomes: {
      it: [
        'Ponte concreto tra teoria accademica (TCP/IP, routing) e scenari di sicurezza reali',
        'Mentalità security-by-design applicata a ogni nuovo deploy web e sistemistico',
      ],
      en: [
        'Practical bridge between academic networking theory (TCP/IP, routing) and real security scenarios',
        'Security-by-design mindset applied to every new web and infrastructure deployment',
      ],
    },
    stack: ['Hack The Box', 'TCP/IP', 'Linux', 'Routing', 'Security Hardening'],
    snippetTitle: {
      it: 'Checklist operativa di enumerazione & hardening',
      en: 'Operational Enumeration & Hardening Checklist',
    },
    snippetLanguage: 'bash',
    snippet: `# Verifica porte in ascolto e processi associati su host Linux
ss -tulnp

# Controllo regole firewall attive (principio default-deny in ingresso)
sudo ufw status verbose`,
    relatedNodeId: 'remote-client',
  },
];

export const EDUCATION_AND_COURSES: TimelineEntry[] = [
  {
    id: 'google-challenge',
    period: '2026',
    title: {
      it: 'Google Challenge Campania (Strumenti AI)',
      en: 'Google Challenge Campania (AI Tools)',
    },
    organization: 'Università degli Studi del Sannio',
    detail: {
      it: 'Percorso applicativo su strumenti di intelligenza artificiale e produttività tecnica.',
      en: 'Applied program on artificial intelligence tooling and technical workflows.',
    },
  },
  {
    id: 'smart-maintenance',
    period: '2026',
    title: {
      it: 'Smart Maintenance e Industria 4.0',
      en: 'Smart Maintenance & Industry 4.0',
    },
    organization: 'Università degli Studi del Sannio',
    detail: {
      it: 'Integrazione tra monitoraggio sistemi, automazione e architetture digitali industriali.',
      en: 'Integration of system monitoring, automation, and digital industrial architectures.',
    },
  },
  {
    id: 'php-cyber',
    period: '2025',
    title: {
      it: 'Sviluppo Web PHP e Cybersecurity',
      en: 'PHP Web Development & Cybersecurity',
    },
    organization: 'Corsi Online Specialistici',
    detail: {
      it: 'Approfondimento su sviluppo applicativo web server-side e sicurezza delle reti/applicazioni.',
      en: 'Focused training on server-side web development and network/application security.',
    },
  },
  {
    id: 'robotics-ai',
    period: '2024',
    title: {
      it: 'Robotica e Intelligenza Artificiale',
      en: 'Robotics & Artificial Intelligence',
    },
    organization: 'ITT Guido Dorso',
    detail: {
      it: 'Corso integrativo su automazione, logica applicata e fondamenti di AI.',
      en: 'Supplementary course on automation, applied logic, and AI fundamentals.',
    },
  },
  {
    id: 'diploma-itt',
    period: '2019–2024',
    title: {
      it: 'Diploma in Informatica e Telecomunicazioni — 100/100',
      en: 'Diploma in IT & Telecommunications — 100/100',
    },
    organization: 'ITT Guido Dorso · Avellino',
    detail: {
      it: 'Solide basi in reti TCP/IP, sistemi operativi, programmazione e progetto finale sulla sicurezza Wi-Fi 802.11.',
      en: 'Strong grounding in TCP/IP networking, operating systems, programming, and 802.11 Wi-Fi security capstone.',
    },
  },
];

export const VOLUNTEERING_INFO = {
  organization: 'Misericordia di Avellino',
  duration: {
    it: 'Volontario attivo da oltre 1,5 anni',
    en: 'Active volunteer for 1.5+ years',
  },
  description: {
    it: 'Servizio continuativo in ambito emergenza-urgenza e supporto alla comunità. Esperienza concreta di lavoro di squadra, affidabilità operativa e lucidità sotto pressione.',
    en: 'Ongoing community support and emergency response service. Concrete experience in teamwork, operational reliability, and composure under pressure.',
  },
  certifications: [
    {
      year: '2025',
      title: {
        it: 'Soccorritore di I Livello',
        en: 'Level I Emergency Rescuer',
      },
    },
    {
      year: '2024',
      title: {
        it: 'Attestato BLS-D (Basic Life Support & Defibrillation)',
        en: 'BLS-D Certified (Basic Life Support & Defibrillation)',
      },
    },
  ],
};

export const LANGUAGES_INFO = [
  {
    name: { it: 'Italiano', en: 'Italian' },
    level: { it: 'Madrelingua', en: 'Native' },
    code: 'C2',
  },
  {
    name: { it: 'Inglese', en: 'English' },
    level: { it: 'Livello B2 · Lettura documentazione tecnica', en: 'B2 Level · Technical documentation fluent' },
    code: 'B2',
  },
];
