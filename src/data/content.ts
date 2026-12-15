export type Project = {
  id: string;
  featured: boolean;
  repo: string;
  image?: string;
  imageAlt?: string;
  tags: string[];
  accent: string;
  en: { name: string; tagline: string; problem: string; solution: string; decisions: string[]; evidence: string[] };
  es: { name: string; tagline: string; problem: string; solution: string; decisions: string[]; evidence: string[] };
};

export const projects: Project[] = [
  {
    id: 'tempus',
    featured: true,
    repo: 'https://github.com/alesioandresv-ops/Tempus',
    image: '/images/tempus-tablero.png',
    imageAlt: 'Tempus dashboard mockup',
    tags: ['FastAPI','PostgreSQL','React','TypeScript','RLS','CI'],
    accent: '#4ef2d6',
    en: {
      name: 'Tempus',
      tagline: 'Multi-tenant SaaS for appointments & WhatsApp reminders.',
      problem: 'Service businesses need to manage bookings and reminders without double-booking or mixing data between tenants.',
      solution: 'A multi-vertical SaaS (beauty, health, professional services) with public booking, an admin panel, and automated WhatsApp reminders — one engine, configurable per business type.',
      decisions: [
        '3-layer tenant isolation: Row Level Security + composite FKs + business_id on every table.',
        'Double-booking prevented at the database with a PostgreSQL EXCLUDE constraint (not in app code).',
        'Availability modeled as a pure domain function; async jobs/outbox live in PostgreSQL (no external broker).',
        '21 ADRs documenting tradeoffs; migration-guarded schema and reproducible test environment.'
      ],
      evidence: ['465 tests and 93% coverage (reported project metric); repo also includes a large Postgres-backed suite (integration/tenancy/concurrency).', '21 Architecture Decision Records.', 'CI: lint + typecheck (critical paths) + pytest.', 'Free-tier deploy profile: Cloudflare + Render + Neon.']
    },
    es: {
      name: 'Tempus',
      tagline: 'SaaS multi-tenant de turnos y recordatorios por WhatsApp.',
      problem: 'Los negocios necesitan gestionar turnos y recordatorios sin dobles reservas ni mezclar datos entre clientes (tenants).',
      solution: 'Un SaaS multi-rubro (estética, salud, servicios profesionales) con reserva pública, panel de administración y recordatorios automáticos por WhatsApp — un solo motor, configurable por rubro.',
      decisions: [
        'Aislamiento en 3 capas: Row Level Security + FKs compuestas + business_id en cada tabla.',
        'Doble reserva prevenida en la base con una restricción EXCLUDE de PostgreSQL (no en código).',
        'Disponibilidad como función pura de dominio; jobs/outbox asíncronos en PostgreSQL (sin broker externo).',
        '21 ADRs documentando tradeoffs; esquema protegido por migraciones y entorno de tests reproducible.'
      ],
      evidence: ['465 tests y 93% de cobertura (métrica reportada del proyecto); el repo también incluye una suite amplia sobre Postgres (integración/tenancy/concurrencia).', '21 registros de decisiones de arquitectura (ADRs).', 'CI: lint + typecheck (rutas críticas) + pytest.', 'Perfil de despliegue free-tier: Cloudflare + Render + Neon.']
    }
  },
  {
    id: 'libreinmuebles',
    featured: true,
    repo: 'https://github.com/alesioandresv-ops/LibresInmuebles',
    image: '/images/libreinmuebles-cover.svg',
    imageAlt: 'LibreInmuebles project visual',
    tags: ['FastAPI','React 19','Supabase','Vercel','JWT','Pytest'],
    accent: '#7c8cff',
    en: {
      name: 'LibreInmuebles',
      tagline: 'P2P real-estate marketplace — direct owner, no middlemen.',
      problem: 'Owners and seekers needed a way to connect directly without intermediaries, while keeping trust and preventing abuse/duplicates.',
      solution: 'A full-stack marketplace with search & filters, property CRUD, in-app chat, community moderation, and anti-fraud/anti-duplicate rules — shipped to production.',
      decisions: [
        'Role-based access (owner/seeker/staff) with JWT auth and protected routes.',
        'Anti-duplicate controls: listing limits, repeated-title/WhatsApp checks, and SHA-256 image hash detection.',
        'Durable media on Supabase Storage (avoids ephemeral filesystem) + transactional email via provider API.',
        'Layered backend (routes → services → repositories → models) with selectinload to avoid N+1.'
      ],
      evidence: ['137 backend tests + 53 frontend tests (Vitest) and production build passing.', 'Deployed: Render (API) + Supabase (DB/Storage) + Vercel (SPA).', 'Smoke-test script against production and Alembic migrations on boot.']
    },
    es: {
      name: 'LibreInmuebles',
      tagline: 'Marketplace inmobiliario P2P — dueño directo, sin intermediarios.',
      problem: 'Dueños y buscadores necesitaban conectarse directo sin intermediarios, manteniendo confianza y evitando abuso/duplicados.',
      solution: 'Marketplace full-stack con búsqueda y filtros, CRUD de publicaciones, chat in-app, moderación comunitaria y reglas anti-fraude/anti-duplicados — llevado a producción.',
      decisions: [
        'Acceso por roles (propietario/buscador/staff) con JWT y rutas protegidas.',
        'Controles anti-duplicado: límites de publicaciones, control de título/WhatsApp repetido y hash SHA-256 de imágenes.',
        'Media durable en Supabase Storage (evita filesystem efímero) + email transaccional vía API del proveedor.',
        'Backend en capas (routes → services → repositories → models) con selectinload para evitar N+1.'
      ],
      evidence: ['137 tests backend + 53 frontend (Vitest) y build de producción en verde.', 'Desplegado: Render (API) + Supabase (DB/Storage) + Vercel (SPA).', 'Script de smoke tests contra producción y migraciones Alembic al iniciar.']
    }
  },
  {
    id: 'van',
    featured: true,
    repo: 'https://github.com/alesioandresv-ops/VAN',
    image: '/images/van.png',
    imageAlt: 'VAN ride platform',
    tags: ['Flask','MySQL','Leaflet.js','Realtime APIs','Pytest'],
    accent: '#4ea8f2',
    en: {
      name: 'VAN',
      tagline: 'Ride-request platform (motorbike & car) with live location.',
      problem: 'Coordinate passengers and drivers in real time: requests, acceptance, trip lifecycle, location and pricing.',
      solution: 'A ride-hailing platform with passenger/driver flows, live driver location on a map, trip state machine, fare calculation, and ratings.',
      decisions: [
        'Explicit trip lifecycle: requested → accepted → ongoing → completed/cancelled.',
        'JSON APIs for driver location, availability, nearby drivers, accept/reject and ratings; geocoding via Nominatim/OSM.',
        'Security by default: CSRF on mutating routes, auth guards, input sanitization, verified email flow.',
        'Pytest suite on in-memory SQLite; deploy-ready (Railway/Docker) with migration-on-start.'
      ],
      evidence: ['Automated tests (pytest, in-memory SQLite, fresh app per test).', 'CSRF-protected JSON+HTML mutation endpoints.', 'Deploy profile: Railway/Docker + Caddy/Cloudflare Tunnel options.']
    },
    es: {
      name: 'VAN',
      tagline: 'Plataforma de solicitud de viajes (moto y auto) con ubicación en vivo.',
      problem: 'Coordinar pasajeros y conductores en tiempo real: solicitudes, aceptación, ciclo de vida del viaje, ubicación y tarifa.',
      solution: 'Plataforma tipo ride-hailing con flujos de pasajero/conductor, ubicación en mapa, máquina de estados del viaje, cálculo de tarifa y calificaciones.',
      decisions: [
        'Ciclo de vida explícito: requested → accepted → ongoing → completed/cancelled.',
        'APIs JSON para ubicación, disponibilidad, conductores cercanos, aceptar/rechazar y calificaciones; geocoding con Nominatim/OSM.',
        'Seguridad por defecto: CSRF en mutaciones, guards de auth, sanitización de input y verificación de email.',
        'Suite pytest sobre SQLite en memoria; lista para deploy (Railway/Docker) con migración al iniciar.'
      ],
      evidence: ['Tests automatizados (pytest, SQLite en memoria, app fresca por test).', 'Endpoints de mutación protegidos con CSRF (JSON+HTML).', 'Perfil de despliegue: Railway/Docker + opciones Caddy/Cloudflare Tunnel.']
    }
  },
  {
    id: 'fuel-route',
    featured: true,
    repo: 'https://github.com/alesioandresv-ops/fuel-route-optimizer-api',
    image: '/images/fuel-route-cover.svg',
    imageAlt: 'Fuel route optimizer diagram',
    tags: ['Django','DRF','Optimization','Geo APIs','Pytest'],
    accent: '#f2c94e',
    en: {
      name: 'Fuel Route Optimizer API',
      tagline: 'Cost-aware route & refueling planner (USA).',
      problem: 'Plan a US driving route and refueling stops that respect vehicle range/MPG while minimizing fuel cost, using imperfect real-world price data.',
      solution: 'A REST API that computes the route, finds candidate fuel stations, and recommends feasible/cost-aware refueling stops with transparent cost and data-quality reporting.',
      decisions: [
        'Cost-aware dynamic programming when station prices exist; feasibility/min-stops fallback when they don’t.',
        'Real in-process cache and measured external-call counters (route/POI) for performance and honesty.',
        'Data-quality first: CSV prices kept as traceable references (no invented station-price matches), explicit assumptions.',
        'Geometry/GeoJSON response so any client can render the route; strict US coordinate validation.'
      ],
      evidence: ['108 automated tests (services, serializers, optimizer, API behavior).', 'Postman collection for demo requests.', 'Measured live case documented in README (Miami–Orlando).']
    },
    es: {
      name: 'Fuel Route Optimizer API',
      tagline: 'Planificador de ruta y recarga consciente del costo (EE.UU.).',
      problem: 'Planificar una ruta en EE.UU. y paradas de carga respetando autonomía/MPG y minimizando costo, usando datos de precios imperfectos.',
      solution: 'API REST que calcula la ruta, detecta estaciones candidatas y recomienda paradas factibles/óptimas en costo, con reporte transparente de costos y calidad de datos.',
      decisions: [
        'Programación dinámica consciente de costo cuando hay precios; fallback por factibilidad/mínimas paradas cuando no.',
        'Caché real en proceso y conteo medido de llamadas externas (ruta/POI) por performance y honestidad.',
        'Calidad de datos primero: precios CSV como referencia trazable (sin inventar matches), supuestos explícitos.',
        'Respuesta con geometría/GeoJSON para que cualquier cliente dibuje la ruta; validación estricta de coordenadas US.'
      ],
      evidence: ['108 tests automatizados (servicios, serializers, optimizador, API).', 'Colección Postman para demo.', 'Caso real medido documentado en el README (Miami–Orlando).']
    }
  },
  {
    id: 'bromatologia',
    featured: false,
    repo: 'https://github.com/alesioandresv-ops/Sistema-de-Control-De-Bromatologia',
    image: '/images/bromatologia-dashboard.png',
    imageAlt: 'Bromatologia dashboard',
    tags: ['PHP 8','MySQL','PDO','RBAC','Security'],
    accent: '#7ce67c',
    en: {
      name: 'Bromatología',
      tagline: 'Municipal food-safety management system (end-to-end).',
      problem: 'A municipal team needed to replace fragmented records with a traceable, secure workflow for inspections and official reports.',
      solution: 'An internal web system for businesses, inspections, checklists, printable A4 inspection reports (actas), follow-ups, and KPI dashboards/CSV export.',
      decisions: [
        'Security controls: PDO prepared statements, CSRF, hardened sessions, login rate limiting, RBAC.',
        'Relational model for checklist outcomes per requirement (traceable, auditable).',
        'Server-rendered PHP with explicit SQL — small, auditable, framework-free.',
      ],
      evidence: ['Complete end-to-end modules in production-like internal use.', 'Documented security model and data model in README.', 'Real screenshots (login/dashboard/reports/acta).']
    },
    es: {
      name: 'Bromatología',
      tagline: 'Sistema municipal de control bromatológico (end-to-end).',
      problem: 'Un equipo municipal necesitaba reemplazar registros dispersos por un flujo trazable y seguro para inspecciones y actas.',
      solution: 'Sistema web interno para comercios, inspecciones, checklists, actas A4 imprimibles, seguimiento y dashboard de KPIs/exportación CSV.',
      decisions: [
        'Controles de seguridad: PDO prepared statements, CSRF, sesiones endurecidas, rate limit de login, RBAC.',
        'Modelo relacional para resultados por requisito (trazable y auditable).',
        'PHP server-rendered con SQL explícito — chico, auditable, sin framework.',
      ],
      evidence: ['Módulos completos end-to-end de uso interno.', 'Modelo de seguridad y de datos documentados en el README.', 'Capturas reales (login/dashboard/reportes/acta).']
    }
  },
  {
    id: 'pos-quiosco',
    featured: false,
    repo: 'https://github.com/alesioandresv-ops',
    image: '/images/pos-cover.svg',
    imageAlt: 'POS desktop app visual',
    tags: ['Python','Tkinter','SQLite'],
    accent: '#c49cff',
    en: {
      name: 'POS Quiosco',
      tagline: 'Desktop point-of-sale for a small kiosk.',
      problem: 'A kiosk needed a simple, offline way to manage products, sales and stock.',
      solution: 'A lightweight desktop POS with product CRUD, cart/checkout, automatic stock control and daily cash report — single-file Python app over SQLite.',
      decisions: ['Offline-first local SQLite storage.', 'Keyboard/touch-friendly simple UI for fast checkout.'],
      evidence: ['Working desktop application (Python/Tkinter + SQLite).']
    },
    es: {
      name: 'POS Quiosco',
      tagline: 'Punto de venta de escritorio para un quiosco.',
      problem: 'Un quiosco necesitaba una forma simple y offline de manejar productos, ventas y stock.',
      solution: 'POS de escritorio liviano con CRUD de productos, carrito/cobro, control de stock automático y cierre de caja — app Python de un solo archivo sobre SQLite.',
      decisions: ['Almacenamiento local SQLite, funciona offline.', 'UI simple apta para teclado/táctil y cobro rápido.'],
      evidence: ['Aplicación de escritorio funcional (Python/Tkinter + SQLite).']
    }
  }
];

