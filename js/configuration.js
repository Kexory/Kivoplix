// ============ KIVOPLIX · CONFIGURACIÓN CENTRAL ============
// Todo lo editable vive aquí. Textos bilingües: {es:'', en:''}
// Los valores "[REEMPLAZAR: ...]" son pendientes: nunca se enlazan como si fueran reales.
window.KX = {
  brand: { name: 'Kivoplix', parent: 'Kexory', founder: 'Erick Cruz', founderRole: { es: 'Fundador y CEO de Kexory', en: 'Founder & CEO of Kexory' },
           email: 'erickcruz.05dev@gmail.com', logoImage: '' /* ej. 'assets/images/logo.png' */ },
  start: '2026-12-05T11:00:00-06:00', // Tampico (UTC-6)
  timezoneLabel: 'Tampico, México (UTC-6)',
  time: '11:00 – 12:30',
  meeting: { platform: 'Jitsi' },
  social: {
    tiktok: 'https://www.tiktok.com/@kexory', instagram: 'https://www.instagram.com/kexory.inc/',
    youtube: 'https://www.youtube.com/@kexory', x: 'https://x.com/kexory_',
    whatsapp: '[REEMPLAZAR: INVITACIÓN PRIVADA DE WHATSAPP]'
  },
  checkout: { // Ver docs/PAYMENT_SETUP.md
    endpoint: '[REEMPLAZAR: URL DEL BACKEND DE PAGOS]', // POST {plan,name,email,lang} -> {url}
    provider: '[REEMPLAZAR: PASARELA DE PAGO]'
  },
  plans: [
    { id: 'essential', name: 'Kivoplix Essential', price: 9, currency: 'USD',
      features: { es: ['Acceso a las seis sesiones en directo','Explicaciones visuales','Participación y preguntas','Materiales de repaso','Actividades y ejercicios','Acceso a la comunidad'],
                  en: ['Access to all six live sessions','Visual explanations','Participation and questions','Review materials','Activities and exercises','Community access'] } },
    { id: 'plus', name: 'Kivoplix Plus', price: 15, laterPrice: 18, limit: 50, featured: true, currency: 'USD',
      lead: { es: 'Todo lo de Essential, además de:', en: 'Everything in Essential, plus:' },
      features: { es: ['Prioridad en la atención de preguntas','Cuaderno de trabajo ampliado','Ejercicios adicionales','Tres guías educativas ampliadas','Sesión grupal complementaria de preguntas y análisis (~45 min)'],
                  en: ['Priority question handling','Extended workbook','Additional exercises','Three extended educational guides','Complementary group Q&A and analysis session (~45 min)'] } }
  ],
  pillars: [
    { icon: 'cpu', 
      name: { es: 'Hardware y computación', en: 'Hardware & computing' }, 
      desc: { es: 'Dominar el hardware interno para elegir, optimizar y exprimir el máximo rendimiento de cualquier computadora.', en: 'Master internal hardware to select, optimize, and unleash the peak performance of any computer.' }, 
      topics: 
      {es: [
      'Fundamentos de computación.',
      'Arquitectura de una computadora.',
      'Componentes internos de una computadora.',
      'CPU y GPU.',
      'Procesadores y sus características.',
      'Memoria RAM y memoria caché.',
      'Almacenamiento HDD, SSD y NVMe.',
      'Arquitecturas ARM y x86.',
      'Arquitecturas de procesamiento.',
      'Sistemas de refrigeración.',
      'Fuentes de alimentación y consumo energético.',
      'Hardware especializado.',
      'Aceleradores de inteligencia artificial (NPU, TPU y otros).',
      'Componentes y rendimiento de equipos.',
      'Cuellos de botella y optimización de hardware.',
      'Selección de componentes según necesidades.',
      ],
      
      en: [
      'Fundamentals of computing.',
      'Computer architecture.',
      'Internal computer components.',
      'CPU and GPU.',
      'Processors and their characteristics.',
      'RAM and cache memory.',
      'Storage: HDD, SSD, and NVMe.',
      'ARM and x86 architectures.',
      'Processing architectures.',
      'Cooling systems.',
      'Power supply units and energy consumption.',
      'Specialized hardware.',
      'Artificial intelligence accelerators (NPU, TPU, and others).',
      'Components and system performance.',
      'Bottlenecks and hardware optimization.',
      'Selecting components based on specific needs.',
      ]
    }
  },
    { icon: 'code', 
      name: { es: 'Software y programación', en: 'Software & programming' }, 
      desc: { es: 'Desarrollar software desde cero para estructurar, crear y automatizar aplicaciones reales.', en: 'Develop software from scratch to architect, build, and automate real-world applications.' }, 
      topics: 
      {es: [
      'Fundamentos de software',
      'Fundamentos de programación',
      'Algoritmos y lógica computacional',
      'Lenguajes de programación',
      'Python y JavaScript',
      'HTML y CSS',
      'Frontend y backend',
      'Desarrollo web y aplicaciones',
      'Arquitectura de aplicaciones',
      'APIs y servicios web',
      'Frameworks y bibliotecas',
      'Bases de datos',
      'Sistemas operativos',
      'Software empresarial',
      'Ingeniería de software',
      'Herramientas de desarrollo e IDE',
      'Control de versiones y Git',
      'Pruebas y depuración de código',
      'Automatización de procesos',
      'Código abierto y ecosistemas open source'      
      ],
      
      en: [
      'Software fundamentals',
      'Programming fundamentals',
      'Algorithms and computational logic',
      'Programming languages',
      'Python and JavaScript',
      'HTML and CSS',
      'Frontend and backend',
      'Web and application development',
      'Application architecture',
      'APIs and web services',
      'Frameworks and libraries',
      'Databases',
      'Operating systems',
      'Enterprise software',
      'Software engineering',
      'Development tools and IDEs',
      'Version control and Git',
      'Code testing and debugging',
      'Process automation',
      'Open source and open-source ecosystems'
      ]
    }
} ,

    { icon: 'globe', 
      name: { es: 'Internet e infraestructura tecnológica', en: 'Internet & tech infrastructure' }, 
      desc: { es: 'Diseñar y gestionar redes, servidores y la nube para escalar sistemas digitales de alto rendimiento.', en: 'Architect and manage networks, servers, and the cloud to scale high-performance digital systems.' }, 
      topics: 
      {es: [
      'Fundamentos de internet',
      'Funcionamiento de la web',
      'Redes informáticas',
      'Arquitectura de redes',
      'Redes LAN, WAN y WLAN',
      'Direcciones IP: IPv4 e IPv6',
      'DNS',
      'Protocolos de comunicación',
      'TCP y UDP',
      'HTTP y HTTPS',
      'Enrutamiento y transmisión de paquetes',
      'Routers, switches y otros dispositivos de red',
      'Funcionamiento de los servidores',
      'Servidores físicos y virtuales',
      'Centros de datos',
      'Infraestructura y servicios digitales',
      'Cloud computing',
      'IaaS, PaaS y SaaS',
      'Virtualización',
      'CDN',
      'Balanceo de carga y escalabilidad',
      'Infraestructura para aplicaciones y servicios de gran escala'   
      ],
      
      en: [
      'Internet fundamentals',
      'How the web works',
      'Computer networks',
      'Network architecture',
      'LAN, WAN, and WLAN networks',
      'IP addresses: IPv4 and IPv6',
      'DNS',
      'Communication protocols',
      'TCP and UDP',
      'HTTP and HTTPS',
      'Routing and packet transmission',
      'Routers, switches, and other network devices',
      'How servers work',
      'Physical and virtual servers',
      'Data centers',
      'Digital infrastructure and services',
      'Cloud computing',
      'IaaS, PaaS, and SaaS',
      'Virtualization',
      'CDN',
      'Load balancing and scalability',
      'Infrastructure for large-scale applications and services'
      ]
    }
} ,
    
    { icon: 'brain', 
      name: { es: 'Inteligencia artificial', en: 'Artificial intelligence' }, 
      desc: { es: 'Implementar y personalizar modelos de inteligencia artificial para crear agentes y automatizar procesos reales.', en: 'Deploy and customize AI models to build intelligent agents and automate real-world processes.' }, 
      topics: 
      {es: [
      'Fundamentos de inteligencia artificial',
      'Evolución e historia de la inteligencia artificial',
      'Machine learning',
      'Deep learning',
      'Aprendizaje supervisado, no supervisado y por refuerzo',
      'Redes neuronales artificiales',
      'Entrenamiento y validación de modelos',
      'Entrenamiento e inferencia',
      'Modelos de lenguaje grandes (LLM)',
      'Arquitectura Transformer y mecanismos de atención',
      'Inteligencia artificial generativa',
      'Modelos multimodales',
      'Fine-tuning y personalización de modelos',
      'APIs de inteligencia artificial',
      'RAG y sistemas de recuperación de información',
      'Agentes de inteligencia artificial',
      'Automatización y herramientas de IA',
      'Aplicaciones de inteligencia artificial',
      'Limitaciones, sesgos y alucinaciones',
      'Inteligencia artificial general (AGI)',
      'Superinteligencia artificial (ASI)',
      'Evolución y futuro de la inteligencia artificial'  
      ],
      
      en: [
      'Artificial intelligence fundamentals',
      'Evolution and history of artificial intelligence',
      'Machine learning',
      'Deep learning',
      'Supervised, unsupervised, and reinforcement learning',
      'Artificial neural networks',
      'Model training and validation',
      'Training and inference',
      'Large language models (LLMs)',
      'Transformer architecture and attention mechanisms',
      'Generative artificial intelligence',
      'Multimodal models',
      'Fine-tuning and model customization',
      'Artificial intelligence APIs',
      'RAG and information retrieval systems',
      'Artificial intelligence agents',
      'AI automation and tools',
      'Artificial intelligence applications',
      'Limitations, biases, and hallucinations',
      'Artificial general intelligence (AGI)',
      'Artificial superintelligence (ASI)',
      'Evolution and future of artificial intelligence'
      ]
    }
} ,

    { icon: 'lock', 
      name: { es: 'Ciberseguridad y privacidad', en: 'Cybersecurity & privacy' }, 
      desc: { es: 'Blindar sistemas, redes y datos mediante auditoría ética para anticipar, detectar y neutralizar amenazas digitales.', en: 'Fortify systems, networks, and data through ethical auditing to anticipate, detect, and neutralize digital threats.' }, 
      topics: 
      {es: [
      'Fundamentos de seguridad informática',
      'Fundamentos de ciberseguridad',
      'Confidencialidad, integridad y disponibilidad',
      'Amenazas, vulnerabilidades y riesgos',
      'Malware y sus categorías',
      'Virus, gusanos, troyanos y ransomware',
      'Spyware y otros programas maliciosos',
      'Ingeniería social',
      'Phishing, smishing y otras técnicas de engaño',
      'Robo de credenciales y secuestro de cuentas',
      'Privacidad digital',
      'Protección de datos personales',
      'Huella digital y rastreo en internet',
      'Protección de cuentas y autenticación multifactor',
      'Seguridad de sistemas operativos',
      'Seguridad de redes',
      'Firewalls y cifrado',
      'Ethical hacking',
      'Reconocimiento y evaluación de vulnerabilidades',
      'Introducción al pentesting',
      'Auditorías de seguridad',
      'Gestión de vulnerabilidades',
      'Prevención, detección y respuesta ante incidentes'
      ],
      
      en: [
      'Information security fundamentals',
      'Cybersecurity fundamentals',
      'Confidentiality, integrity, and availability',
      'Threats, vulnerabilities, and risks',
      'Malware and its categories',
      'Viruses, worms, trojans, and ransomware',
      'Spyware and other malicious programs',
      'Social engineering',
      'Phishing, smishing, and other deception techniques',
      'Credential theft and account hijacking',
      'Digital privacy',
      'Personal data protection',
      'Digital footprint and internet tracking',
      'Account protection and multi-factor authentication',
      'Operating system security',
      'Network security',
      'Firewalls and encryption',
      'Ethical hacking',
      'Vulnerability reconnaissance and assessment',
      'Introduction to pentesting',
      'Security audits',
      'Vulnerability management',
      'Incident prevention, detection, and response'
      ]
    }
} ,

    { icon: 'flask', 
      name: { es: 'Ciencia e innovación tecnológica', en: 'Science & tech innovation' }, 
      desc: { es: 'Anticipar el futuro tecnológico evaluando los fundamentos científicos detrás de la computación cuántica, robótica e innovaciones emergentes.', en: 'Anticipate the technological future by evaluating the scientific foundations behind quantum computing, robotics, and emerging innovations.' }, 
      topics: 
      {es: [
      'Fundamentos de ciencia, tecnología e innovación',
      'Método científico e investigación aplicada',
      'Física aplicada a la computación',
      'Matemáticas aplicadas a la tecnología',
      'Electricidad y electrónica aplicada',
      'Semiconductores y materiales electrónicos',
      'Fabricación de chips y microelectrónica',
      'Robótica',
      'Sistemas autónomos',
      'Computación cuántica',
      'Computación neuromórfica',
      'Nuevas arquitecturas computacionales',
      'Biotecnología',
      'Ingeniería genética',
      'Nanotecnología',
      'Nuevos materiales y materiales avanzados',
      'Interfaces cerebro-computadora',
      'Innovaciones científicas',
      'Tecnologías emergentes y su impacto',
      'Evaluación de tecnologías experimentales y futuras'
      ],
      
      en: [
      'Fundamentals of science, technology, and innovation',
      'Scientific method and applied research',
      'Physics applied to computing',
      'Mathematics applied to technology',
      'Applied electricity and electronics',
      'Semiconductors and electronic materials',
      'Chip manufacturing and microelectronics',
      'Robotics',
      'Autonomous systems',
      'Quantum computing',
      'Neuromorphic computing',
      'New computational architectures',
      'Biotechnology',
      'Genetic engineering',
      'Nanotechnology',
      'New and advanced materials',
      'Brain-computer interfaces',
      'Scientific innovations',
      'Emerging technologies and their impact',
      'Evaluation of experimental and future technologies'
      ]
    }
} ,
  ],
  
sessions: [
  
{
  date: '2026-12-05',
  week: 1,
  pillar: 1,
  duration: 90,


shortObjective: {
  es: 'Comprende cómo funciona una computadora y aprende a elegir sus componentes según tus necesidades.',
  en: 'Understand how computers work and learn to choose components based on your needs.'
},

shortOutcome: {
  es: 'Identifica la función de cada componente y evalúa qué equipo ofrece el rendimiento adecuado.',
  en: 'Identify each component’s role and evaluate which computer delivers the right performance.'
},

objective: {
  es: 'Comprender los principios de funcionamiento de una computadora, identificando sus componentes y cómo trabajan en conjunto. Explorar las tecnologías que determinan su rendimiento para desarrollar criterios técnicos y seleccionar equipos adecuados.',
  en: 'Understand how computers work by identifying their components and how they interact. Explore the technologies that determine performance to develop technical judgment and select suitable hardware.'
},

expectedOutcome: {
  es: 'Al finalizar, podrás explicar cómo funciona una computadora, identificar sus componentes y evaluar su rendimiento. También podrás interpretar especificaciones técnicas y seleccionar equipos según diferentes necesidades.',
  en: 'By the end, you will be able to explain how computers work, identify their components, and evaluate performance. You will also be able to interpret technical specifications and select hardware for different needs.'
},


  syllabus: [
    {
      name: {
        es: 'Fundamentos de la computación',
        en: 'Computing Fundamentals'
      },
      purpose: {
        es: 'Descubre cómo una computadora transforma datos en información útil y comprende los principios que hacen posible su funcionamiento.',
        en: 'Discover how a computer transforms data into useful information and understand the principles behind its operation.'
      },
      topics: [
        {
          es: 'Qué es una computadora y para qué sirve.',
          en: 'What a computer is and what it is used for.'
        },
        {
          es: 'Cómo procesa información una computadora.',
          en: 'How a computer processes information.'
        },
        {
          es: 'Representación de información: bits, bytes y sistema binario.',
          en: 'Data representation: bits, bytes, and the binary system.'
        },
        {
          es: 'Diferencia entre datos, procesamiento y resultados.',
          en: 'The difference between data, processing, and output.'
        }
      ]
    },

    {
      name: {
        es: 'Anatomía de una computadora',
        en: 'Computer Anatomy'
      },
      purpose: {
        es: 'Identifica cómo se organiza una computadora y cómo se conectan sus componentes para funcionar como un sistema integrado.',
        en: 'Identify how a computer is organized and how its components connect to operate as an integrated system.'
      },
      topics: [
        {
          es: 'Arquitectura general de una computadora.',
          en: 'General computer architecture.'
        },
        {
          es: 'Cómo se conectan los componentes.',
          en: 'How computer components connect.'
        },
        {
          es: 'Placa base (motherboard): función y conexiones.',
          en: 'Motherboard: functions and connections.'
        },
        {
          es: 'Cómo interactúan el procesador, la memoria y el almacenamiento.',
          en: 'How the processor, memory, and storage interact.'
        }
      ]
    },

    {
      name: {
        es: 'Los componentes fundamentales',
        en: 'Essential Computer Components'
      },
      purpose: {
        es: 'Conoce qué hace cada componente, cómo influye en el rendimiento y por qué es fundamental para las capacidades de una computadora.',
        en: 'Learn what each component does, how it affects performance, and why it is essential to a computer’s capabilities.'
      },
      topics: [
        {
          es: 'CPU: qué es, cómo procesa instrucciones y qué significan sus núcleos y frecuencia.',
          en: 'CPU: what it is, how it processes instructions, and what its cores and clock speed mean.'
        },
        {
          es: 'GPU: cómo procesa información y por qué es importante para gráficos, videojuegos e inteligencia artificial.',
          en: 'GPU: how it processes information and why it matters for graphics, gaming, and artificial intelligence.'
        },
        {
          es: 'Memoria RAM: qué almacena, cómo funciona y por qué influye en el rendimiento.',
          en: 'RAM: what it stores, how it works, and why it affects performance.'
        },
        {
          es: 'Almacenamiento: HDD, SSD y NVMe; diferencias y aplicaciones.',
          en: 'Storage: HDD, SSD, and NVMe; differences and applications.'
        },
        {
          es: 'Memoria caché: cómo ayuda al procesador a trabajar más rápido.',
          en: 'Cache memory: how it helps the processor work faster.'
        },
        {
          es: 'Fuente de alimentación: cómo proporciona energía a los componentes.',
          en: 'Power supply unit (PSU): how it delivers power to computer components.'
        }
      ]
    },

    {
      name: {
        es: 'Arquitecturas y tecnologías de procesamiento',
        en: 'Processing Architectures and Technologies'
      },
      purpose: {
        es: 'Explora las principales arquitecturas y tecnologías de procesamiento para comprender cómo se diseñan y ejecutan diferentes cargas de trabajo.',
        en: 'Explore major processing architectures and technologies to understand how different workloads are designed and executed.'
      },
      topics: [
        {
          es: 'Qué es una arquitectura de procesador.',
          en: 'What a processor architecture is.'
        },
        {
          es: 'Diferencias entre x86 y ARM.',
          en: 'Differences between x86 and ARM.'
        },
        {
          es: 'CPU y GPU: diferencias en su forma de procesar información.',
          en: 'CPU vs. GPU: differences in how they process information.'
        },
        {
          es: 'Procesadores especializados: NPU, TPU y aceleradores de IA.',
          en: 'Specialized processors: NPUs, TPUs, and AI accelerators.'
        },
        {
          es: 'Diferencias entre computación de propósito general y computación especializada.',
          en: 'Differences between general-purpose and specialized computing.'
        }
      ]
    },

    {
      name: {
        es: 'Rendimiento y funcionamiento',
        en: 'Performance and System Operation'
      },
      purpose: {
        es: 'Aprende a evaluar el rendimiento de un equipo, detectar limitaciones y comprender qué hace que una configuración sea realmente eficiente y equilibrada.',
        en: 'Learn to evaluate system performance, identify limitations, and understand what makes a computer configuration truly efficient and balanced.'
      },
      topics: [
        {
          es: 'Qué determina el rendimiento de una computadora.',
          en: 'What determines a computer’s performance.'
        },
        {
          es: 'Cuellos de botella: cómo un componente puede limitar a los demás.',
          en: 'Bottlenecks: how one component can limit the others.'
        },
        {
          es: 'Refrigeración: temperatura, disipación y rendimiento.',
          en: 'Cooling: temperature, heat dissipation, and performance.'
        },
        {
          es: 'Consumo energético y eficiencia.',
          en: 'Power consumption and energy efficiency.'
        },
        {
          es: 'Cómo elegir componentes según las necesidades y el tipo de trabajo.',
          en: 'How to choose components based on specific needs and workloads.'
        }
      ]
    },

    {
      name: {
        es: 'Aplicación y razonamiento',
        en: 'Practical Application and Technical Reasoning'
      },
      purpose: {
        es: 'Transforma los conocimientos técnicos en decisiones prácticas para evaluar equipos, resolver necesidades y seleccionar configuraciones con fundamento.',
        en: 'Turn technical knowledge into practical decisions to evaluate computers, solve real needs, and select hardware configurations with confidence.'
      },
      topics: [
        {
          es: 'Cómo analizar las especificaciones técnicas de un equipo.',
          en: 'How to analyze a computer’s technical specifications.'
        },
        {
          es: 'Diferencias entre una computadora para oficina, programación, videojuegos, diseño e inteligencia artificial.',
          en: 'Differences between computers for office work, programming, gaming, design, and artificial intelligence.'
        },
        {
          es: 'Cómo identificar qué componente necesita mejorar un equipo según su uso.',
          en: 'How to identify which component needs upgrading based on a computer’s intended use.'
        },
        {
          es: 'Cómo tomar decisiones de compra basadas en necesidades y no solamente en marcas o números.',
          en: 'How to make purchasing decisions based on actual needs rather than just brands or specifications.'
        }
      ]
    }
  ]
},


  {
    date: '2026-12-06',
    week: 1,
    pillar: 2,
    duration: 90,

      shortObjective: {
    es: 'Descubre cómo se construye el software y cómo transformar ideas en aplicaciones y soluciones digitales.',
    en: 'Discover how software is built and how to turn ideas into applications and digital solutions.'
  },

  shortOutcome: {
    es: 'Comprende cómo se conectan los componentes de una aplicación y qué tecnologías hacen posible su funcionamiento.',
    en: 'Understand how application components connect and which technologies make them work.'
  },

  objective: {
    es: 'Comprender los fundamentos del software y la programación, identificando cómo se construyen las aplicaciones y se organizan sus componentes. Explorar las tecnologías y herramientas que permiten desarrollar soluciones digitales.',
    en: 'Understand the fundamentals of software and programming by identifying how applications are built and their components are organized. Explore the technologies and tools used to develop digital solutions.'
  },

  expectedOutcome: {
    es: 'Al finalizar, podrás explicar cómo se construye una aplicación, reconocer sus componentes y comprender cómo se comunican entre sí. También identificarás el papel de los lenguajes, las bases de datos y las APIs.',
    en: 'By the end, you will be able to explain how an application is built, identify its components, and understand how they communicate. You will also recognize the role of programming languages, databases, and APIs.'
  },

  syllabus: [
    {
      name: {
        es: 'Fundamentos del software',
        en: 'Software Fundamentals'
      },
      purpose: {
        es: 'Comprende qué es el software, qué problemas resuelve y cómo depende del hardware para funcionar.',
        en: 'Understand what software is, what problems it solves, and how it relies on hardware to operate.'
      },
      topics: [
        {
          es: 'Qué es el software y para qué sirve.',
          en: 'What software is and what it is used for.'
        },
        {
          es: 'Diferencias entre hardware y software.',
          en: 'Differences between hardware and software.'
        },
        {
          es: 'Tipos de software: aplicaciones, sistemas operativos y software de sistema.',
          en: 'Types of software: applications, operating systems, and system software.'
        },
        {
          es: 'Cómo interactúa el software con el hardware.',
          en: 'How software interacts with hardware.'
        }
      ]
    },

    {
      name: {
        es: 'Fundamentos de programación y lógica',
        en: 'Programming and Logic Fundamentals'
      },
      purpose: {
        es: 'Descubre cómo transformar problemas en instrucciones lógicas que una computadora puede ejecutar.',
        en: 'Discover how to transform problems into logical instructions that a computer can execute.'
      },
      topics: [
        {
          es: 'Qué significa programar.',
          en: 'What programming means.'
        },
        {
          es: 'Qué es un algoritmo y cómo se resuelve un problema mediante instrucciones.',
          en: 'What an algorithm is and how instructions are used to solve problems.'
        },
        {
          es: 'Lógica de programación: secuencias, condiciones y repeticiones.',
          en: 'Programming logic: sequences, conditions, and loops.'
        },
        {
          es: 'Variables, datos y funciones.',
          en: 'Variables, data, and functions.'
        },
        {
          es: 'Qué son los errores de programación y cómo se identifican.',
          en: 'What programming errors are and how to identify them.'
        }
      ]
    },

    {
      name: {
        es: 'Lenguajes y tecnologías de desarrollo',
        en: 'Programming Languages and Development Technologies'
      },
      purpose: {
        es: 'Conoce los principales lenguajes de programación y descubre por qué cada uno responde a diferentes necesidades de desarrollo.',
        en: 'Explore major programming languages and discover why each one serves different development needs.'
      },
      topics: [
        {
          es: 'Qué es un lenguaje de programación.',
          en: 'What a programming language is.'
        },
        {
          es: 'Cómo se comunican los lenguajes con las computadoras.',
          en: 'How programming languages communicate with computers.'
        },
        {
          es: 'Diferencias entre lenguajes compilados e interpretados.',
          en: 'Differences between compiled and interpreted languages.'
        },
        {
          es: 'Python y JavaScript: características y aplicaciones.',
          en: 'Python and JavaScript: features and applications.'
        },
        {
          es: 'HTML y CSS: estructura y presentación de páginas web.',
          en: 'HTML and CSS: webpage structure and presentation.'
        },
        {
          es: 'Otros lenguajes y sus diferentes áreas de aplicación.',
          en: 'Other programming languages and their areas of application.'
        }
      ]
    },

    {
      name: {
        es: 'Arquitectura de una aplicación',
        en: 'Application Architecture'
      },
      purpose: {
        es: 'Descubre cómo se construye una aplicación completa y cómo trabajan sus diferentes componentes para ofrecer una experiencia funcional.',
        en: 'Discover how a complete application is built and how its components work together to deliver a functional experience.'
      },
      topics: [
        {
          es: 'Qué es una aplicación y cómo está organizada.',
          en: 'What an application is and how it is structured.'
        },
        {
          es: 'Frontend: la parte con la que interactúa el usuario.',
          en: 'Frontend: the part users interact with.'
        },
        {
          es: 'Backend: lógica y procesamiento de una aplicación.',
          en: 'Backend: application logic and processing.'
        },
        {
          es: 'Bases de datos: cómo se organiza y almacena la información.',
          en: 'Databases: how information is organized and stored.'
        },
        {
          es: 'APIs: cómo se comunican diferentes aplicaciones y servicios.',
          en: 'APIs: how different applications and services communicate.'
        },
        {
          es: 'Cómo se conectan frontend, backend y bases de datos.',
          en: 'How frontend, backend, and databases connect.'
        },
        {
          es: 'Arquitecturas cliente-servidor: introducción conceptual.',
          en: 'Client-server architectures: a conceptual introduction.'
        },
        {
          es: 'Aplicaciones web, móviles y de escritorio: diferencias en su construcción.',
          en: 'Web, mobile, and desktop applications: differences in how they are built.'
        }
      ]
    },

    {
      name: {
        es: 'Herramientas y desarrollo de software',
        en: 'Software Development Tools and Practices'
      },
      purpose: {
        es: 'Conoce las herramientas, metodologías y prácticas que permiten construir, mejorar y mantener productos digitales.',
        en: 'Explore the tools, methodologies, and practices used to build, improve, and maintain digital products.'
      },
      topics: [
        {
          es: 'Qué son los frameworks y las bibliotecas.',
          en: 'What frameworks and libraries are.'
        },
        {
          es: 'Entornos de desarrollo y editores de código.',
          en: 'Development environments and code editors.'
        },
        {
          es: 'Control de versiones: fundamentos de Git.',
          en: 'Version control: Git fundamentals.'
        },
        {
          es: 'Depuración y pruebas de software.',
          en: 'Software debugging and testing.'
        },
        {
          es: 'Código abierto (open source) y software propietario.',
          en: 'Open-source and proprietary software.'
        },
        {
          es: 'Ciclo de desarrollo de un producto de software: desde la idea hasta su mantenimiento.',
          en: 'Software product development lifecycle: from idea to maintenance.'
        }
      ]
    },

    {
      name: {
        es: 'Aplicación y razonamiento',
        en: 'Practical Application and Technical Reasoning'
      },
      purpose: {
        es: 'Aplica los conocimientos para analizar aplicaciones, comprender su arquitectura y diseñar soluciones de software.',
        en: 'Apply your knowledge to analyze applications, understand their architecture, and design software solutions.'
      },
      topics: [
        {
          es: 'Analizar la arquitectura de una aplicación conocida.',
          en: 'Analyze the architecture of a familiar application.'
        },
        {
          es: 'Identificar qué tecnologías podría utilizar.',
          en: 'Identify which technologies it could use.'
        },
        {
          es: 'Reconstruir el recorrido de una acción: desde que el usuario interactúa hasta que recibe una respuesta.',
          en: 'Trace an action from the user’s interaction to the response they receive.'
        },
        {
          es: 'Diseñar conceptualmente una aplicación sencilla, identificando sus componentes y relaciones.',
          en: 'Conceptually design a simple application by identifying its components and relationships.'
        },
        {
          es: 'Analizar cómo podría evolucionar y qué dificultades tendría su desarrollo.',
          en: 'Analyze how it could evolve and what development challenges it might face.'
        }
      ]
    }
  ]
},

  {
    date: '2026-12-12',
    week: 2,
    pillar: 3,
    duration: 90,

      shortObjective: {
    es: 'Descubre cómo funciona internet y la infraestructura que conecta dispositivos, aplicaciones y servicios digitales.',
    en: 'Discover how the internet works and the infrastructure connecting devices, applications, and digital services.'
  },

  shortOutcome: {
    es: 'Comprende cómo viaja la información y cómo funcionan las redes, los servidores y los servicios en la nube.',
    en: 'Understand how information travels and how networks, servers, and cloud services operate.'
  },

  objective: {
    es: 'Comprender cómo funciona internet y cómo se conectan las redes, dispositivos y servidores para intercambiar información. Explorar la infraestructura tecnológica que permite ejecutar aplicaciones y ofrecer servicios digitales a gran escala.',
    en: 'Understand how the internet works and how networks, devices, and servers connect to exchange information. Explore the technological infrastructure that enables applications to run and digital services to operate at scale.'
  },

  expectedOutcome: {
    es: 'Al finalizar, podrás explicar cómo un dispositivo se conecta a internet, cómo viaja la información y qué función cumplen las redes y los servidores. También comprenderás cómo se ofrecen servicios digitales a gran escala.',
    en: 'By the end, you will be able to explain how a device connects to the internet, how information travels, and the role of networks and servers. You will also understand how digital services operate at scale.'
  },

  syllabus: [
    {
      name: {
        es: 'Fundamentos de internet',
        en: 'Internet Fundamentals'
      },
      purpose: {
        es: 'Comprende qué es internet, cómo está organizado y por qué no depende de una sola computadora o empresa.',
        en: 'Understand what the internet is, how it is organized, and why it does not depend on a single computer or company.'
      },
      topics: [
        {
          es: 'Qué es internet y para qué sirve.',
          en: 'What the internet is and what it is used for.'
        },
        {
          es: 'Cómo surgió la necesidad de conectar computadoras.',
          en: 'How the need to connect computers emerged.'
        },
        {
          es: 'Qué es una red informática.',
          en: 'What a computer network is.'
        },
        {
          es: 'Diferencias entre internet, web e intranet.',
          en: 'Differences between the internet, the web, and an intranet.'
        },
        {
          es: 'Cómo se conectan las redes para formar internet.',
          en: 'How networks connect to form the internet.'
        }
      ]
    },

    {
      name: {
        es: 'Redes y dispositivos de comunicación',
        en: 'Networks and Communication Devices'
      },
      purpose: {
        es: 'Identifica los elementos físicos y tecnológicos que permiten que los dispositivos se comuniquen.',
        en: 'Identify the physical and technological components that enable devices to communicate.'
      },
      topics: [
        {
          es: 'Qué es una red LAN, WAN y WLAN.',
          en: 'What LAN, WAN, and WLAN networks are.'
        },
        {
          es: 'Cómo se conectan los dispositivos mediante Ethernet y Wi-Fi.',
          en: 'How devices connect through Ethernet and Wi-Fi.'
        },
        {
          es: 'Router: cómo dirige el tráfico entre redes.',
          en: 'Router: how it directs traffic between networks.'
        },
        {
          es: 'Switch: cómo conecta dispositivos dentro de una red.',
          en: 'Switch: how it connects devices within a network.'
        },
        {
          es: 'Módem y punto de acceso: funciones y diferencias.',
          en: 'Modem and access point: functions and differences.'
        },
        {
          es: 'Proveedores de servicios de internet (ISP).',
          en: 'Internet service providers (ISPs).'
        },
        {
          es: 'Fibra óptica, cables submarinos y comunicaciones inalámbricas.',
          en: 'Fiber optics, submarine cables, and wireless communications.'
        }
      ]
    },

    {
      name: {
        es: 'Cómo viaja la información por internet',
        en: 'How Information Travels Across the Internet'
      },
      purpose: {
        es: 'Descubre cómo dos dispositivos pueden encontrarse, establecer comunicación e intercambiar información desde diferentes lugares.',
        en: 'Discover how two devices can find each other, establish communication, and exchange information across different locations.'
      },
      topics: [
        {
          es: 'Qué es una dirección IP y para qué sirve.',
          en: 'What an IP address is and what it is used for.'
        },
        {
          es: 'Diferencias entre IPv4 e IPv6.',
          en: 'Differences between IPv4 and IPv6.'
        },
        {
          es: 'Qué son los paquetes de datos y cómo se transmiten.',
          en: 'What data packets are and how they are transmitted.'
        },
        {
          es: 'Cómo funciona el enrutamiento de información.',
          en: 'How information routing works.'
        },
        {
          es: 'Qué es DNS y cómo traduce nombres de dominio en direcciones IP.',
          en: 'What DNS is and how it translates domain names into IP addresses.'
        },
        {
          es: 'Qué son los protocolos de comunicación.',
          en: 'What communication protocols are.'
        },
        {
          es: 'TCP y UDP: diferencias y aplicaciones.',
          en: 'TCP and UDP: differences and applications.'
        },
        {
          es: 'HTTP y HTTPS: cómo se comunican los navegadores y los servidores.',
          en: 'HTTP and HTTPS: how browsers and servers communicate.'
        },
        {
          es: 'Qué son los puertos de comunicación y para qué sirven.',
          en: 'What communication ports are and what they are used for.'
        }
      ]
    },

    {
      name: {
        es: 'Servidores y centros de datos',
        en: 'Servers and Data Centers'
      },
      purpose: {
        es: 'Comprende dónde se ejecutan y mantienen los servicios digitales y qué necesitan para funcionar continuamente.',
        en: 'Understand where digital services run and are maintained, and what they need to operate continuously.'
      },
      topics: [
        {
          es: 'Qué es un servidor y en qué se diferencia de una computadora personal.',
          en: 'What a server is and how it differs from a personal computer.'
        },
        {
          es: 'Cómo funcionan los servidores web, de aplicaciones y de bases de datos.',
          en: 'How web, application, and database servers work.'
        },
        {
          es: 'Qué es un centro de datos (data center).',
          en: 'What a data center is.'
        },
        {
          es: 'Cómo se organizan los servidores dentro de un centro de datos.',
          en: 'How servers are organized within a data center.'
        },
        {
          es: 'Sistemas de alimentación eléctrica, refrigeración y conectividad.',
          en: 'Power supply, cooling, and connectivity systems.'
        },
        {
          es: 'Disponibilidad, redundancia y tolerancia a fallos.',
          en: 'Availability, redundancy, and fault tolerance.'
        }
      ]
    },

    {
      name: {
        es: 'Computación en la nube y servicios digitales',
        en: 'Cloud Computing and Digital Services'
      },
      purpose: {
        es: 'Comprende cómo las empresas ofrecen servicios digitales sin depender de una sola computadora y cómo pueden adaptarse a millones de usuarios.',
        en: 'Understand how companies deliver digital services without relying on a single computer and how they scale to support millions of users.'
      },
      topics: [
        {
          es: 'Qué es cloud computing y cómo funciona.',
          en: 'What cloud computing is and how it works.'
        },
        {
          es: 'Diferencias entre infraestructura local y computación en la nube.',
          en: 'Differences between on-premises infrastructure and cloud computing.'
        },
        {
          es: 'IaaS, PaaS y SaaS: principales modelos de servicios.',
          en: 'IaaS, PaaS, and SaaS: main service models.'
        },
        {
          es: 'Virtualización: cómo una máquina física puede ejecutar varias máquinas virtuales.',
          en: 'Virtualization: how one physical machine can run multiple virtual machines.'
        },
        {
          es: 'CDN: cómo se distribuye contenido para mejorar la velocidad de acceso.',
          en: 'CDNs: how content is distributed to improve access speeds.'
        },
        {
          es: 'Balanceo de carga y escalabilidad: cómo atender a muchos usuarios.',
          en: 'Load balancing and scalability: how to serve large numbers of users.'
        }
      ]
    },

    {
      name: {
        es: 'Aplicación y razonamiento',
        en: 'Practical Application and Technical Reasoning'
      },
      purpose: {
        es: 'Integra los conocimientos para explicar cómo funciona un servicio digital desde el dispositivo del usuario hasta su infraestructura.',
        en: 'Combine your knowledge to explain how a digital service works, from the user’s device to its underlying infrastructure.'
      },
      topics: [
        {
          es: 'Reconstruir el recorrido de una solicitud al visitar una página web.',
          en: 'Trace the journey of a request when visiting a webpage.'
        },
        {
          es: 'Identificar los dispositivos, redes, protocolos y servidores que intervienen.',
          en: 'Identify the devices, networks, protocols, and servers involved.'
        },
        {
          es: 'Analizar qué sucede cuando falla el DNS, un servidor o una conexión.',
          en: 'Analyze what happens when DNS, a server, or a connection fails.'
        },
        {
          es: 'Comprender por qué algunas páginas cargan más rápido que otras.',
          en: 'Understand why some webpages load faster than others.'
        },
        {
          es: 'Analizar cómo una plataforma puede atender a miles o millones de usuarios.',
          en: 'Analyze how a platform can serve thousands or millions of users.'
        }
      ]
    }
  ]
},

  {
    date: '2026-12-13',
    week: 2,
    pillar: 4,
    duration: 90,

      shortObjective: {
    es: 'Descubre cómo funciona la inteligencia artificial y cómo se crean sistemas capaces de aprender y resolver problemas.',
    en: 'Discover how artificial intelligence works and how systems are built to learn and solve problems.'
  },

  shortOutcome: {
    es: 'Comprende cómo aprenden los modelos de IA, cómo generan contenido y cómo se aplican en diferentes campos.',
    en: 'Understand how AI models learn, generate content, and are applied across different fields.'
  },

  objective: {
    es: 'Comprender los fundamentos de la inteligencia artificial, sus principales enfoques y cómo aprenden los modelos. Explorar las tecnologías que permiten entrenarlos, ejecutarlos e integrarlos en soluciones para diferentes aplicaciones.',
    en: 'Understand the fundamentals of artificial intelligence, its main approaches, and how models learn. Explore the technologies used to train, run, and integrate them into solutions for different applications.'
  },

  expectedOutcome: {
    es: 'Al finalizar, podrás explicar cómo funciona la IA, distinguir sus principales enfoques y comprender cómo se entrenan y ejecutan los modelos. También reconocerás sus capacidades, aplicaciones y limitaciones.',
    en: 'By the end, you will be able to explain how AI works, distinguish its main approaches, and understand how models are trained and executed. You will also recognize their capabilities, applications, and limitations.'
  },

  syllabus: [
    {
      name: {
        es: 'Fundamentos de inteligencia artificial',
        en: 'Artificial Intelligence Fundamentals'
      },
      purpose: {
        es: 'Comprende qué es la IA, qué puede hacer y cuáles son las principales formas de construir sistemas inteligentes.',
        en: 'Understand what AI is, what it can do, and the main approaches used to build intelligent systems.'
      },
      topics: [
        {
          es: 'Qué es la inteligencia artificial y qué problemas busca resolver.',
          en: 'What artificial intelligence is and what problems it aims to solve.'
        },
        {
          es: 'Cómo se ha desarrollado la IA a grandes rasgos.',
          en: 'How AI has evolved over time.'
        },
        {
          es: 'Diferencias entre sistemas tradicionales basados en reglas y sistemas que aprenden de datos.',
          en: 'Differences between traditional rule-based systems and systems that learn from data.'
        },
        {
          es: 'IA predictiva y discriminativa frente a IA generativa.',
          en: 'Predictive and discriminative AI compared with generative AI.'
        },
        {
          es: 'Principales aplicaciones de la inteligencia artificial.',
          en: 'Main applications of artificial intelligence.'
        }
      ]
    },

    {
      name: {
        es: 'Machine learning y aprendizaje automático',
        en: 'Machine Learning'
      },
      purpose: {
        es: 'Descubre cómo una máquina puede aprender patrones a partir de ejemplos sin que cada regla tenga que programarse manualmente.',
        en: 'Discover how a machine can learn patterns from examples without requiring every rule to be manually programmed.'
      },
      topics: [
        {
          es: 'Qué es machine learning y cómo funciona.',
          en: 'What machine learning is and how it works.'
        },
        {
          es: 'Diferencias entre programación tradicional y aprendizaje automático.',
          en: 'Differences between traditional programming and machine learning.'
        },
        {
          es: 'Datos de entrenamiento y características de los datos.',
          en: 'Training data and data features.'
        },
        {
          es: 'Aprendizaje supervisado.',
          en: 'Supervised learning.'
        },
        {
          es: 'Aprendizaje no supervisado.',
          en: 'Unsupervised learning.'
        },
        {
          es: 'Aprendizaje por refuerzo.',
          en: 'Reinforcement learning.'
        },
        {
          es: 'Cómo un modelo identifica patrones y realiza predicciones.',
          en: 'How a model identifies patterns and makes predictions.'
        },
        {
          es: 'Entrenamiento, validación y evaluación de modelos.',
          en: 'Model training, validation, and evaluation.'
        }
      ]
    },

    {
      name: {
        es: 'Deep learning y redes neuronales',
        en: 'Deep Learning and Neural Networks'
      },
      purpose: {
        es: 'Comprende la estructura básica de una red neuronal y cómo puede aprender relaciones complejas a partir de datos.',
        en: 'Understand the basic structure of a neural network and how it can learn complex relationships from data.'
      },
      topics: [
        {
          es: 'Qué es deep learning y cómo se relaciona con machine learning.',
          en: 'What deep learning is and how it relates to machine learning.'
        },
        {
          es: 'Qué son las redes neuronales artificiales.',
          en: 'What artificial neural networks are.'
        },
        {
          es: 'Neuronas artificiales, conexiones y pesos.',
          en: 'Artificial neurons, connections, and weights.'
        },
        {
          es: 'Capas de entrada, capas ocultas y capas de salida.',
          en: 'Input layers, hidden layers, and output layers.'
        },
        {
          es: 'Cómo una red neuronal aprende mediante el ajuste de sus parámetros.',
          en: 'How a neural network learns by adjusting its parameters.'
        },
        {
          es: 'Qué es el reconocimiento de patrones en imágenes, audio y texto.',
          en: 'What pattern recognition in images, audio, and text involves.'
        },
        {
          es: 'Por qué las GPU son importantes para el deep learning.',
          en: 'Why GPUs are important for deep learning.'
        }
      ]
    },

    {
      name: {
        es: 'IA generativa y modelos de lenguaje',
        en: 'Generative AI and Language Models'
      },
      purpose: {
        es: 'Descubre qué hay detrás de las herramientas generativas y cómo los modelos procesan y producen diferentes tipos de contenido.',
        en: 'Discover the technology behind generative tools and how models process and produce different types of content.'
      },
      topics: [
        {
          es: 'Qué es la inteligencia artificial generativa.',
          en: 'What generative artificial intelligence is.'
        },
        {
          es: 'Diferencias entre modelos generativos y modelos predictivos.',
          en: 'Differences between generative and predictive models.'
        },
        {
          es: 'Qué es un modelo fundacional (foundation model).',
          en: 'What a foundation model is.'
        },
        {
          es: 'Qué es un LLM (Large Language Model).',
          en: 'What a large language model (LLM) is.'
        },
        {
          es: 'Qué son los tokens y cómo se procesa el lenguaje.',
          en: 'What tokens are and how language is processed.'
        },
        {
          es: 'Arquitectura Transformer: fundamentos y mecanismo de atención.',
          en: 'Transformer architecture: fundamentals and attention mechanism.'
        },
        {
          es: 'Cómo un LLM genera texto prediciendo el siguiente token.',
          en: 'How an LLM generates text by predicting the next token.'
        },
        {
          es: 'Qué son los modelos multimodales.',
          en: 'What multimodal models are.'
        },
        {
          es: 'Generación de imágenes, audio, video y código.',
          en: 'Image, audio, video, and code generation.'
        },
        {
          es: 'Diferencias entre modelos especializados y modelos de propósito general.',
          en: 'Differences between specialized and general-purpose models.'
        }
      ]
    },

    {
      name: {
        es: 'Entrenamiento, inferencia e integración de IA',
        en: 'AI Training, Inference, and Integration'
      },
      purpose: {
        es: 'Comprende cómo se pasa de un modelo entrenado a un sistema de IA que puede utilizarse e integrarse en productos reales.',
        en: 'Understand how a trained model becomes an AI system that can be used and integrated into real-world products.'
      },
      topics: [
        {
          es: 'Qué es el entrenamiento de un modelo y cuáles son sus etapas principales.',
          en: 'What model training is and its main stages.'
        },
        {
          es: 'Preentrenamiento y ajuste fino (fine-tuning).',
          en: 'Pretraining and fine-tuning.'
        },
        {
          es: 'Qué es la inferencia y cómo se ejecuta un modelo.',
          en: 'What inference is and how a model runs.'
        },
        {
          es: 'Diferencias entre entrenamiento e inferencia.',
          en: 'Differences between training and inference.'
        },
        {
          es: 'Qué son las APIs de inteligencia artificial y cómo permiten integrar modelos en aplicaciones.',
          en: 'What AI APIs are and how they enable model integration into applications.'
        },
        {
          es: 'Qué es RAG y cómo se conectan los modelos con fuentes externas de información.',
          en: 'What RAG is and how models connect to external information sources.'
        },
        {
          es: 'Cómo funcionan los agentes de IA: modelos, herramientas, instrucciones y ejecución de tareas.',
          en: 'How AI agents work: models, tools, instructions, and task execution.'
        }
      ]
    },

    {
      name: {
        es: 'Capacidades, limitaciones y futuro de la IA',
        en: 'AI Capabilities, Limitations, and Future'
      },
      purpose: {
        es: 'Desarrolla un criterio propio sobre lo que la IA puede hacer, sus limitaciones actuales y lo que podría cambiar en el futuro.',
        en: 'Develop your own perspective on what AI can do, its current limitations, and what it could change in the future.'
      },
      topics: [
        {
          es: 'Qué pueden hacer actualmente los sistemas de IA y cuáles son sus limitaciones.',
          en: 'What current AI systems can do and what their limitations are.'
        },
        {
          es: 'Alucinaciones, errores y problemas de confiabilidad.',
          en: 'Hallucinations, errors, and reliability issues.'
        },
        {
          es: 'Sesgos, privacidad y uso responsable de la IA.',
          en: 'Bias, privacy, and responsible AI use.'
        },
        {
          es: 'Qué es AGI (inteligencia artificial general).',
          en: 'What AGI (artificial general intelligence) is.'
        },
        {
          es: 'Qué es ASI (superinteligencia artificial).',
          en: 'What ASI (artificial superintelligence) is.'
        },
        {
          es: 'Diferencias entre las capacidades actuales y los objetivos de la investigación futura.',
          en: 'Differences between current capabilities and future research goals.'
        },
        {
          es: 'Posibles transformaciones de la IA en la educación, ciencia, industria y sociedad.',
          en: 'Potential transformations of AI in education, science, industry, and society.'
        }
      ]
    }
  ]
},

  {
    date: '2026-12-19',
    week: 3,
    pillar: 5,
    duration: 90,

      shortObjective: {
    es: 'Aprende a identificar amenazas digitales y descubre cómo proteger sistemas, cuentas, redes e información personal.',
    en: 'Learn to identify digital threats and discover how to protect systems, accounts, networks, and personal information.'
  },

  shortOutcome: {
    es: 'Reconoce vulnerabilidades, comprende cómo ocurren los ataques y aplica principios fundamentales de protección digital.',
    en: 'Recognize vulnerabilities, understand how attacks occur, and apply fundamental digital security principles.'
  },

  objective: {
    es: 'Comprender los fundamentos de la ciberseguridad y la privacidad, identificando amenazas, vulnerabilidades y riesgos digitales. Explorar los mecanismos de protección utilizados para mantener seguros los sistemas, las redes, las cuentas y la información.',
    en: 'Understand the fundamentals of cybersecurity and privacy by identifying digital threats, vulnerabilities, and risks. Explore the security mechanisms used to protect systems, networks, accounts, and information.'
  },

  expectedOutcome: {
    es: 'Al finalizar, podrás explicar cómo ocurren las principales amenazas digitales, reconocer técnicas de ingeniería social e identificar vulnerabilidades. También comprenderás los mecanismos de protección y la importancia de realizar pruebas de seguridad autorizadas.',
    en: 'By the end, you will be able to explain how major digital threats occur, recognize social engineering techniques, and identify vulnerabilities. You will also understand security measures and the importance of authorized security testing.'
  },

  syllabus: [
    {
      name: {
        es: 'Fundamentos de ciberseguridad',
        en: 'Cybersecurity Fundamentals'
      },
      purpose: {
        es: 'Comprender qué se protege, por qué es necesario hacerlo y cómo se identifican los riesgos digitales.',
        en: 'Understand what needs protection, why it matters, and how digital risks are identified.'
      },
      topics: [
        {
          es: 'Qué es la ciberseguridad y qué busca proteger.',
          en: 'What cybersecurity is and what it aims to protect.'
        },
        {
          es: 'Diferencias entre seguridad informática, ciberseguridad y privacidad.',
          en: 'Differences between information security, cybersecurity, and privacy.'
        },
        {
          es: 'Qué son los activos digitales y por qué tienen valor.',
          en: 'What digital assets are and why they have value.'
        },
        {
          es: 'La tríada CIA: confidencialidad, integridad y disponibilidad.',
          en: 'The CIA triad: confidentiality, integrity, and availability.'
        },
        {
          es: 'Qué son las amenazas, vulnerabilidades y riesgos.',
          en: 'What threats, vulnerabilities, and risks are.'
        },
        {
          es: 'Qué es la superficie de ataque.',
          en: 'What the attack surface is.'
        }
      ]
    },
    {
      name: {
        es: 'Amenazas y ataques digitales',
        en: 'Digital Threats and Attacks'
      },
      purpose: {
        es: 'Reconocer cómo funcionan las amenazas más comunes, qué buscan los atacantes y qué consecuencias pueden producir.',
        en: 'Recognize how common threats work, what attackers seek to achieve, and the consequences they can cause.'
      },
      topics: [
        {
          es: 'Qué es una amenaza digital y cómo puede afectar a un sistema.',
          en: 'What a digital threat is and how it can affect a system.'
        },
        {
          es: 'Qué es el malware y cuáles son sus principales categorías.',
          en: 'What malware is and its main categories.'
        },
        {
          es: 'Virus, gusanos, troyanos, ransomware y spyware.',
          en: 'Viruses, worms, Trojans, ransomware, and spyware.'
        },
        {
          es: 'Ingeniería social: cómo se manipula a las personas.',
          en: 'Social engineering: how people are manipulated.'
        },
        {
          es: 'Phishing y sus variantes: smishing, vishing y spear phishing.',
          en: 'Phishing and its variants: smishing, vishing, and spear phishing.'
        },
        {
          es: 'Robo de credenciales y secuestro de cuentas.',
          en: 'Credential theft and account takeover.'
        },
        {
          es: 'Ataques de denegación de servicio (DoS y DDoS).',
          en: 'Denial-of-service attacks (DoS and DDoS).'
        },
        {
          es: 'Explotación de vulnerabilidades: fundamentos.',
          en: 'Exploiting vulnerabilities: fundamentals.'
        },
        {
          es: 'Amenazas internas y riesgos derivados de errores humanos.',
          en: 'Insider threats and risks caused by human error.'
        }
      ]
    },
    {
      name: {
        es: 'Seguridad de sistemas y redes',
        en: 'System and Network Security'
      },
      purpose: {
        es: 'Entender los mecanismos fundamentales que permiten proteger dispositivos, cuentas, redes y datos.',
        en: 'Understand the fundamental mechanisms used to protect devices, accounts, networks, and data.'
      },
      topics: [
        {
          es: 'Principios de seguridad en sistemas operativos.',
          en: 'Security principles in operating systems.'
        },
        {
          es: 'Autenticación y autorización: diferencias.',
          en: 'Authentication and authorization: key differences.'
        },
        {
          es: 'Contraseñas seguras, gestores de contraseñas y autenticación multifactor (MFA).',
          en: 'Strong passwords, password managers, and multi-factor authentication (MFA).'
        },
        {
          es: 'Firewalls: qué son y cómo controlan las comunicaciones.',
          en: 'Firewalls: what they are and how they control network traffic.'
        },
        {
          es: 'Cifrado de información: conceptos fundamentales.',
          en: 'Data encryption: fundamental concepts.'
        },
        {
          es: 'Seguridad de redes Wi-Fi y conexiones.',
          en: 'Wi-Fi and connection security.'
        },
        {
          es: 'Actualizaciones, parches y gestión de vulnerabilidades.',
          en: 'Updates, patches, and vulnerability management.'
        },
        {
          es: 'Copias de seguridad y recuperación de información.',
          en: 'Backups and data recovery.'
        }
      ]
    },
    {
      name: {
        es: 'Privacidad y protección de datos',
        en: 'Privacy and Data Protection'
      },
      purpose: {
        es: 'Comprender qué información compartimos, quién puede acceder a ella y cómo reducir la exposición de nuestros datos.',
        en: 'Understand what information we share, who can access it, and how to reduce our data exposure.'
      },
      topics: [
        {
          es: 'Qué es la privacidad digital y por qué importa.',
          en: 'What digital privacy is and why it matters.'
        },
        {
          es: 'Datos personales, datos sensibles y huella digital.',
          en: 'Personal data, sensitive data, and digital footprints.'
        },
        {
          es: 'Cómo las aplicaciones recopilan y utilizan información.',
          en: 'How applications collect and use information.'
        },
        {
          es: 'Cookies, rastreadores y publicidad personalizada.',
          en: 'Cookies, trackers, and personalized advertising.'
        },
        {
          es: 'Permisos de aplicaciones y acceso a información personal.',
          en: 'App permissions and access to personal information.'
        },
        {
          es: 'Protección de identidad y cuentas digitales.',
          en: 'Protecting digital identities and accounts.'
        },
        {
          es: 'Privacidad en redes sociales y servicios en línea.',
          en: 'Privacy on social media and online services.'
        },
        {
          es: 'Riesgos de compartir información personal con herramientas de IA.',
          en: 'Risks of sharing personal information with AI tools.'
        }
      ]
    },
    {
      name: {
        es: 'Hacking ético y seguridad profesional',
        en: 'Ethical Hacking and Professional Security'
      },
      purpose: {
        es: 'Comprender cómo trabajan los profesionales de seguridad y cómo se evalúan y mejoran los sistemas de manera autorizada.',
        en: 'Understand how security professionals work and how systems are assessed and improved through authorized testing.'
      },
      topics: [
        {
          es: 'Qué es el hacking ético y en qué se diferencia de un ataque malicioso.',
          en: 'What ethical hacking is and how it differs from a malicious attack.'
        },
        {
          es: 'Principios de autorización y alcance de una prueba de seguridad.',
          en: 'Authorization principles and the scope of a security test.'
        },
        {
          es: 'Reconocimiento de sistemas y evaluación de riesgos.',
          en: 'System reconnaissance and risk assessment.'
        },
        {
          es: 'Qué es un pentest (prueba de penetración).',
          en: 'What a penetration test (pentest) is.'
        },
        {
          es: 'Qué es una auditoría de seguridad.',
          en: 'What a security audit is.'
        },
        {
          es: 'Divulgación responsable de vulnerabilidades.',
          en: 'Responsible vulnerability disclosure.'
        },
        {
          es: 'Fundamentos de defensa: prevención, detección y respuesta.',
          en: 'Security defense fundamentals: prevention, detection, and response.'
        },
        {
          es: 'Introducción a la respuesta ante incidentes de seguridad.',
          en: 'Introduction to security incident response.'
        }
      ]
    },
    {
      name: {
        es: 'Aplicación y razonamiento',
        en: 'Practical Application and Reasoning'
      },
      purpose: {
        es: 'Desarrollar criterio para identificar riesgos, tomar decisiones y proponer soluciones de seguridad.',
        en: 'Develop sound judgment to identify risks, make decisions, and propose security solutions.'
      },
      topics: [
        {
          es: 'Analizar un escenario de ataque digital.',
          en: 'Analyze a digital attack scenario.'
        },
        {
          es: 'Identificar activos, amenazas y vulnerabilidades.',
          en: 'Identify assets, threats, and vulnerabilities.'
        },
        {
          es: 'Determinar qué información o sistemas están en riesgo.',
          en: 'Determine which information or systems are at risk.'
        },
        {
          es: 'Diseñar medidas de prevención y protección.',
          en: 'Design prevention and protection measures.'
        },
        {
          es: 'Elaborar una respuesta ante un incidente.',
          en: 'Develop an incident response.'
        },
        {
          es: 'Evaluar cómo mejorar la seguridad de una persona o una organización.',
          en: 'Evaluate how to improve the security of an individual or an organization.'
        }
      ]
    }
  ]
},

  {
    date: '2026-12-20',
    week: 3,
    pillar: 6,
    duration: 90,

      shortObjective: {
    es: 'Descubre los principios científicos detrás de las tecnologías emergentes y cómo impulsan nuevas formas de innovación.',
    en: 'Discover the scientific principles behind emerging technologies and how they drive new forms of innovation.'
  },

  shortOutcome: {
    es: 'Comprende cómo surgen las nuevas tecnologías, qué problemas pueden resolver y cuáles son sus limitaciones actuales.',
    en: 'Understand how emerging technologies develop, what problems they can solve, and their current limitations.'
  },

  objective: {
    es: 'Comprender cómo los descubrimientos científicos y los avances de ingeniería hacen posibles nuevas tecnologías. Explorar los principios de la robótica, la computación emergente, la nanotecnología y la biotecnología, así como sus aplicaciones y limitaciones.',
    en: 'Understand how scientific discoveries and engineering advances make new technologies possible. Explore the principles behind robotics, emerging computing, nanotechnology, and biotechnology, along with their applications and limitations.'
  },

  expectedOutcome: {
    es: 'Al finalizar, podrás diferenciar ciencia, ingeniería, tecnología e innovación, y explicar cómo un principio científico se convierte en una aplicación práctica. También podrás evaluar tecnologías emergentes, sus oportunidades, limitaciones y posibles impactos.',
    en: 'By the end, you will be able to distinguish science, engineering, technology, and innovation, and explain how scientific principles become practical applications. You will also be able to assess emerging technologies, their opportunities, limitations, and potential impact.'
  },

  syllabus: [
    {
      name: {
        es: 'Ciencia, tecnología e innovación',
        en: 'Science, Technology, and Innovation'
      },
      purpose: {
        es: 'Comprender cómo se genera el conocimiento científico y cómo los descubrimientos pueden transformarse en tecnologías y soluciones aplicables.',
        en: 'Understand how scientific knowledge is generated and how discoveries can be transformed into technologies and practical solutions.'
      },
      topics: [
        {
          es: 'Qué es la ciencia y qué busca explicar.',
          en: 'What science is and what it seeks to explain.'
        },
        {
          es: 'Diferencias entre ciencia, ingeniería, tecnología e innovación.',
          en: 'Differences between science, engineering, technology, and innovation.'
        },
        {
          es: 'Método científico: observación, hipótesis, experimentación y evidencia.',
          en: 'The scientific method: observation, hypotheses, experimentation, and evidence.'
        },
        {
          es: 'Investigación básica e investigación aplicada.',
          en: 'Basic research and applied research.'
        },
        {
          es: 'Cómo un descubrimiento puede convertirse en un producto o solución.',
          en: 'How a discovery can become a product or solution.'
        }
      ]
    },
    {
      name: {
        es: 'Fundamentos científicos de la tecnología',
        en: 'Scientific Foundations of Technology'
      },
      purpose: {
        es: 'Identificar los principios físicos y matemáticos que permiten desarrollar tecnologías y comprender las restricciones que condicionan su funcionamiento.',
        en: 'Identify the physical and mathematical principles behind technological development and understand the constraints that affect how technologies work.'
      },
      topics: [
        {
          es: 'Principios básicos de física relacionados con la tecnología.',
          en: 'Basic physics principles related to technology.'
        },
        {
          es: 'Electricidad, energía y comportamiento de los materiales.',
          en: 'Electricity, energy, and material behavior.'
        },
        {
          es: 'Semiconductores: qué son y por qué son importantes.',
          en: 'Semiconductors: what they are and why they matter.'
        },
        {
          es: 'Transistores y chips como aplicaciones de la física de materiales.',
          en: 'Transistors and chips as applications of materials physics.'
        },
        {
          es: 'Matemáticas, modelos y simulaciones en el desarrollo tecnológico.',
          en: 'Mathematics, models, and simulations in technological development.'
        },
        {
          es: 'Límites físicos: energía, temperatura y miniaturización.',
          en: 'Physical limits: energy, temperature, and miniaturization.'
        }
      ]
    },
    {
      name: {
        es: 'Robótica y sistemas autónomos',
        en: 'Robotics and Autonomous Systems'
      },
      purpose: {
        es: 'Comprender cómo los sensores, actuadores y sistemas de control permiten que las máquinas perciban su entorno, tomen decisiones y ejecuten acciones.',
        en: 'Understand how sensors, actuators, and control systems enable machines to perceive their surroundings, make decisions, and perform actions.'
      },
      topics: [
        {
          es: 'Qué es la robótica y cómo combina distintas disciplinas.',
          en: 'What robotics is and how it combines different disciplines.'
        },
        {
          es: 'Sensores: cómo una máquina obtiene información del entorno.',
          en: 'Sensors: how a machine gathers information from its environment.'
        },
        {
          es: 'Actuadores: cómo una máquina produce movimiento o acciones.',
          en: 'Actuators: how a machine produces movement or performs actions.'
        },
        {
          es: 'Controladores y sistemas de control.',
          en: 'Controllers and control systems.'
        },
        {
          es: 'Ciclo de percepción, decisión y acción.',
          en: 'The perception, decision, and action cycle.'
        },
        {
          es: 'Automatización frente a autonomía.',
          en: 'Automation versus autonomy.'
        },
        {
          es: 'Aplicaciones: robots industriales, móviles, humanoides y médicos.',
          en: 'Applications: industrial, mobile, humanoid, and medical robots.'
        }
      ]
    },
    {
      name: {
        es: 'Nuevas formas de computación',
        en: 'New Forms of Computing'
      },
      purpose: {
        es: 'Explorar arquitecturas computacionales emergentes, sus principios de funcionamiento y los desafíos que deben superar para alcanzar aplicaciones prácticas.',
        en: 'Explore emerging computing architectures, their operating principles, and the challenges they must overcome to achieve practical applications.'
      },
      topics: [
        {
          es: 'Qué significa desarrollar nuevas arquitecturas computacionales.',
          en: 'What it means to develop new computing architectures.'
        },
        {
          es: 'Computación cuántica: qubits, superposición y entrelazamiento, a nivel conceptual.',
          en: 'Quantum computing: qubits, superposition, and entanglement at a conceptual level.'
        },
        {
          es: 'Diferencias entre computación clásica y cuántica.',
          en: 'Differences between classical and quantum computing.'
        },
        {
          es: 'Computación neuromórfica: sistemas inspirados en ciertos principios del cerebro.',
          en: 'Neuromorphic computing: systems inspired by certain principles of the brain.'
        },
        {
          es: 'Chiplets y arquitecturas especializadas.',
          en: 'Chiplets and specialized architectures.'
        },
        {
          es: 'Aplicaciones potenciales y limitaciones: errores, ruido, escalabilidad y estabilidad.',
          en: 'Potential applications and limitations: errors, noise, scalability, and stability.'
        }
      ]
    },
    {
      name: {
        es: 'Biotecnología, nanotecnología y nuevos materiales',
        en: 'Biotechnology, Nanotechnology, and Advanced Materials'
      },
      purpose: {
        es: 'Conocer cómo la ingeniería puede aprovechar sistemas biológicos y materiales a escala nanométrica para desarrollar aplicaciones en distintos campos.',
        en: 'Explore how engineering can use biological systems and nanoscale materials to develop applications across different fields.'
      },
      topics: [
        {
          es: 'Qué es la biotecnología y cómo utiliza sistemas biológicos.',
          en: 'What biotechnology is and how it uses biological systems.'
        },
        {
          es: 'Ingeniería genética y CRISPR: edición genética a nivel introductorio.',
          en: 'Genetic engineering and CRISPR: an introduction to gene editing.'
        },
        {
          es: 'Nanotecnología: manipulación de materiales a escala nanométrica.',
          en: 'Nanotechnology: manipulating materials at the nanoscale.'
        },
        {
          es: 'Materiales avanzados, materiales 2D y metamateriales.',
          en: 'Advanced materials, 2D materials, and metamaterials.'
        },
        {
          es: 'Interfaces entre tecnología y biología, como las interfaces cerebro-computadora.',
          en: 'Interfaces between technology and biology, such as brain-computer interfaces.'
        },
        {
          es: 'Aplicaciones médicas, industriales, energéticas y científicas.',
          en: 'Medical, industrial, energy, and scientific applications.'
        },
        {
          es: 'Limitaciones técnicas, éticas y ambientales.',
          en: 'Technical, ethical, and environmental limitations.'
        }
      ]
    },
    {
      name: {
        es: 'Aplicaciones, evaluación e innovación futura',
        en: 'Applications, Evaluation, and Future Innovation'
      },
      purpose: {
        es: 'Desarrollar criterio para evaluar innovaciones, distinguir avances demostrables de expectativas exageradas e identificar problemas que podrían resolverse con nuevas tecnologías.',
        en: 'Develop the judgment to evaluate innovations, distinguish proven advances from exaggerated claims, and identify problems that emerging technologies could help solve.'
      },
      topics: [
        {
          es: 'Cómo una investigación pasa de un concepto a un prototipo y después a una aplicación.',
          en: 'How research moves from a concept to a prototype and eventually to an application.'
        },
        {
          es: 'Diferencia entre tecnología experimental, prototipo y producto comercial.',
          en: 'Differences between experimental technology, a prototype, and a commercial product.'
        },
        {
          es: 'Cómo evaluar la madurez de una tecnología.',
          en: 'How to evaluate the maturity of a technology.'
        },
        {
          es: 'Identificar promesas exageradas frente a avances demostrables.',
          en: 'Distinguishing exaggerated claims from demonstrable advances.'
        },
        {
          es: 'Viabilidad: costos, energía, materiales, escalabilidad y seguridad.',
          en: 'Feasibility: costs, energy, materials, scalability, and safety.'
        },
        {
          es: 'Impacto en la sociedad, industria, ciencia y medioambiente.',
          en: 'Impact on society, industry, science, and the environment.'
        },
        {
          es: 'Cómo identificar problemas que podrían resolverse con nuevas tecnologías.',
          en: 'How to identify problems that could be solved with emerging technologies.'
        }
        ]
      }
    ]
  }
],

  promos: [
    { n: '40', es: ['Primeros 40 compradores','6 guías introductorias, una por cada pilar.'], en: ['First 40 buyers','Six introductory guides, one per pillar.'] },
    { n: '50', es: ['Primeros 50 compradores Plus','Las 6 guias introductorias por pilar y 3 guías ampliadas adicionales.'], en: ['First 50 Plus buyers','Three additional extended guides.'] },
    { n: '50%', link: 'recomendacion', es: ['Programa de recomendación','Recompensa del 50% sobre el importe pagado por tu propia inscripción, cuando la persona invitada compra Plus. Una sola vez por participante. Si compra Essential no se genera recompensa. La compra debe confirmarse.'],
                en: ['Referral program','Reward of 50% of the amount paid for your own enrollment when your invitee buys Plus. Once per participant. No reward if they buy Essential. The purchase must be confirmed.'] }
  ],
  faq: 
  
[
  [
    '¿Qué es Kivoplix?|What is Kivoplix?',
    'Una academia digital de tecnología creada por Kexory, que ofrece experiencias educativas en directo para aprender, descubrir y comprender distintas áreas tecnológicas mediante explicaciones visuales, participación y actividades prácticas.|A digital technology academy created by Kexory, offering live educational experiences to learn about and understand different areas of technology through visual explanations, participation and practical activities.'
  ],
  [
    '¿A quién está dirigido?|Who is it for?',
    'Está dirigido a cualquier persona interesada en la tecnología, desde quienes desean comenzar a aprender hasta quienes buscan ampliar sus conocimientos y explorar nuevas áreas. No necesitas conocimientos avanzados para participar.|It is designed for anyone interested in technology, from beginners to those looking to expand their knowledge and explore new areas. No advanced knowledge is required to participate.'
  ],
  [
    '¿Cómo se imparten las sesiones?|How are sessions delivered?',
    'Las sesiones se imparten en directo e incluyen explicaciones visuales, ejemplos, preguntas, ejercicios y espacios de participación.|Sessions are delivered live and include visual explanations, examples, questions, exercises and opportunities to participate.'
  ],
  [
    '¿Cuánto dura el programa?|How long is the program?',
    'Tres semanas, con seis sesiones: dos por semana, los sábados y domingos. Cada sesión dura 90 minutos, de 11:00 a 12:30, hora de Tampico, México.|Three weeks, with six sessions: two per week, on Saturdays and Sundays. Each session lasts 90 minutes, from 11:00 AM to 12:30 PM Tampico, Mexico time.'
  ],
  [
    '¿Qué diferencia hay entre Essential y Plus?|What is the difference between Essential and Plus?',
    'Ambos planes incluyen las seis sesiones en directo. Plus añade prioridad en la atención de preguntas, un cuaderno de trabajo ampliado, ejercicios adicionales, tres guías educativas ampliadas y una sesión grupal complementaria.|Both plans include all six live sessions. Plus adds priority for questions, an extended workbook, additional exercises, three extended educational guides and a complementary group session.'
  ],
  [
    '¿Cómo se accede a las reuniones?|How do I join the meetings?',
    'Una vez confirmado el pago, recibirás automáticamente por correo electrónico un enlace para unirte a la comunidad oficial de Kivoplix en WhatsApp. Allí compartiremos los enlaces de acceso a las sesiones, avisos, instrucciones y materiales generales del programa.|Once your payment is confirmed, you will automatically receive an email with an invitation link to the official Kivoplix WhatsApp community. There, we will share session access links, announcements, instructions and general program materials.'
  ],
  [
    '¿Qué materiales se reciben?|What materials do I get?',
    'Todos los participantes reciben materiales de repaso, actividades, ejercicios y las seis guías introductorias, una por cada pilar. Los participantes Plus también reciben acceso a ocho guías educativas ampliadas, de las cuales pueden seleccionar tres según sus intereses.|All participants receive review materials, activities, exercises and six introductory guides, one for each pillar. Plus participants also receive access to eight extended educational guides, from which they can select three according to their interests.'
  ],
  [
    '¿Cómo funciona el programa de recomendación?|How does the referral program work?',
    'Puedes recomendar Kivoplix mediante tu enlace o código de recomendación. Cuando una persona invitada realiza y confirma una compra Plus, puedes recibir una recompensa equivalente al 50% del importe que pagaste por tu propia inscripción. La recompensa se aplica una sola vez por participante y no se genera si la persona invitada compra Essential. Consulta las condiciones completas en la sección de promociones.|You can recommend Kivoplix using your referral link or code. When an invited person completes and confirms a Plus purchase, you may receive a reward equivalent to 50% of the amount you paid for your own enrollment. The reward applies once per participant and is not generated if the invited person purchases Essential. See the full terms in the promotions section.'
  ],
  [
    '¿Qué ocurre si no puedo asistir?|What if I cannot attend?',
    'Las sesiones no se graban. Si no puedes asistir a una sesión, podrás solicitar una sesión individual de recuperación que se coordinará para que recibas la explicación y tengas la oportunidad de hacer tus preguntas directamente.|Sessions are not recorded. If you cannot attend a session, you may request an individual make-up session, which will be arranged so you can receive the explanation and ask your questions directly.'
  ],
  [
    '¿Cómo contacto al equipo?|How can I contact the team?',
    'La comunidad oficial de WhatsApp será el canal principal para recibir avisos e información del programa. Para consultas individuales o asuntos relacionados con tu inscripción, también puedes escribir al correo electrónico de contacto que aparece en el pie de página.|The official WhatsApp community will be the main channel for program announcements and information. For individual inquiries or matters related to your enrollment, you can also contact us using the email address displayed in the website footer.'
  ]
],

  legal: {
  "terminos": {
    "es": "Términos y condiciones",
    "en": "Terms and Conditions",
    "intro": {
      "es": "Última actualización: 30 de noviembre de 2026. Estos términos regulan la información, inscripción y participación en la primera generación de Kivoplix. Léelos antes de contratar. La contratación solo estará disponible cuando el sistema de pago y el proceso de confirmación estén habilitados.",
      "en": "Last updated: November 30, 2026. These terms govern the information, enrollment and participation in the first Kivoplix cohort. Please read them before purchasing. Enrollment will only be available once the payment and confirmation systems are enabled."
    },
    "sections": [
      {
        "title": {
          "es": "Identidad del proveedor y relación entre Kexory y Kivoplix",
          "en": "Provider identity and relationship between Kexory and Kivoplix"
        },
        "body": {
          "es": [
            "El proveedor contractual del programa es Efrain Cruz Gaspar, persona física, quien ofrece el servicio bajo el nombre comercial Kivoplix. Correo de contacto: erickcruz.05dev@gmail.com. Teléfono de contacto: +52 8331478718.",
            "Kivoplix es un proyecto/producto educativo asociado a la marca Kexory. Kexory y Kivoplix se utilizan como nombres comerciales y no se presentan en estos términos como sociedades mercantiles constituidas ni como personas jurídicas independientes. Erick Cruz participa como fundador y responsable del desarrollo y operación del producto; esta descripción no sustituye la identidad del proveedor contractual indicada arriba."
          ],
          "en": [
            "The contractual provider of the program is Efrain Cruz Gaspar, an individual operating under the trade name Kivoplix. Contact email: erickcruz.05dev@gmail.com. Contact telephone: +52 8331478718.",
            "Kivoplix is an educational project/product associated with the Kexory brand. Kexory and Kivoplix are used as trade names and are not represented in these terms as incorporated companies or separate legal entities. Erick Cruz participates as the product founder and is responsible for its development and day-to-day operation; this description does not replace the identity of the contractual provider stated above."
          ]
        }
      },
      {
        "title": {
          "es": "Objeto y alcance del servicio",
          "en": "Purpose and scope of the service"
        },
        "body": {
          "es": [
            "Kivoplix ofrece una experiencia educativa digital de tecnología, organizada en seis pilares: hardware y computación; software y programación; internet e infraestructura tecnológica; inteligencia artificial; ciberseguridad y privacidad; y ciencia e innovación tecnológica. El servicio de la primera generación incluye sesiones educativas en directo y los materiales o beneficios correspondientes al plan comprado."
          ],
          "en": [
            "Kivoplix offers a digital technology learning experience organized into six pillars: hardware and computing; software and programming; internet and technology infrastructure; artificial intelligence; cybersecurity and privacy; and science and technological innovation. The first-cohort service includes live educational sessions and the materials or benefits corresponding to the purchased plan."
          ]
        }
      },
      {
        "title": {
          "es": "Requisitos de elegibilidad y mayoría de edad",
          "en": "Eligibility and minimum age"
        },
        "body": {
          "es": [
            "La primera generación está dirigida exclusivamente a personas que tengan 18 años cumplidos o más al momento de inscribirse. Al contratar, la persona declara que cumple este requisito y que los datos proporcionados son verdaderos. No se ofrece en esta generación una modalidad de inscripción para menores con autorización parental. Si se detecta razonablemente que una inscripción incumple este requisito, el proveedor podrá suspender su acceso y gestionar la cancelación y devolución que corresponda conforme a la ley."
          ],
          "en": [
            "The first cohort is exclusively for individuals who are at least 18 years old when enrolling. By purchasing, the participant represents that they meet this requirement and that the information provided is accurate. This cohort does not offer enrollment for minors with parental authorization. If there are reasonable grounds to believe an enrollment does not meet this requirement, the provider may suspend access and handle cancellation and any applicable refund in accordance with law."
          ]
        }
      },
      {
        "title": {
          "es": "Características del programa educativo",
          "en": "Program features"
        },
        "body": {
          "es": [
            "El programa se imparte en formato digital y en directo. Incluye explicaciones, ejemplos, actividades, ejercicios, preguntas y participación de acuerdo con la dinámica de cada sesión. Kivoplix es una iniciativa educativa independiente; salvo que se indique expresamente por escrito, no es una institución educativa oficialmente reconocida, no otorga grados académicos ni promete certificaciones oficiales, acreditaciones profesionales o resultados laborales."
          ],
          "en": [
            "The program is delivered digitally and live. It includes explanations, examples, activities, exercises, questions and participation according to each session’s format. Kivoplix is an independent educational initiative; unless expressly stated in writing, it is not an officially recognized educational institution and does not award academic degrees or promise official certificates, professional credentials or employment outcomes."
          ]
        }
      },
      {
        "title": {
          "es": "Calendario, horarios y sesiones en directo",
          "en": "Schedule, times and live sessions"
        },
        "body": {
          "es": [
            "La primera generación está programada para seis sesiones de 90 minutos, de 11:00 a 12:30, hora de Tampico, México (UTC-6): 5 de diciembre de 2026, Hardware y computación; 6 de diciembre, Software y programación; 12 de diciembre, Internet e infraestructura tecnológica; 13 de diciembre, Inteligencia artificial; 19 de diciembre, Ciberseguridad y privacidad; y 20 de diciembre, Ciencia e innovación tecnológica.",
            "Las sesiones se realizarán mediante la plataforma de videoconferencia indicada por Kivoplix, actualmente prevista como Jitsi. Los enlaces e instrucciones se comunicarán a los participantes inscritos. Las sesiones no se graban ni se garantiza la entrega de una grabación posterior. Si resulta necesario cambiar una fecha, hora, plataforma o instructor, se comunicará con anticipación razonable y se procurará una alternativa equivalente."
          ],
          "en": [
            "The first cohort is scheduled for six 90-minute sessions, from 11:00 a.m. to 12:30 p.m., Tampico, Mexico time (UTC-6): December 5, 2026, Hardware and Computing; December 6, Software and Programming; December 12, Internet and Technology Infrastructure; December 13, Artificial Intelligence; December 19, Cybersecurity and Privacy; and December 20, Science and Technological Innovation.",
            "Sessions will take place using the video-conferencing platform identified by Kivoplix, currently planned to be Jitsi. Access links and instructions will be sent to enrolled participants. Sessions are not recorded and no later recording is promised. If a date, time, platform or instructor must change, participants will be notified within a reasonable time and an equivalent alternative will be sought."
          ]
        }
      },
      {
        "title": {
          "es": "Planes, precios y beneficios",
          "en": "Plans, prices and benefits"
        },
        "body": {
          "es": [
            "Kivoplix Essential tiene un precio anunciado de 9 USD por pago único. Incluye las seis sesiones en directo, materiales de repaso, actividades, ejercicios y acceso a la comunidad durante la primera generación.",
            "Kivoplix Plus tiene un precio de lanzamiento de 15 USD para los primeros 50 compradores Plus y un precio posterior anunciado de 18 USD. Incluye los beneficios de Essential, prioridad en la atención de preguntas, cuaderno de trabajo ampliado, ejercicios adicionales, tres guías educativas ampliadas seleccionadas por el participante de un catálogo de ocho y una sesión grupal complementaria de preguntas y análisis de aproximadamente 45 minutos.",
            "Los primeros 40 compradores totales de cualquier plan reciben seis guías introductorias, una por cada pilar. Este beneficio no se extiende automáticamente a los compradores Plus que se inscriban después de agotarse ese cupo. Los precios, cupos y beneficios aplicables a una compra serán los que se muestren de forma clara antes de confirmar el pago. Los importes finales, impuestos y cargos aplicables deben mostrarse antes de pagar."
          ],
          "en": [
            "Kivoplix Essential is advertised at a one-time price of USD 9. It includes all six live sessions, review materials, activities, exercises and access to the community during the first cohort.",
            "Kivoplix Plus has a launch price of USD 15 for the first 50 Plus purchasers and an advertised later price of USD 18. It includes Essential benefits, priority handling of questions, an extended workbook, additional exercises, three extended educational guides selected by the participant from a catalogue of eight, and a complementary group question-and-analysis session of approximately 45 minutes.",
            "The first 40 purchasers overall, regardless of plan, receive six introductory guides, one for each pillar. This benefit does not automatically extend to Plus purchasers who enroll after that quota has been filled. The prices, quotas and benefits applicable to a purchase are those clearly displayed before payment is confirmed. The total amount, taxes and applicable charges must be shown before payment."
          ]
        }
      },
      {
        "title": {
          "es": "Proceso de inscripción y pagos",
          "en": "Enrollment and payments"
        },
        "body": {
          "es": [
            "La persona interesada deberá proporcionar los datos solicitados, seleccionar un plan y completar el proceso de pago mediante el proveedor de pagos que se identifique en el checkout cuando esté habilitado. Los datos de tarjeta o cuenta deberán introducirse únicamente en la interfaz segura del proveedor de pagos, no en mensajes dirigidos a Kivoplix. La inscripción se considerará confirmada únicamente cuando el proveedor valide el pago y Kivoplix pueda verificarlo. Una pantalla de éxito o una redirección, por sí sola, no acredita que el pago haya sido recibido."
          ],
          "en": [
            "The prospective participant must provide the requested information, select a plan and complete payment through the payment provider identified at checkout once enabled. Card or bank details should be entered only in the payment provider’s secure interface, not in messages to Kivoplix. Enrollment is confirmed only after the provider validates the payment and Kivoplix can verify it. A success screen or redirect alone does not prove that payment was received."
          ]
        }
      },
      {
        "title": {
          "es": "Confirmación de compra e identificador de pedido",
          "en": "Purchase confirmation and order reference"
        },
        "body": {
          "es": [
            "Tras verificar el pago, el proveedor podrá enviar una confirmación al correo proporcionado con el plan, importe, fecha y referencia de la operación. La persona participante deberá conservar esa confirmación y comunicar la referencia al solicitar soporte. Si no recibe confirmación, deberá contactar a Kivoplix antes de intentar pagar nuevamente, para evitar duplicidades."
          ],
          "en": [
            "After verifying payment, the provider may send a confirmation to the supplied email address showing the plan, amount, date and transaction reference. Participants should keep this confirmation and provide the reference when requesting support. If no confirmation is received, contact Kivoplix before attempting another payment to avoid duplicate charges."
          ]
        }
      },
      {
        "title": {
          "es": "Acceso a la comunidad de WhatsApp",
          "en": "Access to the WhatsApp community"
        },
        "body": {
          "es": [
            "La comunidad oficial de WhatsApp es el canal principal y obligatorio de comunicación para esta primera generación. Allí se compartirán avisos, instrucciones y enlaces de acceso a las sesiones. La persona participante necesita una cuenta de WhatsApp y deberá solicitar el ingreso siguiendo las instrucciones de validación que se comuniquen después de confirmar su pago. La invitación no debe compartirse con personas no inscritas. WhatsApp es un servicio de un tercero y se rige también por sus propios términos y aviso de privacidad. Al participar en un grupo, el número y ciertos datos de perfil pueden ser visibles para otros integrantes, según la configuración de WhatsApp."
          ],
          "en": [
            "The official WhatsApp community is the primary and mandatory communication channel for this first cohort. Announcements, instructions and session links will be shared there. Participants need a WhatsApp account and must request access following the validation instructions provided after payment confirmation. The invitation must not be shared with non-enrolled individuals. WhatsApp is a third-party service and is also governed by its own terms and privacy notice. In a group, a participant’s phone number and certain profile details may be visible to other members, depending on WhatsApp settings."
          ]
        }
      },
      {
        "title": {
          "es": "Materiales educativos y beneficios promocionales",
          "en": "Educational materials and promotional benefits"
        },
        "body": {
          "es": [
            "Los materiales incluidos dependen del plan comprado y de los cupos promocionales vigentes al momento de la compra. Los materiales generales pueden incluir presentaciones, glosarios, ejercicios y recursos de repaso. La entrega de guías promocionales y ampliadas se rige además por la Política de uso de materiales educativos. Los beneficios promocionales no son acumulables ni transferibles salvo que se indique expresamente."
          ],
          "en": [
            "Included materials depend on the purchased plan and the promotional quotas in effect at the time of purchase. General materials may include presentations, glossaries, exercises and review resources. Promotional and extended guide delivery is also governed by the Educational Materials Usage Policy. Promotional benefits are not cumulative or transferable unless expressly stated."
          ]
        }
      },
      {
        "title": {
          "es": "Asistencia y recuperación de sesiones",
          "en": "Attendance and make-up sessions"
        },
        "body": {
          "es": [
            "La asistencia a las sesiones en directo es responsabilidad de la persona participante. Si no puede asistir, podrá solicitar una sesión de recuperación individual o grupal con otras personas ausentes, coordinada razonablemente según disponibilidad. La recuperación no implica que exista una grabación ni garantiza el mismo horario o formato de la sesión original. La inasistencia por sí sola no genera un reembolso automático; esto no limita los derechos que la ley reconozca en cada caso."
          ],
          "en": [
            "Attendance at live sessions is the participant’s responsibility. If unable to attend, the participant may request an individual or group make-up session with other absent participants, arranged reasonably subject to availability. A make-up session does not mean a recording exists and does not guarantee the same time or format as the original session. Absence alone does not automatically create a refund entitlement; this does not limit rights granted by applicable law."
          ]
        }
      },
      {
        "title": {
          "es": "Cancelaciones y reembolsos",
          "en": "Cancellations and refunds"
        },
        "body": {
          "es": [
            "Las solicitudes de cancelación y reembolso se rigen por la Política de cancelaciones y reembolsos, que forma parte de estos términos. Ninguna cláusula de esta página pretende excluir o reducir derechos irrenunciables reconocidos por la legislación de protección al consumidor que resulte aplicable."
          ],
          "en": [
            "Cancellation and refund requests are governed by the Cancellations and Refunds Policy, which forms part of these terms. Nothing on this page is intended to exclude or reduce non-waivable rights granted by applicable consumer-protection law."
          ]
        }
      },
      {
        "title": {
          "es": "Conducta y uso de la comunidad",
          "en": "Conduct and community use"
        },
        "body": {
          "es": [
            "Las personas participantes deberán mantener un trato respetuoso, no acosar ni discriminar a otras personas, no interrumpir deliberadamente las sesiones, no publicar contenido ilícito o abusivo y no utilizar la comunidad para spam, fraude, publicidad no autorizada o distribución de materiales sin permiso. El proveedor podrá moderar, limitar o retirar el acceso ante incumplimientos graves o reiterados, procurando comunicar el motivo y sin afectar derechos legales de la persona consumidora."
          ],
          "en": [
            "Participants must act respectfully, refrain from harassing or discriminating against others, avoid deliberately disrupting sessions, refrain from posting unlawful or abusive content, and not use the community for spam, fraud, unauthorized advertising or distribution of materials without permission. The provider may moderate, restrict or remove access for serious or repeated violations, seeking to communicate the reason and without affecting the consumer’s legal rights."
          ]
        }
      },
      {
        "title": {
          "es": "Propiedad intelectual",
          "en": "Intellectual property"
        },
        "body": {
          "es": [
            "Los textos, guías, presentaciones, diseños, ejercicios, recursos visuales, marcas y demás contenidos están protegidos por las normas de propiedad intelectual en la medida que corresponda. Erick Cruz es identificado como autor de los materiales originales que haya creado, salvo que en un material se indique otro autor o titular. La marca Kivoplix o Kexory no se convierte por sí sola en titular de derechos de autor. El proveedor solo podrá ofrecer y licenciar materiales respecto de los cuales tenga autorización válida del autor o titular. La compra concede únicamente la licencia personal descrita en la Política de uso de materiales educativos."
          ],
          "en": [
            "Texts, guides, presentations, designs, exercises, visual resources, trademarks and other content are protected by applicable intellectual-property laws to the extent provided by law. Erick Cruz is identified as the author of original materials he has created, unless a material identifies another author or rights holder. The Kivoplix or Kexory brand does not by itself become the copyright owner. The provider may offer and license only materials for which it has valid authorization from the author or rights holder. A purchase grants only the personal licence described in the Educational Materials Usage Policy."
          ]
        }
      },
      {
        "title": {
          "es": "Disponibilidad y modificaciones del servicio",
          "en": "Service availability and changes"
        },
        "body": {
          "es": [
            "Kivoplix realizará esfuerzos razonables para prestar el servicio según lo anunciado. Podrán realizarse ajustes menores de orden, ejemplos, materiales, plataforma o dinámica cuando sean necesarios y no reduzcan sustancialmente el servicio comprado. Si una modificación afecta de forma importante una prestación esencial, se informará y se ofrecerá una solución razonable conforme a la ley. No se garantiza disponibilidad ininterrumpida de plataformas de terceros."
          ],
          "en": [
            "Kivoplix will make reasonable efforts to provide the service as advertised. Minor changes to order, examples, materials, platform or session format may be made when necessary and where they do not substantially reduce the purchased service. If a change materially affects an essential feature, participants will be informed and a reasonable solution will be offered in accordance with law. Continuous availability of third-party platforms is not guaranteed."
          ]
        }
      },
      {
        "title": {
          "es": "Limitación de responsabilidad",
          "en": "Limitation of liability"
        },
        "body": {
          "es": [
            "El contenido tiene fines educativos e informativos y no constituye asesoría profesional, certificación, garantía de resultados ni recomendación para ejecutar cambios en sistemas, inversiones o decisiones empresariales. En la medida permitida por la ley, el proveedor no será responsable por interrupciones atribuibles exclusivamente a servicios de terceros o por usos que la persona participante haga del contenido fuera de su finalidad educativa. Nada de esta cláusula excluye responsabilidad por dolo, negligencia cuando legalmente no pueda excluirse, incumplimiento de obligaciones esenciales ni derechos irrenunciables del consumidor."
          ],
          "en": [
            "The content is educational and informational and does not constitute professional advice, certification, a guarantee of results or a recommendation to make changes to systems, investments or business decisions. To the extent permitted by law, the provider is not responsible for interruptions attributable solely to third-party services or for uses of the content outside its educational purpose. Nothing in this clause excludes liability for wilful misconduct, negligence where it cannot legally be excluded, breach of essential obligations or non-waivable consumer rights."
          ]
        }
      },
      {
        "title": {
          "es": "Legislación aplicable y resolución de controversias",
          "en": "Applicable law and dispute resolution"
        },
        "body": {
          "es": [
            "Estos términos se interpretarán conforme a las leyes de México, sin perjuicio de las normas imperativas de protección al consumidor que resulten aplicables en el lugar de residencia de la persona consumidora. Las partes procurarán resolver cualquier diferencia mediante comunicación directa. La persona consumidora conserva el derecho de acudir a PROFECO u otra autoridad competente cuando corresponda. La elección de ley no priva a la persona consumidora de protecciones obligatorias que no puedan excluirse por contrato."
          ],
          "en": [
            "These terms will be interpreted under the laws of Mexico, without prejudice to mandatory consumer-protection rules applicable in the consumer’s place of residence. The parties will seek to resolve disputes through direct communication. Consumers retain the right to contact PROFECO or another competent authority where applicable. The choice of law does not deprive consumers of mandatory protections that cannot be excluded by contract."
          ]
        }
      },
      {
        "title": {
          "es": "Contacto",
          "en": "Contact"
        },
        "body": {
          "es": [
            "Para consultas sobre el programa, compras o estos términos: erickcruz.05dev@gmail.com; teléfono 8331478718. Domicilio del proveedor: [PENDIENTE: completar antes de publicar]."
          ],
          "en": [
            "For questions about the program, purchases or these terms: erickcruz.05dev@gmail.com; telephone 8331478718. Provider address: [PENDING: complete before publication]."
          ]
        }
      }
    ]
  },
  "privacidad": {
    "es": "Aviso de privacidad",
    "en": "Privacy Notice",
    "intro": {
      "es": "Última actualización: 1 de diciembre de 2026. Este aviso describe el tratamiento de datos personales relacionado con el sitio y los servicios de Kivoplix. Debe ponerse a disposición antes de recopilar datos personales.",
"en": "Last updated: December 1, 2026. This notice describes the processing of personal data related to the Kivoplix website and services. It must be made available before personal data is collected."
    },
    "sections": [
      {
        "title": {
          "es": "Identidad y domicilio del responsable",
          "en": "Identity and address of the data controller"
        },
        "body": {
          "es": [
            "El responsable del tratamiento es Efrain Cruz Gaspar, persona física que ofrece el servicio bajo el nombre comercial Kivoplix. Correo para privacidad y derechos ARCO: erickcruz.05dev@gmail.com. Teléfono: 8331478718. Kivoplix y Kexory son nombres comerciales y no sustituyen la identidad de la persona responsable."
          ],
          "en": [
            "The data controller is Efrain Cruz Gaspar, an individual offering the service under the Kivoplix trade name. Privacy and data-rights email: erickcruz.05dev@gmail.com. Telephone: 8331478718. Kivoplix and Kexory are trade names and do not replace the identity of the controller."
          ]
        }
      },
      {
        "title": {
          "es": "Datos personales recopilados",
          "en": "Personal data collected"
        },
        "body": {
          "es": [
            "Según la interacción y las funciones efectivamente habilitadas, pueden tratarse: nombre; correo electrónico; plan y estado de inscripción; importe, moneda, fecha y referencia de pago; comunicaciones de soporte; selección de guías Plus; código o referencia de recomendación; y datos necesarios para comprobar acceso o prevenir fraude.",
            "Al visitar el sitio, el navegador guarda localmente preferencias como idioma, reducción de movimiento y cursor personalizado mediante localStorage. Además, Google Analytics 4 recopila información sobre el uso del sitio, como páginas visitadas, interacciones, duración de las visitas, navegador, dispositivo, idioma y datos técnicos relacionados. El servidor de alojamiento y los servicios externos también pueden recibir datos técnicos habituales, como dirección IP, fecha y hora, tipo de navegador, dispositivo y solicitudes de recursos. Estos datos se utilizan para analizar el funcionamiento y mejorar la experiencia del sitio. No se utilizan píxeles publicitarios ni herramientas de publicidad personalizada.",
            "No se solicita deliberadamente información personal sensible. El formulario de inscripción solicita un número de teléfono para verificar solicitudes de acceso y administrar la comunidad. Al unirse a un grupo de WhatsApp, ese número y ciertos datos de perfil pueden ser visibles para otros miembros según la configuración de ese servicio y las opciones de privacidad de WhatsApp."
          ],
          "en": [
            "Depending on the interaction and the features actually enabled, the following may be processed: name; email address; plan and enrollment status; payment amount, currency, date and reference; support communications; Plus guide selections; referral code or reference; and information needed to verify access or prevent fraud.",
            "When visiting the website, the browser stores preferences such as language, reduced motion and custom cursor settings locally through localStorage. In addition, Google Analytics 4 collects information about website usage, such as pages visited, interactions, visit duration, browser, device, language and related technical data. The hosting server and external services may also receive ordinary technical data such as IP address, date and time, browser type, device and resource requests. This information is used to analyze website performance and improve the user experience. Advertising pixels and personalized advertising tools are not used.",
            "Sensitive personal information is not deliberately requested. The enrollment form requests a telephone number to verify access requests and administer the community. When joining a WhatsApp group, that number and certain profile information may be visible to other members depending on that service’s settings and WhatsApp privacy options."
          ]
        }
      },
      {
        "title": {
          "es": "Finalidades del tratamiento",
          "en": "Purposes of processing"
        },
        "body": {
          "es": [
            "Las finalidades primarias son: gestionar solicitudes e inscripciones; confirmar y conciliar pagos; administrar planes y beneficios; enviar instrucciones, avisos y materiales; facilitar el acceso a sesiones y comunidad; atender preguntas, incidencias y recuperaciones; gestionar cancelaciones, reembolsos y referidos; mantener registros de operaciones; prevenir fraude y proteger la seguridad del servicio; y cumplir obligaciones legales, fiscales o contables.",
            "No se utilizarán los datos para enviar publicidad o promociones no relacionadas sin la base legal o consentimiento que corresponda. No se venden datos personales. Si en el futuro se pretende usar datos para marketing directo, se habilitará un mecanismo separado y opcional cuando sea legalmente necesario."
          ],
          "en": [
            "Primary purposes are: handling inquiries and enrollments; confirming and reconciling payments; administering plans and benefits; sending instructions, announcements and materials; enabling access to sessions and the community; responding to questions, issues and make-up requests; handling cancellations, refunds and referrals; maintaining transaction records; preventing fraud and protecting service security; and complying with legal, tax or accounting obligations.",
            "Data will not be used to send unrelated advertising or promotions without the applicable legal basis or consent. Personal data is not sold. If direct marketing is introduced in the future, a separate optional mechanism will be provided where legally required."
          ]
        }
      },
      {
        "title": {
          "es": "Datos necesarios para la prestación del servicio",
          "en": "Data required to provide the service"
        },
        "body": {
          "es": [
            "El nombre, correo electrónico y número de teléfono son necesarios para identificar y administrar la inscripción, enviar comunicaciones relacionadas con el servicio, verificar solicitudes de acceso a la comunidad y resolver incidencias. El teléfono se utilizará para cotejar la identidad de la persona que solicita ingresar a la comunidad con los datos de su inscripción y pago; no se utilizará para publicidad no relacionada. Los datos de plan, pago y transacción son necesarios para confirmar el acceso y administrar la compra. Si una persona no proporciona los datos indispensables, puede no ser posible completar su inscripción o prestar el servicio. Las preferencias de idioma y presentación guardadas localmente no son necesarias para comprar."
          ],
          "en": [
            "Name, email address and telephone number are needed to identify and administer enrollment, send service-related communications, verify community access requests and resolve issues. The telephone number will be used to match the person requesting community access with the enrollment and payment records; it will not be used for unrelated advertising. Plan, payment and transaction information are needed to confirm access and administer the purchase. If a person does not provide essential information, enrollment or service delivery may not be possible. Locally stored language and display preferences are not required to purchase."
          ]
        }
      },
      {
        "title": {
          "es": "Datos de compra y administración",
          "en": "Purchase and administration data"
        },
        "body": {
          "es": [
            "Se podrán conservar referencias de pedido, comprobantes, importe, moneda, fecha, estado del pago, plan adquirido, devoluciones y comunicaciones necesarias para resolver aclaraciones. Los datos completos de tarjetas o credenciales bancarias deben ser capturados directamente por el proveedor de pagos y no por Kivoplix. El proveedor de pagos podrá comunicar datos limitados de la operación, como identificador, estado, importe, marca de tarjeta o últimos dígitos, según su configuración."
          ],
          "en": [
            "Order references, receipts, amount, currency, date, payment status, purchased plan, refunds and communications needed to resolve disputes may be retained. Full card details or bank credentials should be entered directly with the payment provider, not Kivoplix. The payment provider may share limited transaction information, such as an identifier, status, amount, card brand or last digits, depending on its configuration."
          ]
        }
      },
      {
        "title": {
          "es": "Analítica y estadísticas del sitio web",
          "en": "Website analytics and statistics"
        },
        "body": {
         "es": [
        "El sitio utiliza Google Analytics 4, un servicio de análisis web proporcionado por Google. Esta herramienta permite conocer cómo las personas utilizan Kivoplix, qué páginas visitan, qué interacciones realizan y obtener estadísticas generales sobre el funcionamiento del sitio. La información recopilada puede incluir datos del navegador, dispositivo, idioma, ubicación aproximada y actividad dentro del sitio. Google procesa esta información conforme a sus propias condiciones y políticas de privacidad. Kivoplix no utiliza estos datos para vender información personal ni para crear campañas de publicidad personalizada."
        ],
         "en": [
        "The website uses Google Analytics 4, a web analytics service provided by Google. This tool helps understand how people use Kivoplix, which pages they visit, what interactions they perform and provides general statistics about website performance. The information collected may include browser, device, language, approximate location and activity within the website. Google processes this information under its own terms and privacy policies. Kivoplix does not use this data to sell personal information or create personalized advertising campaigns."
        ] 
        }
      },
      {
        "title": {
          "es": "Proveedores tecnológicos y encargados",
          "en": "Technology providers and processors"
        },
        "body": {
          "es": [
           "El sitio utiliza Google Analytics 4 para obtener estadísticas de uso y funcionamiento. Google Fonts se utiliza para cargar tipografías. Los servicios de alojamiento y distribución del sitio pueden procesar datos técnicos de conexión. WhatsApp se utiliza como canal comunitario y de comunicación; Jitsi está previsto como plataforma para sesiones en directo. Estos proveedores pueden procesar información conforme a sus propios términos y avisos de privacidad, incluso desde servidores ubicados en otros países.",
          ],
          "en": [
           "The website uses Google Analytics 4 to obtain usage and performance statistics. Google Fonts is used to load typefaces. Website hosting and content-delivery services may process technical connection data. WhatsApp is used as a community and communication channel; Jitsi is planned as the live-session platform. These providers may process information under their own terms and privacy notices, including on servers located in other countries.",
          ]
        }
      },
      {
        "title": {
          "es": "Transferencias y tratamiento internacional",
          "en": "Transfers and international processing"
        },
        "body": {
         "es": [
         "Al utilizar servicios externos como Google Analytics 4, Google Fonts, WhatsApp, Jitsi y alojamiento web, ciertos datos técnicos y de uso pueden ser procesados fuera de México o comunicados a dichos proveedores para prestar sus servicios. El responsable procurará utilizar proveedores adecuados, limitar los datos compartidos a lo necesario y cumplir los requisitos legales aplicables. No se venden ni se ceden datos para que terceros los exploten con fines propios de publicidad."
         ],
         "en": [
         "When using external services such as Google Analytics 4, Google Fonts, WhatsApp, Jitsi and web hosting, certain technical and usage data may be processed outside Mexico or disclosed to those providers to deliver their services. The controller will seek to use appropriate providers, limit shared data to what is necessary and comply with applicable legal requirements. Data is not sold or disclosed for third parties to exploit for their own advertising purposes."
         ] 
        }
      },
      {
        "title": {
          "es": "Conservación y eliminación de datos",
          "en": "Data retention and deletion"
        },
        "body": {
          "es": [
            "Los datos se conservarán solo durante el tiempo necesario para las finalidades informadas, la prestación del servicio, atención de aclaraciones y cumplimiento de obligaciones legales, fiscales, contables o defensa de reclamaciones. Los registros que deban conservarse por obligación legal podrán mantenerse bloqueados o con acceso restringido una vez que dejen de ser necesarios para la operación ordinaria. No se establece un plazo único ficticio para todos los datos; la duración dependerá de su categoría y obligación aplicable."
          ],
          "en": [
            "Data will be retained only for as long as necessary for the stated purposes, service delivery, dispute handling and compliance with legal, tax, accounting or claims-related obligations. Records that must be retained by law may be blocked or access-restricted once they are no longer needed for ordinary operations. No single artificial retention period is imposed on all data; duration depends on the data category and applicable obligation."
          ]
        }
      },
      {
        "title": {
          "es": "Medidas de seguridad",
          "en": "Security measures"
        },
        "body": {
          "es": [
            "El responsable adoptará medidas administrativas, técnicas y físicas razonables, proporcionales al tipo de información y a los riesgos, para evitar pérdida, alteración, acceso o tratamiento no autorizado. Ningún sistema conectado a internet puede garantizar seguridad absoluta. Si ocurre una vulneración que afecte significativamente los derechos patrimoniales o morales de las personas titulares, se realizarán las comunicaciones que exija la legislación aplicable."
          ],
          "en": [
            "The controller will adopt reasonable administrative, technical and physical safeguards proportionate to the information and risks to prevent loss, alteration, unauthorized access or processing. No internet-connected system can guarantee absolute security. If a breach significantly affects data subjects’ property or moral rights, notifications required by applicable law will be made."
          ]
        }
      },
      {
        "title": {
          "es": "Derechos de los titulares",
          "en": "Data subject rights"
        },
        "body": {
          "es": [
            "La persona titular puede ejercer los derechos de acceso, rectificación, cancelación y oposición (ARCO), así como revocar el consentimiento cuando proceda. La cancelación puede estar limitada cuando los datos deban conservarse para cumplir obligaciones legales, fiscales, contractuales o para la defensa de derechos. También puede solicitar información sobre el tratamiento de sus datos."
          ],
          "en": [
            "Data subjects may exercise rights of access, rectification, cancellation and objection (ARCO), and withdraw consent where applicable. Cancellation may be limited where data must be retained to comply with legal, tax or contractual obligations or to defend legal claims. Data subjects may also request information about the processing of their data."
          ]
        }
      },
      {
        "title": {
          "es": "Procedimiento para ejercer derechos",
          "en": "How to exercise your rights"
        },
        "body": {
          "es": [
            "Envía una solicitud a erickcruz.05dev@gmail.com con el asunto “Derechos ARCO – Kivoplix”. Incluye tu nombre, un medio para recibir respuesta, una descripción clara de los datos y el derecho que deseas ejercer, y documentos razonables para acreditar identidad o representación. Para rectificación, indica el cambio y aporta la documentación que lo respalde.",
            "El responsable comunicará la determinación dentro del plazo legal aplicable, que bajo la ley mexicana es, en general, de hasta 20 días hábiles; si la solicitud resulta procedente, la hará efectiva dentro de los 15 días hábiles siguientes a la comunicación, con las ampliaciones permitidas por ley. También puedes limitar el uso o divulgación de datos escribiendo al mismo correo."
          ],
          "en": [
            "Send a request to erickcruz.05dev@gmail.com with the subject “ARCO Rights – Kivoplix”. Include your name, a means of receiving the response, a clear description of the data and right you wish to exercise, and reasonable documents to verify identity or authority to act. For rectification, specify the change and provide supporting documentation.",
            "The controller will communicate its decision within the applicable legal period, which under Mexican law is generally up to 20 business days; if the request is granted, it will be implemented within the following 15 business days after the decision is communicated, subject to extensions permitted by law. You may also request limits on the use or disclosure of your data by writing to the same email address."
          ]
        }
      },
      {
        "title": {
          "es": "Consentimiento y modificaciones",
          "en": "Consent and changes"
        },
        "body": {
          "es": [
            "Cuando la ley requiera consentimiento, este se solicitará mediante el mecanismo correspondiente. El uso de los datos necesarios para responder a una consulta o prestar un servicio también podrá basarse en la relación jurídica y demás supuestos permitidos por la ley. Este aviso podrá actualizarse por cambios operativos, tecnológicos o legales. La versión vigente se publicará en el sitio con su fecha de actualización; los cambios materiales se comunicarán por un medio razonable."
          ],
          "en": [
            "Where the law requires consent, it will be requested through the applicable mechanism. Processing necessary to respond to an inquiry or provide a service may also rely on the contractual relationship and other grounds permitted by law. This notice may be updated due to operational, technological or legal changes. The current version will be published on the website with its update date; material changes will be communicated through a reasonable channel."
          ]
        }
      },
      {
        "title": {
          "es": "Medios de contacto",
          "en": "Contact details"
        },
        "body": {
          "es": [
            "Para privacidad, solicitudes ARCO y consultas sobre datos personales: Efrain Cruz Gaspar, responsable del tratamiento; correo erickcruz.05dev@gmail.com; teléfono + 52 8331478718."
          ],
          "en": [
            "For privacy, ARCO requests and personal-data inquiries: Efrain Cruz Gaspar, data controller; email erickcruz.05dev@gmail.com; telephone +52 8331478718."
          ]
        }
      }
    ]
  },
  "cookies": {
    "es": "Política de cookies y tecnologías similares",
    "en": "Cookies and Similar Technologies Policy",
    "intro": {
      "es": "Última actualización: 1 de diciembre de 2026. Esta política describe las tecnologías locales y externas utilizadas en el sitio web de Kivoplix.",
      "en": "Last updated: December 1, 2026. This policy describes the local and external technologies used on the Kivoplix website."
    },
    "sections": [
      {
        "title": {
          "es": "Alcance",
          "en": "Scope"
        },
        "body": {
          "es": [
            "Esta política se aplica al sitio web de Kivoplix. Una cookie es un pequeño archivo que un sitio puede guardar en el navegador. También existen tecnologías similares, como localStorage, que guardan información local sin ser técnicamente cookies. Los proveedores externos pueden utilizar sus propias tecnologías conforme a sus avisos."
          ],
          "en": [
            "This policy applies to the Kivoplix website. A cookie is a small file a website may store in a browser. Similar technologies also exist, such as localStorage, which stores information locally but is not technically a cookie. External providers may use their own technologies under their respective notices."
          ]
        }
      },
      {
        "title": {
          "es": "Almacenamiento local del navegador",
          "en": "Browser local storage"
        },
        "body": {
          "es": [
            "La versión del código revisada utiliza localStorage del navegador para guardar las preferencias de idioma, reducción de movimiento y cursor personalizado. Estas preferencias permiten que el sitio recuerde la configuración elegida entre visitas. No son cookies y pueden eliminarse desde la configuración o los datos del sitio del navegador. Si se borran, el sitio puede volver a los valores predeterminados."
          ],
          "en": [
            "The reviewed code version uses browser localStorage to save language, reduced-motion and custom-cursor preferences. These preferences allow the website to remember the selected settings between visits. They are not cookies and can be deleted through the browser’s site settings or stored-site-data controls. If deleted, the website may return to its default settings."
          ]
        }
      },
      {
        "title": {
          "es": "Cookies propias y estrictamente necesarias",
          "en": "First-party and strictly necessary cookies"
        },
        "body": {
          "es": [
            "En los archivos del proyecto revisados no se identificó código que establezca cookies propias. El alojamiento web, la infraestructura de seguridad o servicios técnicos podrían utilizar cookies estrictamente necesarias para prestar sus funciones, según la configuración del proveedor. Si Kivoplix incorpora cookies propias, describirá su nombre, finalidad, duración y mecanismo de control en una versión actualizada de esta política."
          ],
          "en": [
            "No code setting first-party cookies was identified in the reviewed project files. Web hosting, security infrastructure or technical services may use strictly necessary cookies to provide their functions, depending on provider configuration. If Kivoplix adds first-party cookies, their names, purposes, duration and control mechanism will be described in an updated version of this policy."
          ]
        }
      },
      {
        "title": {
          "es": "Cookies y tecnologías analíticas o publicitarias",
          "en": "Analytics and advertising cookies or technologies"
        },
        "body": {
         "es": [
         "El sitio utiliza Google Analytics 4 para recopilar estadísticas sobre el uso y funcionamiento de la página. Esta herramienta puede utilizar cookies de analítica, como _ga, para distinguir visitantes y comprender sus interacciones con el sitio. La información puede incluir páginas visitadas, duración de las visitas, navegador, dispositivo y actividad general. Estas tecnologías se utilizan con fines estadísticos y de mejora del servicio, no para publicidad personalizada. Los nombres y la duración de las cookies pueden variar según la configuración del servicio y el navegador. Cuando la legislación aplicable exija consentimiento previo para utilizar estas tecnologías, este deberá obtenerse antes de activarlas."
         ],
         "en": [
         "The website uses Google Analytics 4 to collect statistics about website usage and performance. This tool may use analytics cookies, such as _ga, to distinguish visitors and understand their interactions with the website. The information may include pages visited, visit duration, browser, device and general activity. These technologies are used for statistical purposes and service improvement, not for personalized advertising. Cookie names and durations may vary depending on the service configuration and browser. Where applicable law requires prior consent for these technologies, that consent must be obtained before they are activated."
         ] 
        }
      },
      {
        "title": {
          "es": "Servicios y tecnologías de terceros",
          "en": "Third-party services and technologies"
        },
        "body": {
          "es": [
        "El sitio utiliza Google Analytics 4 como servicio externo de analítica web. Esta herramienta puede utilizar cookies y tecnologías similares para recopilar estadísticas sobre el uso del sitio. También se cargan fuentes tipográficas desde Google Fonts. Los enlaces a WhatsApp y el uso previsto de Jitsi pueden dirigir al usuario a servicios externos, que pueden aplicar sus propias cookies, almacenamiento y políticas. Kivoplix no controla las tecnologías que dichos proveedores establezcan. Consulta los avisos de cada proveedor antes de utilizar sus servicios."
        ],
        "en": [
        "The website uses Google Analytics 4 as an external web analytics service. This tool may use cookies and similar technologies to collect statistics about website usage. Typefaces are also loaded from Google Fonts. Links to WhatsApp and the planned use of Jitsi may direct users to external services, which may apply their own cookies, storage and policies. Kivoplix does not control the technologies set by these providers. Review each provider’s notices before using their services."
        ]
        }
      },
      {
        "title": {
          "es": "Gestión de preferencias y eliminación",
          "en": "Managing preferences and deletion"
        },
        "body": {
          "es": [
            "Puedes administrar o eliminar cookies y almacenamiento local desde la configuración de privacidad del navegador, bloquear cookies de terceros o borrar los datos de un sitio. La desactivación de ciertas tecnologías puede afectar funciones externas o hacer que las preferencias visuales no se conserven. La configuración de cada navegador es distinta; consulta su documentación oficial."
          ],
          "en": [
            "You can manage or delete cookies and local storage through your browser’s privacy settings, block third-party cookies or clear a website’s stored data. Disabling certain technologies may affect external functions or prevent visual preferences from being saved. Browser settings differ; consult your browser’s official documentation."
          ]
        }
      },
      {
        "title": {
          "es": "Cambios y contacto",
          "en": "Changes and contact"
        },
        "body": {
          "es": [
            "Esta política se actualizará si se incorporan nuevas cookies, herramientas o proveedores. La fecha de actualización aparecerá al inicio del documento. Para consultas, escribe a erickcruz.05dev@gmail.com o llama al 8331478718."
          ],
          "en": [
            "This policy will be updated if new cookies, tools or providers are introduced. The update date will appear at the beginning of the document. For questions, email erickcruz.05dev@gmail.com or call 8331478718."
          ]
        }
      }
    ]
  },
  "reembolsos": {
    "es": "Política de cancelaciones y reembolsos",
    "en": "Cancellations and Refunds Policy",
    "intro": {
      "es": "Última actualización: 30 de noviembre de 2026. Esta política explica las condiciones voluntarias de cancelación y devolución de la primera generación de Kivoplix. No limita derechos irrenunciables que correspondan por ley.",
      "en": "Last updated: November 30, 2026. This policy explains the voluntary cancellation and refund terms for the first Kivoplix cohort. It does not limit non-waivable rights granted by law."
    },
    "sections": [
      {
        "title": {
          "es": "Alcance",
          "en": "Scope"
        },
        "body": {
          "es": [
            "Esta política se aplica a las compras de Kivoplix Essential y Kivoplix Plus de la primera generación. Se interpreta junto con los Términos y condiciones y con las normas de protección al consumidor aplicables. En caso de conflicto, prevalecerá el derecho obligatorio que resulte aplicable."
          ],
          "en": [
            "This policy applies to Kivoplix Essential and Kivoplix Plus purchases for the first cohort. It is read together with the Terms and Conditions and applicable consumer-protection rules. Mandatory applicable law prevails in the event of a conflict."
          ]
        }
      },
      {
        "title": {
          "es": "Plazo voluntario de cancelación",
          "en": "Voluntary cancellation period"
        },
        "body": {
          "es": [
            "Como beneficio comercial voluntario, la persona participante podrá solicitar la cancelación y devolución íntegra dentro de los tres (3) días naturales siguientes a la confirmación del pago, siempre que todavía no se le hayan entregado las guías introductorias o ampliadas promocionales. La solicitud debe enviarse al correo de contacto e incluir el correo de compra y referencia de la operación. Este plazo voluntario no sustituye ni reduce ningún derecho legal de revocación, desistimiento, reembolso o reclamación que sea aplicable."
          ],
          "en": [
            "As a voluntary commercial benefit, a participant may request cancellation and a full refund within three (3) calendar days after payment confirmation, provided the promotional introductory or extended guides have not yet been delivered. The request must be sent to the contact email and include the purchase email and transaction reference. This voluntary period does not replace or reduce any statutory right of revocation, withdrawal, refund or claim that may apply."
          ]
        }
      },
      {
        "title": {
          "es": "Condiciones anteriores a la entrega de materiales",
          "en": "Conditions before materials are delivered"
        },
        "body": {
          "es": [
            "La entrega de guías promocionales se registrará con la fecha y el medio de entrega. Si la persona solicita cancelar dentro del plazo voluntario y antes de recibirlas, se tramitará la devolución conforme a esta política. La mera disponibilidad general de materiales no equivale a entrega individual si la persona aún no recibió acceso o enlace. No se retrasará artificialmente una devolución legalmente exigible."
          ],
          "en": [
            "Delivery of promotional guides will be recorded with its date and delivery method. If a participant requests cancellation within the voluntary period and before receiving them, the refund will be processed under this policy. General availability of materials does not constitute individual delivery if the participant has not yet received access or a link. A legally required refund will not be artificially delayed."
          ]
        }
      },
      {
        "title": {
          "es": "Solicitudes posteriores a la entrega de materiales",
          "en": "Requests after materials have been delivered"
        },
        "body": {
          "es": [
            "Una vez entregados los materiales promocionales, el plazo voluntario descrito en esta política deja de estar disponible, salvo que una norma imperativa o una causa de reembolso prevista en esta política disponga lo contrario. La insatisfacción subjetiva, el cambio de opinión o la inasistencia, por sí solos, no generan un reembolso voluntario después de ese momento. Esta regla no elimina remedios por incumplimiento del proveedor, falta de prestación, defectos relevantes del servicio ni derechos legales de la persona consumidora."
          ],
          "en": [
            "Once promotional materials have been delivered, the voluntary period described in this policy is no longer available, unless mandatory law or another refund ground in this policy provides otherwise. Subjective dissatisfaction, a change of mind or non-attendance alone do not create a voluntary refund after that point. This rule does not remove remedies for provider breach, failure to deliver, material service defects or consumer rights under law."
          ]
        }
      },
      {
        "title": {
          "es": "Falta de acceso a la comunidad",
          "en": "Failure to access the community"
        },
        "body": {
          "es": [
            "Si, después de confirmar el pago, la persona participante no logra incorporarse a la comunidad oficial de WhatsApp por una causa atribuible a Kivoplix y el proveedor no consigue resolverlo dentro de las 72 horas siguientes a la notificación del problema, podrá solicitar la devolución íntegra. La persona deberá proporcionar la referencia de compra y colaborar razonablemente en la verificación. No se considerará incumplimiento del proveedor un problema causado exclusivamente por el dispositivo, conexión, cuenta o bloqueo aplicado por WhatsApp al usuario, pero se procurará ofrecer una alternativa razonable de acceso a las instrucciones esenciales."
          ],
          "en": [
            "If, after payment is confirmed, a participant cannot join the official WhatsApp community for a reason attributable to Kivoplix and the provider cannot resolve the issue within 72 hours after being notified, the participant may request a full refund. The participant must provide the purchase reference and reasonably assist with verification. An issue caused exclusively by the participant’s device, connection, account or a restriction imposed by WhatsApp will not be treated as provider breach, but a reasonable alternative for receiving essential instructions will be sought."
          ]
        }
      },
      {
        "title": {
          "es": "Cancelación o incumplimiento del servicio por Kivoplix",
          "en": "Cancellation or failure to provide the service by Kivoplix"
        },
        "body": {
          "es": [
            "Si Kivoplix cancela una sesión, procurará reprogramarla en una fecha razonable y comunicará la nueva fecha. Si no puede prestar una parte esencial del programa y no ofrece una alternativa razonable, la persona participante podrá solicitar una devolución proporcional o total, según la parte no prestada y los derechos que establezca la ley. Si el programa completo se cancela por decisión del proveedor antes de prestarse, se devolverá el importe correspondiente a la prestación no realizada."
          ],
          "en": [
            "If Kivoplix cancels a session, it will seek to reschedule it within a reasonable period and communicate the new date. If it cannot provide an essential part of the program and does not offer a reasonable alternative, the participant may request a proportional or full refund, depending on the undelivered portion and rights under law. If the entire program is cancelled by the provider before delivery, the amount corresponding to the undelivered service will be refunded."
          ]
        }
      },
      {
        "title": {
          "es": "Inasistencia y recuperación de sesiones",
          "en": "Non-attendance and make-up sessions"
        },
        "body": {
          "es": [
            "Las sesiones no se graban. Cuando una persona no pueda asistir, podrá solicitar una sesión individual o grupal de recuperación, coordinada según disponibilidad. La falta de asistencia por decisión o circunstancias personales de la persona participante no genera por sí sola devolución, sin perjuicio de los derechos legales que puedan aplicar si el servicio no se prestó conforme a lo contratado."
          ],
          "en": [
            "Sessions are not recorded. If a participant cannot attend, they may request an individual or group make-up session, arranged subject to availability. Non-attendance due to the participant’s decision or personal circumstances does not by itself create a refund entitlement, without prejudice to statutory rights where the service was not provided as agreed."
          ]
        }
      },
      {
        "title": {
          "es": "Pagos duplicados",
          "en": "Duplicate payments"
        },
        "body": {
          "es": [
            "Si se confirma que una misma compra fue cobrada dos veces, el proveedor gestionará la devolución del cargo duplicado. La persona deberá enviar los comprobantes o referencias de ambas operaciones para permitir la conciliación. No se considerará duplicado un segundo intento que haya sido rechazado y no haya generado un cargo efectivo."
          ],
          "en": [
            "If the same purchase is confirmed to have been charged twice, the provider will arrange a refund of the duplicate charge. The participant must provide receipts or references for both transactions so they can be reconciled. A second attempt that was declined and did not result in an actual charge is not a duplicate payment."
          ]
        }
      },
      {
        "title": {
          "es": "Errores de pago y cargos no reconocidos",
          "en": "Payment errors and unrecognized charges"
        },
        "body": {
          "es": [
            "Si la pasarela muestra un error pero aparece un cargo en la cuenta, la persona debe contactar al proveedor y a su institución financiera, proporcionando fecha, importe y referencia. Kivoplix verificará el estado con la pasarela y gestionará la corrección que corresponda. No se prometerá una devolución instantánea cuando el cargo esté pendiente, retenido o sujeto a los procedimientos del banco o proveedor de pagos. Los cargos no reconocidos también deben reportarse de inmediato a la institución emisora."
          ],
          "en": [
            "If the payment gateway displays an error but a charge appears in the account, the participant should contact the provider and their financial institution with the date, amount and reference. Kivoplix will verify the status with the gateway and arrange the appropriate correction. An instant refund cannot be promised where a charge is pending, held or subject to the bank’s or payment provider’s procedures. Unrecognized charges should also be reported promptly to the issuing institution."
          ]
        }
      },
      {
        "title": {
          "es": "Procedimiento para solicitar un reembolso",
          "en": "How to request a refund"
        },
        "body": {
          "es": [
            "Envía un correo a erickcruz.05dev@gmail.com con el asunto “Solicitud de cancelación/reembolso – Kivoplix”. Incluye nombre, correo utilizado en la compra, plan, fecha e importe, identificador de transacción y explicación breve del motivo. No envíes números completos de tarjeta, contraseñas ni códigos de seguridad. El proveedor podrá solicitar información adicional razonable para verificar la compra."
          ],
          "en": [
            "Email erickcruz.05dev@gmail.com with the subject “Kivoplix cancellation/refund request”. Include your name, purchase email, plan, date and amount, transaction identifier and a brief explanation. Do not send full card numbers, passwords or security codes. The provider may request additional reasonable information to verify the purchase."
          ]
        }
      },
      {
        "title": {
          "es": "Método y plazo de devolución",
          "en": "Refund method and timing"
        },
        "body": {
          "es": [
            "Cuando proceda, la devolución se solicitará a través del mismo proveedor y, cuando sea posible, al mismo medio de pago utilizado. El tiempo para que el dinero aparezca depende de la pasarela, banco, emisor y país. Kivoplix comunicará cuando haya iniciado la solicitud y compartirá la referencia disponible, pero no controla los plazos de contabilización de terceros."
          ],
          "en": [
            "Where applicable, the refund will be requested through the same payment provider and, where possible, to the original payment method. The time for funds to appear depends on the gateway, bank, issuer and country. Kivoplix will communicate when the request has been initiated and share the available reference, but it does not control third-party posting times."
          ]
        }
      },
      {
        "title": {
          "es": "Derechos legales del consumidor",
          "en": "Consumer statutory rights"
        },
        "body": {
          "es": [
            "La Ley Federal de Protección al Consumidor de México contempla supuestos de revocación para determinadas operaciones celebradas fuera del establecimiento, con reglas específicas para servicios cuya fecha de prestación se encuentre a diez días hábiles o menos de la orden de compra. La aplicación concreta depende de las circunstancias de la contratación. Nada en esta política pretende decidir anticipadamente que ese derecho aplica o no aplica, ni limitar otros derechos de protección al consumidor del país correspondiente. En caso de duda, se atenderá la reclamación conforme a la ley aplicable."
          ],
          "en": [
            "Mexico’s Federal Consumer Protection Law provides withdrawal rights for certain transactions made outside business premises, with specific rules for services scheduled to be provided within ten business days or less from the purchase order. Whether the rule applies depends on the circumstances of the transaction. Nothing in this policy predetermines whether that right applies or does not apply, or limits other consumer-protection rights in the relevant country. Any claim will be handled under applicable law."
          ]
        }
      }
    ]
  },
  "recomendacion": {
    "es": "Condiciones del programa de recomendación",
    "en": "Referral Program Terms",
    "intro": {
      "es": "Última actualización: 30 de noviembre de 2026. Estas condiciones regulan el programa de recomendación asociado a la primera generación de Kivoplix. El programa solo estará operativo cuando exista un mecanismo verificable para registrar compras y recompensas.",
      "en": "Last updated: November 30, 2026. These terms govern the referral program for the first Kivoplix cohort. The program will only operate once a verifiable mechanism for tracking purchases and rewards is available."
    },
    "sections": [
      {
        "title": {
          "es": "Elegibilidad",
          "en": "Eligibility"
        },
        "body": {
          "es": [
            "Podrán participar las personas inscritas en la primera generación de Kivoplix que tengan 18 años cumplidos o más y cuya compra se encuentre confirmada y no reembolsada. La participación está sujeta a estas condiciones y a la disponibilidad del programa. No se requiere ni se permite crear cuentas falsas o realizar compras simuladas para obtener recompensas."
          ],
          "en": [
            "Individuals enrolled in the first Kivoplix cohort who are at least 18 years old and whose purchase is confirmed and not refunded may participate. Participation is subject to these terms and program availability. Creating fake accounts or making sham purchases to obtain rewards is not permitted."
          ]
        }
      },
      {
        "title": {
          "es": "Funcionamiento del programa",
          "en": "How the program works"
        },
        "body": {
          "es": [
            "La persona participante podrá compartir el enlace o código de recomendación individual que Kivoplix le asigne, cuando dicho sistema esté habilitado. La persona invitada deberá utilizar ese enlace o código durante el proceso de compra y completar una compra Plus válida. Una recomendación solo se atribuirá cuando exista evidencia suficiente de la relación entre el código y la operación."
          ],
          "en": [
            "Participants may share the individual referral link or code assigned by Kivoplix once that system is enabled. The invited person must use that link or code during checkout and complete a valid Plus purchase. A referral will be attributed only when there is sufficient evidence linking the code to the transaction."
          ]
        }
      },
      {
        "title": {
          "es": "Recompensa económica",
          "en": "Reward"
        },
        "body": {
          "es": [
            "La recompensa prevista es equivalente al 50% del importe efectivamente pagado por la persona invitada por su inscripción Plus, una vez aplicados los descuentos que correspondan y siempre que el pago quede confirmado y no sea posteriormente reembolsado, cancelado o revertido. La recompensa no se calcula sobre el precio de la inscripción de quien recomienda. Las compras Essential no generan recompensa."
          ],
          "en": [
            "The planned reward is equal to 50% of the amount actually paid by the invited person for their Plus enrollment, after applicable discounts, provided that payment is confirmed and is not later refunded, cancelled or reversed. The reward is not calculated based on the referrer’s own enrollment price. Essential purchases do not generate a reward."
          ]
        }
      },
      {
        "title": {
          "es": "Condiciones de la compra Plus",
          "en": "Requirements for the Plus purchase"
        },
        "body": {
          "es": [
            "La compra invitada debe corresponder al plan Plus de la primera generación, realizarse mediante el proceso oficial de inscripción y quedar confirmada. No generan recompensa las compras Essential, las pruebas internas, los pagos fallidos, los pedidos duplicados, las compras gratuitas ni las operaciones canceladas, reembolsadas o sujetas a contracargo."
          ],
          "en": [
            "The referred purchase must be for the first-cohort Plus plan, made through the official enrollment process and confirmed. Essential purchases, internal tests, failed payments, duplicate orders, free enrollments and transactions that are cancelled, refunded or charged back do not generate a reward."
          ]
        }
      },
      {
        "title": {
          "es": "Validación de pagos",
          "en": "Payment verification"
        },
        "body": {
          "es": [
            "Kivoplix verificará el estado de la transacción con los registros de pago disponibles. La recompensa no se considera devengada mientras el pago esté pendiente, bajo revisión, disputado o sujeto a posible reversión. Si la compra se reembolsa o revierte después de haberse calculado una recompensa, esta podrá cancelarse o ajustarse; si ya fue pagada, las partes deberán acordar una corrección razonable y lícita."
          ],
          "en": [
            "Kivoplix will verify the transaction status against available payment records. A reward is not earned while payment is pending, under review, disputed or subject to possible reversal. If the purchase is refunded or reversed after a reward has been calculated, the reward may be cancelled or adjusted; if it has already been paid, the parties will agree on a reasonable and lawful correction."
          ]
        }
      },
      {
        "title": {
          "es": "Identificación de recomendaciones",
          "en": "Referral attribution"
        },
        "body": {
          "es": [
            "La recomendación debe quedar identificada mediante el código o enlace válido antes o durante la compra, según el flujo que Kivoplix habilite. Las solicitudes de atribución posteriores requerirán evidencia verificable y podrán rechazarse si existe conflicto, falta de datos o indicios de manipulación. No se garantiza atribución cuando la persona invitada compra sin usar el mecanismo indicado."
          ],
          "en": [
            "The referral must be identified through a valid code or link before or during checkout, depending on the flow enabled by Kivoplix. Later attribution requests require verifiable evidence and may be rejected where there is a conflict, missing information or signs of manipulation. Attribution is not guaranteed if the invited person purchases without using the designated mechanism."
          ]
        }
      },
      {
        "title": {
          "es": "Límites y exclusiones",
          "en": "Limits and exclusions"
        },
        "body": {
          "es": [
            "Cada participante podrá recibir como máximo una recompensa durante la primera generación. No se permiten autorreferencias, referir compras propias mediante otra identidad, colusión, uso de datos ajenos sin autorización, automatización abusiva, spam, publicidad engañosa ni cualquier conducta destinada a manipular el programa. Kivoplix podrá solicitar información razonable para revisar una operación y suspender temporalmente una recompensa mientras investiga una anomalía."
          ],
          "en": [
            "Each participant may receive no more than one reward during the first cohort. Self-referrals, referring one’s own purchase under another identity, collusion, unauthorized use of another person’s data, abusive automation, spam, misleading advertising and any conduct intended to manipulate the program are prohibited. Kivoplix may request reasonable information to review a transaction and temporarily hold a reward while investigating an irregularity."
          ]
        }
      },
      {
        "title": {
          "es": "Pago de la recompensa",
          "en": "Reward payment"
        },
        "body": {
          "es": [
            "La recompensa se pagará únicamente después de validar la compra Plus y comprobar que no se ha cancelado ni reembolsado. El medio, los datos necesarios y la fecha estimada de pago se comunicarán a la persona elegible antes de efectuarlo. Kivoplix no solicitará contraseñas, códigos de seguridad ni datos completos de tarjetas. La persona participante será responsable de proporcionar datos correctos para recibir el pago y de cumplir las obligaciones fiscales que le correspondan."
          ],
          "en": [
            "The reward will be paid only after the Plus purchase has been verified and confirmed not to have been cancelled or refunded. The payment method, required details and estimated payment date will be communicated to the eligible participant before payment. Kivoplix will not request passwords, security codes or full card details. The participant is responsible for providing accurate payout details and complying with applicable tax obligations."
          ]
        }
      },
      {
        "title": {
          "es": "Cancelaciones y reembolsos relacionados",
          "en": "Related cancellations and refunds"
        },
        "body": {
          "es": [
            "Si la compra de la persona invitada se cancela, reembolsa, desconoce o revierte, no se generará recompensa. Si ya se hubiera reservado una recompensa, se anulará. La persona que recomienda no adquiere derechos sobre pagos pendientes ni sobre compras que no cumplan las condiciones."
          ],
          "en": [
            "If the invited person’s purchase is cancelled, refunded, disputed or reversed, no reward will be generated. Any reward previously reserved will be voided. The referrer acquires no rights over pending payments or purchases that do not meet these requirements."
          ]
        }
      },
      {
        "title": {
          "es": "Modificaciones o finalización del programa",
          "en": "Changes or termination of the program"
        },
        "body": {
          "es": [
            "Kivoplix podrá modificar o finalizar el programa para futuras recomendaciones por razones operativas, fraude, cambios legales o conclusión de la primera generación. Los cambios no eliminarán recompensas ya devengadas y verificadas, salvo que se descubra fraude o error material. Las condiciones vigentes al momento de la recomendación confirmada serán la referencia para evaluarla."
          ],
          "en": [
            "Kivoplix may change or end the program for future referrals due to operational reasons, fraud, legal changes or the end of the first cohort. Changes will not remove rewards already earned and verified, except where fraud or a material error is discovered. The terms in effect when the confirmed referral was made will be used to assess it."
          ]
        }
      },
      {
        "title": {
          "es": "Contacto",
          "en": "Contact"
        },
        "body": {
          "es": [
            "Para consultas o aclaraciones sobre recomendaciones: erickcruz.05dev@gmail.com; teléfono 8331478718. Incluye el código o referencia de recomendación y los datos de la compra, sin compartir datos financieros confidenciales."
          ],
          "en": [
            "For referral questions or disputes: erickcruz.05dev@gmail.com; telephone 8331478718. Include the referral code or reference and purchase details, without sharing confidential financial information."
          ]
        }
      }
    ]
  },
  "materiales": {
    "es": "Política de uso de materiales educativos",
    "en": "Educational Materials Usage Policy",
    "intro": {
      "es": "Última actualización: 30 de noviembre de 2026. Esta política regula el acceso y uso de materiales educativos entregados como parte de la primera generación de Kivoplix.",
      "en": "Last updated: November 30, 2026. This policy governs access to and use of educational materials provided as part of the first Kivoplix cohort."
    },
    "sections": [
      {
        "title": {
          "es": "Titularidad de los materiales",
          "en": "Ownership of materials"
        },
        "body": {
          "es": [
            "Los materiales originales pueden incluir textos, guías, presentaciones, diagramas, ilustraciones, ejercicios, glosarios, diseños y recursos audiovisuales. Los derechos corresponden a sus respectivos autores o titulares. Erick Cruz es el autor de los materiales originales que haya creado personalmente, salvo indicación distinta. Los materiales de terceros conservan sus licencias y titulares respectivos. La marca Kivoplix o Kexory no adquiere automáticamente derechos de autor por aparecer en un material."
          ],
          "en": [
            "Original materials may include texts, guides, presentations, diagrams, illustrations, exercises, glossaries, designs and audiovisual resources. Rights belong to their respective authors or rights holders. Erick Cruz is the author of original materials he personally created, unless otherwise indicated. Third-party materials remain subject to their respective licences and rights holders. The Kivoplix or Kexory brand does not automatically acquire copyright by appearing on a material."
          ]
        }
      },
      {
        "title": {
          "es": "Licencia de uso personal y educativo",
          "en": "Personal educational licence"
        },
        "body": {
          "es": [
            "Una vez confirmado el pago y entregado el material correspondiente, se concede a la persona participante una licencia limitada, personal, no exclusiva, no transferible y revocable en caso de incumplimiento, para consultar y utilizar los materiales con fines de aprendizaje personal. La licencia no transfiere la propiedad de la obra ni concede derechos de explotación comercial. Se limita a los materiales incluidos en el plan y beneficios que efectivamente correspondan."
          ],
          "en": [
            "Once payment is confirmed and the applicable material is delivered, the participant receives a limited, personal, non-exclusive, non-transferable licence, revocable in the event of breach, to access and use the materials for personal learning. The licence does not transfer ownership of the work or grant commercial exploitation rights. It is limited to the materials actually included in the purchased plan and benefits."
          ]
        }
      },
      {
        "title": {
          "es": "Acceso a materiales según el plan adquirido",
          "en": "Access based on the purchased plan"
        },
        "body": {
          "es": [
            "Todos los participantes reciben los materiales generales de repaso, actividades, ejercicios y recursos que se indiquen para su plan. Essential no incluye automáticamente las guías educativas ampliadas Plus. Plus incluye tres guías ampliadas elegidas por la persona participante de un catálogo de ocho, además del cuaderno ampliado y ejercicios adicionales. Los materiales se entregarán mediante el canal digital que Kivoplix comunique; no se promete una biblioteca sin conexión ni una plataforma de acceso permanente si no se anuncia expresamente."
          ],
          "en": [
            "All participants receive the general review materials, activities, exercises and resources stated for their plan. Essential does not automatically include the Plus extended educational guides. Plus includes three extended guides selected by the participant from a catalogue of eight, in addition to the extended workbook and additional exercises. Materials will be delivered through the digital channel communicated by Kivoplix; an offline library or permanent-access platform is not promised unless expressly announced."
          ]
        }
      },
      {
        "title": {
          "es": "Guías introductorias promocionales",
          "en": "Promotional introductory guides"
        },
        "body": {
          "es": [
            "Los primeros 40 compradores totales de la primera generación, sumando Essential y Plus, reciben seis guías introductorias, una por cada pilar. El límite se determina por orden de compras confirmadas. Una persona inscrita después de agotarse los primeros 40 lugares no adquiere este beneficio por comprar Plus. Kivoplix podrá solicitar el identificador de pedido para comprobar la elegibilidad."
          ],
          "en": [
            "The first 40 purchasers overall in the first cohort, combining Essential and Plus, receive six introductory guides, one for each pillar. Eligibility is determined by the order of confirmed purchases. A participant enrolling after the first 40 places have been filled does not receive this benefit merely by purchasing Plus. Kivoplix may request the order reference to verify eligibility."
          ]
        }
      },
      {
        "title": {
          "es": "Selección de guías ampliadas Plus",
          "en": "Selection of Plus extended guides"
        },
        "body": {
          "es": [
            "Los primeros 50 compradores Plus podrán seleccionar tres guías ampliadas de un catálogo de ocho. La selección estará sujeta a disponibilidad del catálogo y al mecanismo de elección que Kivoplix comunique. Una vez confirmadas las tres selecciones, no podrán modificarse salvo error atribuible a Kivoplix o falta de disponibilidad de una guía elegida. El cupo de 50 se determina por orden de compras Plus confirmadas."
          ],
          "en": [
            "The first 50 Plus purchasers may select three extended guides from a catalogue of eight. Selection is subject to catalogue availability and the selection process communicated by Kivoplix. Once the three selections are confirmed, they cannot be changed except where an error is attributable to Kivoplix or a selected guide is unavailable. The 50-person quota is determined by the order of confirmed Plus purchases."
          ]
        }
      },
      {
        "title": {
          "es": "Entrega y disponibilidad de los materiales",
          "en": "Delivery and availability of materials"
        },
        "body": {
          "es": [
            "Los materiales podrán entregarse por correo electrónico, enlace de descarga, espacio digital o canal privado que Kivoplix indique. La persona participante debe conservar los enlaces y credenciales y no compartirlos. Si un enlace deja de funcionar, deberá reportarlo para que se proporcione una alternativa razonable. Los periodos de acceso serán los que se indiquen al entregar cada material; si no se especifica un periodo, el acceso se mantendrá durante un tiempo razonable para descargar o consultar el recurso, sujeto a disponibilidad técnica y derechos de terceros."
          ],
          "en": [
            "Materials may be delivered by email, download link, digital space or private channel identified by Kivoplix. Participants must keep links and credentials secure and must not share them. If a link stops working, report it so a reasonable alternative can be provided. Access periods will be those stated when each material is delivered; if no period is specified, access will remain available for a reasonable time to download or consult the resource, subject to technical availability and third-party rights."
          ]
        }
      },
      {
        "title": {
          "es": "Restricciones de reproducción y distribución",
          "en": "Restrictions on reproduction and distribution"
        },
        "body": {
          "es": [
            "Salvo autorización escrita del titular o una excepción legal aplicable, no está permitido copiar, reproducir, adaptar, traducir, modificar, publicar, transmitir, vender, sublicenciar, distribuir, compartir en grupos, subir a repositorios públicos, retirar avisos de autoría ni utilizar los materiales para impartir cursos comerciales. Tampoco está permitido compartir el acceso personal, credenciales, enlaces privados o materiales con personas no inscritas."
          ],
          "en": [
            "Unless authorized in writing by the rights holder or permitted by an applicable legal exception, participants may not copy, reproduce, adapt, translate, modify, publish, transmit, sell, sublicense, distribute, share in groups, upload to public repositories, remove authorship notices or use the materials to deliver commercial courses. Sharing personal access, credentials, private links or materials with non-enrolled individuals is also prohibited."
          ]
        }
      },
      {
        "title": {
          "es": "Usos permitidos por la ley",
          "en": "Uses permitted by law"
        },
        "body": {
          "es": [
            "Las restricciones anteriores no pretenden impedir citas, usos educativos, accesos, copias u otras limitaciones y excepciones que la legislación aplicable permita. Cuando una persona considere que un uso está amparado por una excepción legal, deberá respetar sus requisitos y alcance. Esta política no sustituye la ley ni amplía derechos exclusivos más allá de lo permitido."
          ],
          "en": [
            "The restrictions above are not intended to prevent quotations, educational uses, access, copies or other limitations and exceptions permitted by applicable law. Anyone relying on a statutory exception must comply with its requirements and scope. This policy does not replace the law or expand exclusive rights beyond what the law permits."
          ]
        }
      },
      {
        "title": {
          "es": "Protección de los materiales y límites técnicos",
          "en": "Protection of materials and technical limitations"
        },
        "body": {
          "es": [
            "Kivoplix podrá utilizar controles razonables, como enlaces privados, permisos de acceso, marcas de identificación o límites de descarga cuando estén disponibles. Ninguna medida digital puede impedir por completo capturas de pantalla, fotografías, copias o redistribución. La persona participante acepta respetar la licencia y reportar accesos no autorizados, sin que ello implique una garantía de protección absoluta."
          ],
          "en": [
            "Kivoplix may use reasonable controls such as private links, access permissions, identifying watermarks or download limits where available. No digital measure can completely prevent screenshots, photographs, copying or redistribution. Participants agree to respect the licence and report unauthorized access, without this constituting a guarantee of absolute protection."
          ]
        }
      },
      {
        "title": {
          "es": "Incumplimientos y medidas aplicables",
          "en": "Breaches and applicable measures"
        },
        "body": {
          "es": [
            "Ante indicios razonables de distribución no autorizada, uso comercial o intercambio de credenciales, Kivoplix podrá investigar, solicitar que cese la conducta, revocar enlaces comprometidos y suspender el acceso afectado de forma proporcional. Cuando sea posible, comunicará el motivo y permitirá aclaraciones. Estas medidas no excluyen las acciones legales que correspondan ni eliminan derechos irrenunciables del consumidor."
          ],
          "en": [
            "Where there are reasonable indications of unauthorized distribution, commercial use or credential sharing, Kivoplix may investigate, request that the conduct stop, revoke compromised links and proportionately suspend affected access. Where possible, it will communicate the reason and allow the participant to respond. These measures do not exclude applicable legal remedies or remove non-waivable consumer rights."
          ]
        }
      },
      {
        "title": {
          "es": "Contacto",
          "en": "Contact"
        },
        "body": {
          "es": [
            "Para consultas sobre materiales, licencias o accesos: erickcruz.05dev@gmail.com; teléfono 8331478718."
          ],
          "en": [
            "For questions about materials, licences or access: erickcruz.05dev@gmail.com; telephone 8331478718."
          ]
        }
      }
    ]
  }
},
  ui: {
    es: { nav: ['Academia','Pilares','Programa','Precios','FAQ'], enroll: 'Inscribirme', program: 'Ver programa', settings: 'Ajustes', lang: 'Idioma', motion: 'Reducir animaciones', cursor: 'Cursor personalizado', close: 'Cerrar',
      heroKicker: 'Academia digital de tecnología · Generación 01', heroTitle: ['Entiende la tecnología','desde adentro.'], heroText: 'Tres semanas. Seis sesiones en directo. Seis pilares que conectan hardware, software, internet, IA, ciberseguridad e innovación en una sola ruta.',
      cd: ['días','horas','min','seg'], cdLabel: 'Primera sesión · 5 dic 2026 · 11:00 Tampico', cdLive: 'La primera generación ya comenzó',
      aboutT: 'Una academia, siete formas de aprender.', aboutP: 'Kivoplix conecta disciplinas tecnológicas mediante rutas organizadas, para que cualquier persona interesada construya conocimiento desde los fundamentos.',
      about: ['Aprendizaje en directo','Conexión entre disciplinas tecnológicas','Explicaciones visuales y materiales didácticos','Participación, preguntas y debates','Comunidad educativa','Material de apoyo','Rutas de aprendizaje organizadas'],
      pillarsT: 'Seis pilares. Una visión completa.', topics: 'Temas', progT: 'La primera generación.', progP: '3 semanas · 6 sesiones · Sábados y Domingos · 90 min · en directo', week: 'Semana', obj: 'Objetivo', syl: 'Temario', dur: 'Duración', platform: 'Plataforma', min: 'min',
      priceT: 'Elige tu modalidad.', launch: 'Precio de lanzamiento', first: 'primeros', then: 'Después', buy: 'Comprar', popular: 'Recomendada', promoT: 'Promociones de lanzamiento', promoLink: 'Condiciones completas',
      faqT: 'Preguntas frecuentes', ctaT: 'La primera generación empieza pronto.', ctaP: 'Los precios de lanzamiento no son permanentes. Primera sesión: sábado 5 de diciembre, 11:00 (Tampico).', contact: 'Contacto',
      name: 'Nombre completo', email: 'Correo electrónico', phone: 'Número de teléfono', continuePay: 'Continuar con el pago', phoneNote: 'Se utilizará para verificar tu inscripción y solicitud de acceso a la comunidad. No se usará para publicidad no relacionada.', plan: 'Modalidad', ageAccept: 'Confirmo que tengo 18 años cumplidos o más y que mis datos son verdaderos.', legalAccept: 'He leído y acepto los <a href="pages/terminos.html" target="_blank" rel="noopener">Términos y condiciones</a> y el <a href="pages/privacidad.html" target="_blank" rel="noopener">Aviso de privacidad</a>.', errName: 'Escribe tu nombre completo.', errEmail: 'Correo no válido.', errPhone: 'Introduce un teléfono válido con código de país.', errAge: 'Debes confirmar que tienes al menos 18 años.', errAccept: 'Debes aceptar los términos y el aviso de privacidad para continuar.',
      noPay: 'Los pagos aún no están configurados: falta el backend y la pasarela (ver docs/PAYMENT_SETUP.md). No se ha realizado ningún cobro.', payErr: 'No se pudo iniciar el pago. Inténtalo de nuevo.', legalDraft: 'Borrador estructural · pendiente de revisión legal', pendingField: '[Pendiente de completar]', back: 'Volver a Kivoplix', rights: 'Todos los derechos reservados.', by: 'Un producto de', skip: 'Saltar al contenido', menu: 'Menú', legalT: 'Legal',
      okT: 'Gracias.', okP: 'Estamos verificando tu pago con el proveedor. Recibirás la confirmación por correo cuando se valide.', failT: 'Pago no completado.', failP: 'No se realizó ningún cobro o el pago fue cancelado. Puedes intentarlo de nuevo.' },
    en: { nav: ['Academy','Pillars','Program','Pricing','FAQ'], enroll: 'Enroll', program: 'See program', settings: 'Settings', lang: 'Language', motion: 'Reduce motion', cursor: 'Custom cursor', close: 'Close',
      heroKicker: 'Digital technology academy · Cohort 01', heroTitle: ['Understand technology','from the inside.'], heroText: 'Three weeks. Six live sessions. Six pillars connecting hardware, software, internet, AI, cybersecurity and innovation into one path.',
      cd: ['days','hours','min','sec'], cdLabel: 'First session · Dec 5, 2026 · 11:00 Tampico', cdLive: 'The first cohort has started',
      aboutT: 'One academy, seven ways to learn.', aboutP: 'Kivoplix connects technology disciplines through organized paths so anyone can build knowledge from the fundamentals.',
      about: ['Live learning','Connection between tech disciplines','Visual explanations and teaching materials','Participation, questions and debates','Learning community','Support material','Organized learning paths'],
      pillarsT: 'Six pillars. One complete view.', topics: 'Topics', progT: 'The first cohort.', progP: '3 weeks · 6 sessions · Saturdays & Sundays · 90 min · live', week: 'Week', obj: 'Goal', syl: 'Syllabus', dur: 'Duration', platform: 'Platform', min: 'min',
      priceT: 'Choose your plan.', launch: 'Launch price', first: 'first', then: 'Later', buy: 'Buy', popular: 'Recommended', promoT: 'Launch promotions', promoLink: 'Full terms',
      faqT: 'Frequently asked questions', ctaT: 'The first cohort starts soon.', ctaP: 'Launch prices are not permanent. First session: Saturday, December 5, 11:00 (Tampico).', contact: 'Contact',
      name: 'Full name', email: 'Email address', phone: 'Phone number', continuePay: 'Continue to payment', phoneNote: 'Used to verify your enrollment and community access request. It will not be used for unrelated advertising.', plan: 'Plan', ageAccept: 'I confirm that I am at least 18 years old and that my information is accurate.', legalAccept: 'I have read and agree to the <a href="pages/terminos.html" target="_blank" rel="noopener">Terms and Conditions</a> and <a href="pages/privacidad.html" target="_blank" rel="noopener">Privacy Notice</a>.', errName: 'Enter your full name.', errEmail: 'Invalid email.', errPhone: 'Enter a valid phone number including country code.', errAge: 'You must confirm that you are at least 18.', errAccept: 'You must accept the terms and privacy notice to continue.',
      noPay: 'Payments are not configured yet: the backend and gateway are missing (see docs/PAYMENT_SETUP.md). No charge was made.', payErr: 'Could not start payment. Please try again.', legalDraft: 'Structural draft · pending legal review', pendingField: '[Pending]', back: 'Back to Kivoplix', rights: 'All rights reserved.', by: 'A product of', skip: 'Skip to content', menu: 'Menu', legalT: 'Legal',
      okT: 'Thank you.', okP: 'We are verifying your payment with the provider. You will get an email once it is validated.', failT: 'Payment not completed.', failP: 'No charge was made or the payment was cancelled. You can try again.' }
  },
  confirmation: { statuses: ['pending','paid','failed','cancelled','refunded'], emailTemplates: '[REEMPLAZAR: PLANTILLAS DE CORREO]' }
};
KX.isPending = v => typeof v === 'string' && /^\[(REEMPLAZAR|REPLACE)/.test(v);
