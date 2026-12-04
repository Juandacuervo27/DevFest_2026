export const TRACKS = [
  { id: 'todas', label: 'Todas las sesiones', color: '#4285F4' },
  {
    id: 'ponencias',
    label: 'Ponencias',
    color: '#4285F4',
    description: 'La jornada comenzó con una keynote y continuó con 14 ponencias de 40 minutos.',
  },
  {
    id: 'talleres',
    label: 'Talleres',
    color: '#34A853',
    description: 'Se realizaron 12 talleres prácticos de 90 minutos en tres bloques paralelos.',
  },
];

export const CONFERENCES = [
  {
    id: 'bienvenida-keynote',
    time: '09:00–09:30',
    duration: '30 min',
    trackId: 'ponencias',
    trackLabel: 'Ponencias',
    format: 'Keynote',
    room: 'Auditorio David Mejía',
    photo: '/images/galeria/Foto 21 Galeria.jpeg',
    title: 'Bienvenida & Keynote',
    summary: 'La jornada comenzó con la bienvenida y la keynote de apertura.',
    details:
      'El equipo de GDG Bogotá dio la bienvenida, orientó a quienes llegamos sobre los espacios del evento y explicó cómo elegir entre las charlas y los talleres que se realizarían en paralelo.',
    speakerIds: [],
    tags: ['Apertura'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://docs.google.com/presentation/d/1NM2WTDA6oxHEjUMPHqQQffNhL25qjx_gi27I4L-CrDI/edit',
      },
    ],
  },
  {
    id: 'ponencia-google-adk',
    time: '09:30–10:10',
    duration: '40 min',
    trackId: 'ponencias',
    trackLabel: 'Ponencias',
    format: 'Ponencia',
    room: 'Auditorio David Mejía',
    photo: '/images/conferencias/Del prpmpt al sistema.png',
    title: 'Del prompt al sistema: construye y orquesta agentes con Google ADK',
    summary:
      'La ponencia mostró cómo diseñar y coordinar un equipo de agentes con Google ADK, asignando funciones y supervisando su trabajo.',
    details:
      'Con Google ADK se exploró un flujo multiagente en el que unos agentes investigaban, otros redactaban y otros revisaban el contenido. La coordinación compartía contexto y mantenía aprobación humana; el ejercicio dejó un prototipo que podía adaptarse a distintos procesos.',
    speakerIds: ['spk-mayra-rodriguez'],
    tags: ['Google ADK', 'Agentes'],
    resources: [
      {
        label: 'Ver guía',
        url: 'https://mayrascript.github.io/multiagent-adk-workshop/',
      },
    ],
  },
  {
    id: 'ponencia-claude-legaltech',
    time: '09:30–10:10',
    duration: '40 min',
    trackId: 'ponencias',
    trackLabel: 'Ponencias',
    format: 'Ponencia',
    room: 'Nexus',
    photo: '/images/conferencias/La abogada que construye con IA.png',
    title: 'La abogada que construye con IA: lo que hice con Claude y cómo blindarlo legalmente',
    summary:
      'La charla relató cómo se utilizó Claude para desarrollar una solución y revisar sus aspectos legales.',
    details:
      'La ponente contó cómo construyó con Claude un CRM para su firma, automatizó documentos legales y creó agentes para atender a sus clientes. También explicó los cuidados jurídicos de un producto LegalTech: tratamiento de datos personales, la Circular 002 de la SIC y riesgos que conviene revisar desde el diseño.',
    speakerIds: ['spk-alexandra-gordillo'],
    tags: ['LegalTech', 'Claude', 'Derecho Digital'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://docs.google.com/presentation/d/11PJ34uSGD_Ui0g10QW2hLPJ1knv88lBd/edit?usp=sharing&ouid=113637944507730292159&rtpof=true&sd=true',
      },
    ],
  },
  {
    id: 'taller-granja-agentes',
    time: '09:30–11:00',
    duration: '90 min',
    trackId: 'talleres',
    trackLabel: 'Talleres',
    format: 'Taller',
    room: 'Adportas 416 · Salón Workshops 1',
    photo: '/images/conferencias/Granja de agentes.jpg',
    title: 'Granja de Agentes: ¡La IA también necesita un equipo!',
    summary:
      'El taller mostró cómo un equipo de agentes preparó contenido para video con investigación, revisión y supervisión humana.',
    details:
      'El ejercicio organizó varios agentes con responsabilidades distintas: un orquestador coordinaba el trabajo, un Explorer investigaba, un Shadow contrastaba hallazgos y un Juez evaluaba decisiones. Con Google Antigravity, Gemini y AppSheet, el grupo aplicó ese esquema a la creación de contenido para video y revisó cómo mantener supervisión humana y costos controlados.',
    speakerIds: ['spk-leonardo-del-valle'],
    tags: ['Google Workspace', 'AppSheet', 'Agentes'],
    resources: [
      {
        label: 'Ver repositorio',
        url: 'https://github.com/GDE-AppSheet/Granja-de-Agentes',
      },
    ],
  },
  {
    id: 'taller-escuadrones-antigravity',
    time: '09:30–11:00',
    duration: '90 min',
    trackId: 'talleres',
    trackLabel: 'Talleres',
    format: 'Taller',
    room: 'Adportas 421 · Salón Workshops 2',
    photo: '/images/conferencias/Escuadrones Agénticos en Antigravity.jpg',
    title: 'Escuadrones Agénticos en Antigravity: De SDD a ODD con Gemini Hydrogen y Carbon',
    summary:
      'El taller exploró la organización de escuadrones agénticos en Antigravity, desde SDD hasta ODD con Gemini Hydrogen y Carbon.',
    details:
      'La práctica pasó de un desarrollo guiado por especificaciones (SDD) a un enfoque orgánico (ODD), con topologías de agentes que podían adaptarse al trabajo. Se separaron workers rápidos con Gemini Hydrogen de un agente crítico independiente con Gemini Carbon, y se trabajó con contextos aislados y Agent Skills modulares para reducir errores y uso innecesario de tokens.',
    speakerIds: ['spk-andres-contreras'],
    tags: ['Antigravity', 'Gemini', 'Agentes'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://docs.google.com/presentation/d/1QIZOtRAigazcJ1pwL2c-eed9nY9AzJbYZMqm1b4o4eg/edit?usp=sharing',
      },
    ],
  },
  {
    id: 'taller-gemini-falco-swift',
    time: '09:30–11:00',
    duration: '90 min',
    trackId: 'talleres',
    trackLabel: 'Talleres',
    format: 'Taller',
    room: 'Adportas 422 · Salón Workshops 3',
    photo: '/images/conferencias/build smarter Ai with Gemini.jpg',
    title: 'Build smarter AI with Gemini and Falco-Swift',
    summary:
      'Durante el taller se construyó un sistema RAG que clasificó consultas y comparó su latencia, recuperación y consumo de modelos.',
    details:
      'El pipeline usó un modelo compacto para clasificar cada consulta y decidir cómo buscar antes de generar la respuesta. Luego Gemini produjo respuestas fundamentadas en la información recuperada; el ejercicio comparó esta estrategia con un RAG de referencia usando latencia, calidad de recuperación y consumo del modelo.',
    speakerIds: ['spk-zaid-pantoja'],
    tags: ['Gemini', 'RAG', 'IA'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://docs.google.com/presentation/d/12ywrvr-NNRamBSA7BUZ81xXBKq1te5iM/edit?usp=sharing&ouid=113637944507730292159&rtpof=true&sd=true',
      },
    ],
  },
  {
    id: 'taller-workspace-apps-script',
    time: '09:30–11:00',
    duration: '90 min',
    trackId: 'talleres',
    trackLabel: 'Talleres',
    format: 'Taller',
    room: 'Adportas 417 · Salón Workshops 4',
    photo: '/images/conferencias/Automatiza Google Workspace con AI.jpg',
    title: 'Automatiza Google Workspace con AI Studio y Apps Script, sin gastar IA en cada uso',
    summary:
      'El taller convirtió datos de Sheets en correos, documentos y presentaciones mediante un flujo preparado en AI Studio y ejecutado desde Apps Script.',
    details:
      'Se preparó una aplicación en Google AI Studio para crear correos con formato, informes en Docs y presentaciones en Slides a partir de plantillas y datos de Sheets. Apps Script ejecutó el flujo cuando se necesitaba, sin volver a consumir IA en cada uso; el patrón podía reutilizarse en procesos como cursos, inventarios, vehículos o trámites.',
    speakerIds: ['spk-pablo-ardila', 'spk-cesar-lopez'],
    tags: ['Google Workspace', 'AI Studio', 'Apps Script'],
    resources: [
      {
        label: 'Ver materiales',
        url: 'https://drive.google.com/drive/folders/1LgaAOxRKPoEx2xD383qJpMg9is0H2CXD?usp=sharing',
      },
    ],
  },
  {
    id: 'ponencia-voice-agents',
    attended: true,
    time: '10:15–10:55',
    duration: '40 min',
    trackId: 'ponencias',
    trackLabel: 'Ponencias',
    format: 'Ponencia',
    room: 'Auditorio David Mejía',
    photo: '/images/conferencias/Talk to the Web.jpg',
    title: 'Talk to the Web: Building Hybrid Voice Agents with Gemini and Antigravity CLI',
    summary:
      'La ponencia mostró cómo crear un agente de voz que escuchaba y respondía desde el navegador, además de incorporar idiomas y voces con Gemini Live API.',
    details:
      'La charla combinó las capacidades integradas del navegador y Chrome para escuchar, interpretar y responder con voz, con Gemini Live API para ampliar idiomas y opciones de voz. También se revisaron buenas prácticas para invocar servicios de forma segura desde el navegador.',
    attendeeNote:
      'Nos llamó la atención que el navegador pudiera escuchar y responder directamente, y que Gemini Live API ampliara idiomas y voces. Nos llevamos la idea de pensar la voz como parte de la experiencia web.',
    speakerIds: ['spk-luis-aviles'],
    tags: ['Gemini', 'Agentes de voz', 'Web'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://drive.google.com/file/d/1B1Ruh5U10Jd5J5pQ9ZSQj9JbkgpEaBph/view?usp=sharing',
      },
    ],
  },
  {
    id: 'ponencia-agent-skills-angular',
    attended: true,
    time: '10:15–10:55',
    duration: '40 min',
    trackId: 'ponencias',
    trackLabel: 'Ponencias',
    format: 'Ponencia',
    room: 'Nexus',
    photo: '/images/conferencias/Lo que nos revelan los Agent Skills de Angular.jpg',
    title: 'Lo que nos revelan los Agent Skills de Angular',
    summary:
      'La ponencia revisó qué incluían los Agent Skills del equipo de Angular, cómo daban contexto técnico a los agentes y qué implicaba incorporarlos a un proyecto.',
    details:
      'La sesión mostró por qué los prompts aislados se quedan cortos cuando un agente trabaja en una base de código y ejecuta tareas complejas. Se revisó cómo los Agent Skills de Angular aportan contexto técnico estructurado, qué contienen y qué aspectos considerar al adoptarlos en proyectos frontend.',
    attendeeNote:
      'Vimos cómo los Agent Skills pueden darle a un agente contexto técnico de Angular para trabajar con más criterio dentro de un proyecto.',
    speakerIds: ['spk-alejandro-cuba'],
    tags: ['Angular', 'Agent Skills', 'Frontend'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://docs.google.com/presentation/d/1EpjlfOX0dicmi4j5yQTL07698Dqc9L0dyTd5mYb0ags/edit?usp=drivesdk',
      },
    ],
  },
  {
    id: 'ponencia-prototipo-produccion',
    time: '11:15–11:55',
    duration: '40 min',
    trackId: 'ponencias',
    trackLabel: 'Ponencias',
    format: 'Ponencia',
    room: 'Auditorio David Mejía',
    photo: '/images/conferencias/Del prototipo con IA a producción.jpg',
    title: 'Del prototipo con IA a producción: el criterio que no se automatiza',
    summary:
      'La sesión analizó qué necesitaba un prototipo creado con IA para llegar a producción y abordó accesibilidad, seguridad, verificación y costos.',
    details:
      'A partir de ejemplos de proyectos reales, se contrastó una demo que funciona con un producto confiable. La revisión incluyó accesibilidad, seguridad, manejo de errores, verificación de resultados y costos, además de cómo dar contexto claro a la IA y evaluar críticamente lo que genera.',
    speakerIds: ['spk-andres-garcia'],
    tags: ['Producción', 'Accesibilidad', 'Seguridad'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://tech-andgar.me/es/posts/del-prototipo-con-ia-a-produccion/diapositivas.es.pdf',
      },
    ],
  },
  {
    id: 'ponencia-terminal-agents',
    time: '11:15–11:55',
    duration: '40 min',
    trackId: 'ponencias',
    trackLabel: 'Ponencias',
    format: 'Ponencia',
    room: 'Nexus',
    photo: '/images/conferencias/La terminal como Escuela Jujutsu.jpg',
    title: 'La terminal como Escuela Jujutsu: un clan de agentes para tu SDLC, en cualquier stack',
    summary:
      'La charla mostró cómo organizar agentes de terminal con permisos distintos para programar, auditar y revisar cambios, con plantillas y un caso de Flutter en producción.',
    details:
      'La propuesta convirtió la terminal en un flujo de trabajo con agentes especializados: uno podía programar, otro auditar sin escribir y una revisión obligatoria verificaba los cambios, incluso con un segundo modelo como juez. Un caso de una aplicación Flutter en producción ilustró cómo evitar errores arquitectónicos y reutilizar las plantillas en distintos stacks.',
    speakerIds: ['spk-carlos-daniel-munoz'],
    tags: ['Agentes', 'SDLC', 'Flutter'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://docs.google.com/presentation/d/1XavRIJaJLS6qcpocOj-AeH4pw8z7B3A6/edit?usp=sharing&ouid=110841213947432635508&rtpof=true&sd=true',
      },
    ],
  },
  {
    id: 'taller-agentes-workspace-paralelo',
    time: '11:15–12:45',
    duration: '90 min',
    trackId: 'talleres',
    trackLabel: 'Talleres',
    format: 'Taller',
    room: 'Adportas 416 · Salón Workshops 1',
    photo: '/images/conferencias/Agentes en paralelo en Google Workspace.jpg',
    title: 'Agentes en paralelo en Google Workspace: el público pone la carga',
    summary:
      'Cinco agentes procesaron en paralelo solicitudes del público: clasificaron, extrajeron datos, calcularon plazos, redactaron respuestas y revisaron riesgos.',
    details:
      'Con solicitudes tipo PQRS enviadas en vivo, se construyó un equipo de cinco agentes con Gemini: clasificación, extracción de datos, cálculo de plazos legales, redacción y auditoría de riesgos e inyección de instrucciones. Forms, Sheets, Apps Script y Gemini API permitieron coordinar el flujo sin instalar herramientas adicionales.',
    speakerIds: ['spk-ana-milena-alonso'],
    tags: ['Google Workspace', 'Agentes', 'Automatización'],
    resources: [
      {
        label: 'Ver video',
        url: 'https://drive.google.com/file/d/1X-On25_-1czI2F2qCpW2LV_qJ2vgB1pC/view?usp=sharing',
      },
    ],
  },
  {
    id: 'taller-diseno-plastilina',
    attended: true,
    time: '11:15–12:45',
    duration: '90 min',
    trackId: 'talleres',
    trackLabel: 'Talleres',
    format: 'Taller',
    room: 'Adportas 421 · Salón Workshops 2',
    photo: '/images/conferencias/Diseño Nivel Plastilina.jpg',
    title: 'Diseño Nivel Plastilina: Agentes de IA y Telemetría Pasiva sin Fricción',
    summary:
      'El taller conectó una aplicación React Native con Pub/Sub y Cloud Run; un agente en Vertex AI supervisó el flujo y analizó su telemetría.',
    details:
      'La práctica recorrió una arquitectura de telemetría pasiva desde la captura ligera en React Native/Expo hasta la ingesta distribuida en Pub/Sub y el procesamiento serverless en Cloud Run. Un agente supervisor en Vertex AI analizó los datos en tiempo real; separar estos componentes ayudó a gobernar los flujos y reducir fricción en producción.',
    attendeeNote:
      'Este taller nos mostró el recorrido completo de la telemetría: desde una app móvil hasta los servicios de Google Cloud y el análisis del agente en tiempo real.',
    speakerIds: ['spk-j-zinc'],
    tags: ['React Native', 'Vertex AI', 'Telemetría'],
  },
  {
    id: 'taller-operaciones-politica-publica',
    attended: true,
    time: '11:15–12:45',
    duration: '90 min',
    trackId: 'talleres',
    trackLabel: 'Talleres',
    format: 'Taller',
    room: 'Adportas 422 · Salón Workshops 3',
    photo: '/images/conferencias/Como se optimizan operaciones empresariales.jpg',
    title: 'Como se optimizan operaciones empresariales y se define política pública',
    summary:
      'El taller exploró cómo elegir ubicaciones para hospitales y planificar cadenas de suministro con investigación de operaciones, Colab, OR-Tools y datos de Open Buildings.',
    details:
      'La sesión aplicó investigación de operaciones a dos problemas concretos: estimar ubicaciones para hospitales con datos de Open Buildings y optimizar procesos de logística, plantas y cadenas de suministro. Colab, Google OR-Tools y herramientas de desarrollo asistido permitieron plantear restricciones y comparar alternativas para decisiones empresariales y de política pública.',
    attendeeNote:
      'Nos llevamos un ejemplo concreto de cómo los datos y la optimización pueden orientar tanto la ubicación de hospitales como decisiones logísticas.',
    speakerIds: ['spk-daniel-esteban-lopez'],
    tags: ['Ciencia de datos', 'OR-Tools', 'Política pública'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://docs.google.com/presentation/d/1bSYfXjr4MPaFst6S8AbARJI5tM200S-YjPzkFW_3Cbg/edit?usp=sharing',
      },
    ],
  },
  {
    id: 'taller-orquestacion-antigravity',
    time: '11:15–12:45',
    duration: '90 min',
    trackId: 'talleres',
    trackLabel: 'Talleres',
    format: 'Taller',
    room: 'Adportas 417 · Salón Workshops 4',
    photo: '/images/conferencias/Orquestación de Enjambres Agénticos.png',
    title: 'Orquestación de Enjambres Agénticos, Lifecycle Hooks y Flujos Deterministas en Google Antigravity',
    summary:
      'El taller abordó la orquestación de enjambres agénticos, los Lifecycle Hooks y los flujos deterministas en Google Antigravity.',
    details:
      'Sobre un repositorio base se configuraron hooks PreToolUse y PostToolUse con scripts de Python, y se coordinaron agentes paralelos en un tablero compartido. La práctica también exploró contextos amplios, agentes remotos en la nube y auditoría visual con navegador, para pasar de asistentes lineales a flujos más controlables.',
    speakerIds: ['spk-jeefry-archila'],
    tags: ['Google Antigravity', 'Agentes'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://drive.google.com/file/d/1Z-suw3ySDarEneEV97I4pszVety7y7pC/view?usp=sharing',
      },
    ],
  },
  {
    id: 'ponencia-agentes-nube',
    time: '12:00–12:40',
    duration: '40 min',
    trackId: 'ponencias',
    trackLabel: 'Ponencias',
    format: 'Ponencia',
    room: 'Auditorio David Mejía',
    photo: '/images/conferencias/Tu agente, de tu laptop a la nube.jpg',
    title: 'Tu agente, de tu laptop a la nube: herramientas para crearlo y dónde ejecutarlo',
    summary:
      'La ponencia comparó modelos, protocolos y servicios para desplegar agentes y presentó criterios para elegir una arquitectura según costos, escala, control y uso de GPU.',
    details:
      'El recorrido conectó frameworks como ADK, protocolos como MCP y A2A, modelos como Gemini, Gemma y Nemotron, y opciones de ejecución como Cloud Run, GKE y Agent Runtime. La comparación ayudó a entender qué cambia entre experimentar en un portátil y operar un agente en producción, y cómo decidir según costo, escala, control y necesidad de GPU.',
    speakerIds: ['spk-juan-pablo-guerra'],
    tags: ['Agentes', 'Cloud', 'Arquitectura'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://tu-agente-bogota.vercel.app/#/01-portada',
      },
    ],
  },
  {
    id: 'ponencia-interfaces-intencion',
    time: '12:00–12:40',
    duration: '40 min',
    trackId: 'ponencias',
    trackLabel: 'Ponencias',
    format: 'Ponencia',
    room: 'Nexus',
    photo: '/images/conferencias/Interfaces que entienden lo que queremos hacer.jpg',
    title: 'Interfaces que entienden lo que queremos hacer',
    summary:
      'La charla mostró cómo un modelo de decisión interpretaba la intención de una persona en el navegador, mediante un videojuego con instrucciones en vivo.',
    details:
      'La sesión comparó los modelos de decisión con la IA generativa y explicó cómo interpretar intenciones e integrarlas en aplicaciones web. También consideró alternativas, costos y ejecución en el navegador; una demostración con personajes de videojuego mostró cómo podían responder a instrucciones en vivo.',
    speakerIds: ['spk-agustin-barrientos'],
    tags: ['Interfaces', 'Web', 'UX'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://agustinbarrientos.com/talks/interfaces-that-understand-what-we-want-to-do/2026-11-28/slides',
      },
    ],
  },
  {
    id: 'ponencia-webmcp-herramientas',
    time: '14:00–14:40',
    duration: '40 min',
    trackId: 'ponencias',
    trackLabel: 'Ponencias',
    format: 'Ponencia',
    room: 'Auditorio David Mejía',
    photo: '/images/conferencias/Más allá del scraping del DOM.jpg',
    title: 'Más allá del scraping del DOM: Herramientas tipadas para agentes del navegador con WebMCP',
    summary:
      'Tres demostraciones mostraron cómo exponer herramientas tipadas con WebMCP, reutilizar la validación de una interfaz y pedir confirmación antes de acciones críticas.',
    details:
      'En lugar de depender del scraping del DOM, WebMCP expuso funciones del sitio como herramientas tipadas con JSON Schema. Las demostraciones compartieron estado y validaciones entre la interfaz y el agente, devolvieron errores estructurados para facilitar reintentos y pausaron acciones sensibles hasta recibir confirmación humana.',
    speakerIds: ['spk-sebastian-gomez'],
    tags: ['WebMCP', 'Agentes', 'Web'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://docs.google.com/presentation/d/1knGzVBAkseTbnCO5M_NUTzLr5jNFiaY9THiv5BvwXTs/edit?slide=id.p21#slide=id.p21',
      },
    ],
  },
  {
    id: 'ponencia-ingenieria-agentes',
    time: '14:00–14:40',
    duration: '40 min',
    trackId: 'ponencias',
    trackLabel: 'Ponencias',
    format: 'Ponencia',
    room: 'Nexus',
    photo: '/images/galeria/Foto 21 Galeria.jpeg',
    title: 'Más autonomía, menos micromanagement: ingeniería para agentes de IA',
    summary:
      'La charla abordó prácticas de ingeniería para dar más autonomía a los agentes de IA y reducir la supervisión manual.',
    details:
      'Se revisaron worktrees aislados, linters que hacen cumplir arquitectura y convenciones, y herramientas que permiten a los agentes ejecutar y probar proyectos. La sesión propuso convertir problemas recurrentes en herramientas deterministas, skills reutilizables y documentación actualizada, confiando en resultados verificables en vez de supervisar cada paso.',
    speakerIds: ['spk-alfonso-lopez'],
    tags: ['Agentes', 'Ingeniería de software'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://docs.google.com/presentation/d/1MOj723TOoqB8qdJBrw9RuYWyt9yJzYgE6oxzZG7FZwc/edit?usp=sharing',
      },
    ],
  },
  {
    id: 'taller-blender-3d',
    time: '14:00–15:30',
    duration: '90 min',
    trackId: 'talleres',
    trackLabel: 'Talleres',
    format: 'Taller',
    room: 'Adportas 416 · Salón Workshops 1',
    photo: '/images/conferencias/Del prompt al render.jpg',
    title: 'Del prompt al render: crea escenas 3D con IA en Blender',
    summary:
      'El taller exploró cómo pasar de instrucciones de texto a escenas 3D creadas con IA en Blender.',
    details:
      'Con MCP, un agente recibió instrucciones de texto e imágenes para crear objetos, escenarios y animaciones en Blender. La actividad combinó una demostración con un reto práctico para experimentar con el proceso creativo; no era necesario tener experiencia previa en modelado 3D.',
    speakerIds: ['spk-edwar-diaz'],
    tags: ['Blender', '3D', 'IA generativa'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://docs.google.com/presentation/d/1DQa1zbKvwNa_ppAQmyRWOft0V5wlYmAJNTVZhYamcJA/edit?usp=sharing',
      },
    ],
  },
  {
    id: 'taller-adk-analista-datos',
    time: '14:00–15:30',
    duration: '90 min',
    trackId: 'talleres',
    trackLabel: 'Talleres',
    format: 'Taller',
    room: 'Adportas 421 · Salón Workshops 2',
    photo: '/images/conferencias/Construyendo agentes de IA con ADK.jpg',
    title: 'Construyendo agentes de IA con ADK: Agente Analista de Datos',
    summary:
      'El taller mostró cómo construir un agente analista de datos con Google ADK.',
    details:
      'Se construyó con ADK y Gemini un agente capaz de analizar documentos PDF, ampliar respuestas con búsquedas web en tiempo real y consultar conjuntos empresariales en BigQuery. BigQueryToolset permitió generar SQL automáticamente para responder preguntas sobre los datos.',
    speakerIds: ['spk-adriana-moya'],
    tags: ['Google ADK', 'Agentes', 'Datos'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://docs.google.com/presentation/d/1N18IO9WlXZ8olvdY06JUivmCJOzy1znjL_nQXbE9fds/edit?usp=sharing',
      },
    ],
  },
  {
    id: 'taller-flutter-genkit',
    attended: true,
    time: '14:00–15:30',
    duration: '90 min',
    trackId: 'talleres',
    trackLabel: 'Talleres',
    format: 'Taller',
    room: 'Adportas 422 · Salón Workshops 3',
    photo: '/images/conferencias/Flutter Full-Stack + IA.jpg',
    title: 'Flutter Full-Stack + IA: construye con Genkit en Dart',
    summary:
      'El taller desarrolló un asistente en Dart que consultaba datos, respondía en tiempo real y generaba su interfaz con Flutter y Genkit.',
    details:
      'El trabajo mostró cómo añadir capacidades de IA a una aplicación Flutter sin salir de Dart ni levantar un servidor aparte. Con Genkit se armó un asistente conversacional que consultaba datos reales, respondía en tiempo real y componía su interfaz según la interacción.',
    attendeeNote:
      'Nos gustó la posibilidad de crear un asistente en Dart, consultar datos reales y mantener la experiencia dentro de Flutter con Genkit.',
    speakerIds: ['spk-fabian-varela'],
    tags: ['Flutter', 'Genkit', 'Dart'],
    resources: [
      {
        label: 'Ver guía',
        url: 'https://fabianvarela.github.io/flutter-codelabs/genkit-dart-flutter/index.html#0',
      },
    ],
  },
  {
    id: 'taller-webmcp',
    attended: true,
    time: '14:00–15:30',
    duration: '90 min',
    trackId: 'talleres',
    trackLabel: 'Talleres',
    format: 'Taller',
    room: 'Adportas 417 · Salón Workshops 4',
    photo: '/images/conferencias/Dale Manos a tu IA.jpg',
    title: 'Dale Manos a tu IA: Interfaces Web Accionables con WebMCP',
    summary:
      'El taller conectó una aplicación existente a WebMCP para que un agente consultara su estado, filtrara contenido y ejecutara acciones con supervisión humana.',
    details:
      'La práctica convirtió una aplicación web tradicional en una interfaz que un agente podía operar. Se expuso el estado del frontend y se registraron herramientas seguras en el navegador para navegar, filtrar y ejecutar acciones reales, manteniendo aprobación humana y sin crear una API adicional.',
    attendeeNote:
      'Nos quedamos con la idea de que un agente puede interactuar con una web mediante herramientas explícitas, sin depender de leer la página como una persona.',
    speakerIds: ['spk-cristian-moreno'],
    tags: ['WebMCP', 'Interfaces', 'Agentes'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://drive.google.com/file/d/1yUzV1i3ismwnHGmCD--iXcn8qiTv8bYS/view?usp=sharing',
      },
      {
        label: 'Ver guía',
        url: 'https://khriztianmoreno.dev/es/blog/webmcp-workshop-devfest-bogota',
      },
    ],
  },
  {
    id: 'ponencia-knowledge-driven-development',
    time: '14:45–15:25',
    duration: '40 min',
    trackId: 'ponencias',
    trackLabel: 'Ponencias',
    format: 'Ponencia',
    room: 'Auditorio David Mejía',
    photo: '/images/conferencias/Cuando los agentes de IA olvidan.jpg',
    title: 'Cuando los agentes de IA olvidan: cómo implementar Knowledge-Driven Development',
    summary:
      'La charla explicó cómo vincular decisiones de arquitectura y producto con el código que modifican los agentes, y cómo conservar ese contexto con Knowledge-Driven Development y MCP.',
    details:
      'Knowledge-Driven Development organizó el conocimiento de producto y arquitectura para que los agentes pudieran recuperar el contexto pertinente antes de cambiar código. La sesión explicó cómo conectar decisiones con implementaciones, exponer conocimiento mediante MCP y detectar cuándo la documentación deja de corresponder con el sistema.',
    speakerIds: ['spk-julian-luna'],
    tags: ['Knowledge-Driven Development', 'MCP', 'Agentes'],
    resources: [
      {
        label: 'Ver diapositivas',
        url: 'https://docs.google.com/presentation/d/1bI6ASCfB_oH0qR1hnoOA6_06HBf5JGbSVXgzVz1TD6w/edit?usp=drivesdk',
      },
    ],
  },
  {
    id: 'ponencia-evaluacion-geval',
    attended: true,
    time: '14:45–15:25',
    duration: '40 min',
    trackId: 'ponencias',
    trackLabel: 'Ponencias',
    format: 'Ponencia',
    room: 'Nexus',
    photo: '/images/galeria/Foto 21 Galeria.jpeg',
    title: 'El juez también se equivoca: lo que aprendimos evaluando agentes en producción con GEval y Claude',
    summary:
      'Una evaluación de 7.500 casos reveló regresiones y respuestas correctas penalizadas por el juez. La sesión contó cómo se evaluaron quince agentes con GEval y Claude.',
    details:
      'El caso de uso reunió quince agentes que respondían preguntas sobre legislación y lobbying. La evaluación continua con GEval (DeepEval) y Claude revisó 7.500 casos, permitió detectar una migración que había empeorado y mostró que un modelo juez también podía penalizar respuestas correctas; por eso las métricas automáticas necesitaron revisión crítica.',
    attendeeNote:
      'Nos dejó claro que evaluar agentes no es solo asignarles una nota: también hay que revisar regresiones y los errores del propio evaluador.',
    speakerIds: ['spk-ana-maria-rincon'],
    tags: ['GEval', 'Claude', 'Evaluación'],
    resources: [
      {
        label: 'Ver materiales',
        url: 'https://drive.google.com/drive/folders/1xvZm46-JTiuE7WDtkQ3BhE4kDhRuUzEO?usp=sharing',
      },
    ],
  },
  {
    id: 'ponencia-riesgos-apps-ia',
    time: '15:45–16:25',
    duration: '40 min',
    trackId: 'ponencias',
    trackLabel: 'Ponencias',
    format: 'Ponencia',
    room: 'Auditorio David Mejía',
    photo: '/images/conferencias/Innovación rápida, seguridad ausente.jpg',
    title: 'Innovación rápida, seguridad ausente: Los riesgos ocultos de las apps creadas con IA',
    summary:
      'La ponencia examinó tres riesgos habituales de las aplicaciones creadas con IA —inyección de instrucciones, exposición de datos y exceso de permisos— y cómo abordarlos desde el diseño.',
    details:
      'La sesión analizó cómo una aplicación generada rápidamente podía heredar vulnerabilidades si se confiaba ciegamente en el código o se daban demasiados permisos a un agente. El enfoque Secure by Design llevó la revisión de inyecciones de prompts, fugas de datos y autonomía excesiva a las primeras decisiones del proyecto, antes de producción.',
    speakerIds: ['spk-andres-gomez-pimiento'],
    tags: ['Seguridad', 'Aplicaciones con IA', 'Permisos'],
    resources: [
      {
        label: 'Ver materiales',
        url: 'https://drive.google.com/drive/folders/1n-X-VUJi2R-aVxMvAalj1kwZqTtOm7a9?usp=sharing',
      },
    ],
  },
  {
    id: 'ponencia-agente-fuera-control',
    time: '15:45–16:25',
    duration: '40 min',
    trackId: 'ponencias',
    trackLabel: 'Ponencias',
    format: 'Ponencia',
    room: 'Nexus',
    photo: '/images/conferencias/Anatomía de un Agente Fuera de Control.jpg',
    title: 'Anatomía de un Agente Fuera de Control: Seguridad, Observabilidad y FinOps en Gemini Enterprise',
    summary:
      'La sesión presentó una investigación sobre fallos de seguridad y costos en un sistema de agentes, y recorrió identidad, controles de acceso y trazas con Google Gemini Enterprise.',
    details:
      'La demostración examinó cómo bucles de ejecución podían disparar costos y cómo una inyección indirecta de instrucciones podía comprometer un sistema multiagente. Después se revisaron Agent Identity, Agent Gateway, OpenTelemetry y simulación de agentes para auditar el comportamiento, aplicar controles Zero Trust y observar el gasto operativo.',
    speakerIds: ['spk-carlos-arturo-prieto'],
    tags: ['Gemini Enterprise', 'Seguridad', 'Observabilidad', 'FinOps'],
  },
];