export const skillGroups = [
  { icon: '⌘', en: 'Languages', es: 'Lenguajes', items: ['Python','JavaScript','TypeScript','PHP','Java','SQL','Dart','HTML5','CSS3'] },
  { icon: '⚙', en: 'Backend & APIs', es: 'Backend y APIs', items: ['Flask','FastAPI','Django','Node.js','Laravel','PHP OOP','REST APIs','Webhooks','SQLAlchemy'] },
  { icon: '◫', en: 'Frontend & Web', es: 'Frontend y Web', items: ['React','React 19','Vue.js','Tailwind CSS','Vite','Leaflet.js'] },
  { icon: '▣', en: 'Mobile & Desktop', es: 'Móvil y Escritorio', items: ['Flutter','Dart','Tkinter','Android Studio','APK builds','Physical device testing'] },
  { icon: '⛁', en: 'Databases', es: 'Bases de datos', items: ['PostgreSQL','MySQL','SQLite','PostGIS','MongoDB','Firebase','SQLAlchemy ORM'] },
  { icon: '✦', en: 'AI & Automation', es: 'IA y Automatización', items: ['OpenAI API','Google Gemini API','Anthropic Claude API','AI agents','RAG','Vector DBs','Prompt Engineering','n8n','AI QA / evals'] },
  { icon: '◉', en: 'IoT & Embedded', es: 'IoT y Embebidos', items: ['ESP32','MQTT','Mosquitto','Serial USB','Sensors','Hardware-software integration'] },
  { icon: '☁', en: 'DevOps & Cloud', es: 'DevOps y Cloud', items: ['Docker','Docker Compose','Git','GitHub','GitHub Actions','CI/CD','GCP'] },
  { icon: '✓', en: 'Testing & QA', es: 'Testing y QA', items: ['Pytest','Unit tests','Integration tests','Coverage','QA','SonarQube','Jira'] },
  { icon: '⌖', en: 'Geo & Maps', es: 'Geo y Mapas', items: ['PostGIS','Leaflet.js','OpenStreetMap','Geolocation'] },
];
