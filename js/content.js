/* =====================================================================
   CONTEÚDO DO SITE — edite só este arquivo para atualizar o portfólio.
   Cada texto tem versão { en: "...", pt: "..." }. Imagens ficam em
   assets/img/. O currículo PDF é gerado a partir destes mesmos dados.
   ===================================================================== */
window.CONTENT = {
  profile: {
    name: "Mateus Oliveira Monteiro",
    shortName: "Mateus Monteiro",
    birthDate: "2004-09-21", // usado no contador automático de idade
    roles: {
      en: ["Full-Stack Developer", "DevOps / SRE", "AI & Data enthusiast"],
      pt: ["Desenvolvedor Full-Stack", "DevOps / SRE", "Entusiasta de IA e Dados"]
    },
    location: { en: "Brazil → Canada", pt: "Brasil → Canadá" },
    headline: {
      en: "I turn manual processes into software people actually use — from weather intelligence for thousands of coffee growers to an AI expense flow that cut 95% of the work.",
      pt: "Transformo processos manuais em software que as pessoas usam de verdade: de inteligência climática para milhares de cafeicultores a um fluxo de despesas com IA que eliminou 95% do trabalho."
    },
    email: "mateusomont@gmail.com",
    phone: "+55 (19) 98460-5656",
    phoneNote: { en: "Brazilian number — email is the best way to reach me", pt: "Número do Brasil. O melhor contato é por e-mail" },
    links: {
      github: "https://github.com/Mateus-Oliveira-Monteiro",
      linkedin: "https://www.linkedin.com/in/mateus-oliveira-monteiro-2144b923b/",
      credly: "https://www.credly.com/users/mateus-monteiro.3491e1d8",
      instagram: "https://www.instagram.com/mateusomont/",
      site: "https://mateusmonteiro.com" // endereço oficial do site (usado no PDF)
    },
    photoNow: "assets/img/perfil-frente-recorte.webp",
    photoThen: "assets/img/hero-robo-recorte.webp",
    photoAbout: "assets/img/perfil-lateral.webp"
  },

  stats: [
    { value: "95%", label: { en: "less time & cost in the expense-reimbursement flow I built (HVAR)", pt: "menos tempo e custo no fluxo de reembolso que construí (HVAR)" } },
    { value: { en: "1,118", pt: "1.118" }, label: { en: "blood bags collected in campaigns run on a system I built at 17", pt: "bolsas de sangue coletadas em campanhas com um sistema que fiz aos 17" } },
    { value: "500+", label: { en: "students at the tech conference I hosted and organized", pt: "alunos na jornada de tecnologia que apresentei e organizei" } },
    { value: "1/10", label: { en: "the only scholarship to Canada among 10 institutions", pt: "a única bolsa para o Canadá entre 10 instituições" } }
  ],

  about: {
    title: { en: "The story so far", pt: "A história até aqui" },
    paragraphs: {
      en: [
        "It started in 2018 with a LEGO robot. I led my school's robotics team at Colégio Meta — programming, building, everything — and we became champions of the TPR (São Paulo Robotics Tournament), qualified for the national stage of the OBR (Brazilian Robotics Olympiad) in João Pessoa and won the Innovative Project award at the FLL (FIRST LEGO League). That's when I knew what I wanted to do.",
        "I took the IT technical course at FIEC (2021–2022), where my first real project went live: the registration system for Indaiatuba's blood donation campaigns. I was already working full time, so I chose IF Sul de Minas in Machado — one of the few top public universities that accepted my ENEM score and offered Information Systems at night — and moved across states for it.",
        "Since then I've worked in reliability engineering for Brazil's largest banks, mobile, front end for agribusiness and full-stack with AI. Along the way I came back to robotics as a coach: the team I trained took 2nd place in a regional OBR stage and reached the state finals — the same competition that started it all for me ten years earlier.",
        "Next chapter: in January 2027 I'm going to Canada on the ELAP scholarship (Sault College), and in September 2027 to Portugal for a double degree with a master's at UPB."
      ],
      pt: [
        "Tudo começou em 2018 com um robô de LEGO. Eu liderava o time de robótica do Colégio Meta e fazia de tudo, da programação à montagem. Fomos campeões do TPR (Torneio Paulista de Robótica), nos classificamos para a etapa nacional da OBR (Olimpíada Brasileira de Robótica) em João Pessoa e ganhamos o prêmio de Projeto Inovador na FLL (FIRST LEGO League). Foi ali que eu soube o que queria fazer.",
        "Fiz o técnico em T.I. na FIEC (2021–2022), onde meu primeiro projeto de verdade foi para o ar: o sistema de cadastro das campanhas de doação de sangue de Indaiatuba. Como eu já trabalhava em tempo integral, escolhi o IF Sul de Minas, em Machado. Era uma das poucas universidades públicas de qualidade que aceitavam minha nota do ENEM e tinham Sistemas de Informação à noite. Mudei de estado por isso.",
        "Desde então trabalhei com engenharia de confiabilidade para os maiores bancos do Brasil, mobile, front-end para o agronegócio e full-stack com IA. No caminho voltei à robótica como treinador: o time que preparei ficou em 2º lugar numa etapa regional da OBR e chegou à estadual, a mesma competição que começou tudo para mim dez anos antes.",
        "Próximo capítulo: em janeiro de 2027 vou para o Canadá com a bolsa ELAP (Sault College) e, em setembro de 2027, para Portugal, numa dupla diplomação com mestrado na UPB."
      ]
    }
  },

  timeline: [
    { year: "2018", text: { en: "Robotics team leader · OBR (Brazilian Robotics Olympiad) national stage · FLL (FIRST LEGO League) Innovative Project award", pt: "Líder do time de robótica · etapa nacional da OBR (Olimpíada Brasileira de Robótica) · prêmio Projeto Inovador na FLL (FIRST LEGO League)" } },
    { year: "2021", text: { en: "IT technical course at FIEC", pt: "Técnico em T.I. na FIEC" } },
    { year: "2022", text: { en: "First internships · blood donation system goes live", pt: "Primeiros estágios · sistema de doação de sangue vai ao ar" } },
    { year: "2023", text: { en: "SRE at NTT DATA · starts Information Systems at IF Sul de Minas", pt: "SRE na NTT DATA · início de Sistemas de Informação no IF Sul de Minas" } },
    { year: "2025", text: { en: "EMBRAPII (Novo SISMET) · Gass Company · hosts Jornada da Computação X", pt: "EMBRAPII (Novo SISMET) · Gass Company · apresenta a X Jornada da Computação" } },
    { year: "2026", text: { en: "HVAR · thesis CellScan approved · robotics coach · speaker at Jornada XI", pt: "HVAR · TCC CellScan aprovado · treinador de robótica · palestrante na XI Jornada" } },
    { year: "2027", text: { en: "Canada (ELAP, Sault College) → Portugal (master's, UPB)", pt: "Canadá (ELAP, Sault College) → Portugal (mestrado, UPB)" }, future: true }
  ],

  experience: [
    {
      company: "HVAR",
      logo: "assets/logos/hvar.webp",
      role: { en: "Full-Stack Developer Intern", pt: "Estagiário Full-Stack" },
      period: { en: "Mar 2026 – Present", pt: "mar 2026 – atual" },
      place: { en: "São Paulo · Remote", pt: "São Paulo · Remoto" },
      about: { en: "Data & AI-driven IT consulting company, maker of the HVOICE speech-to-text product.", pt: "Consultoria de T.I. orientada a dados e IA, criadora do produto de speech-to-text HVOICE." },
      highlights: {
        en: [
          "Cut time and cost of the travel-expense reimbursement (RDV) flow by 95% by building it end to end in React + TypeScript on GCP, with Gemini (Vertex AI) reading receipts and auto-filling every field and a 3-step approval (manager → admin → finance) with email notifications.",
          "Delivered an estimated 78% time/cost gain across other internal flows — certifications management (lookup, reimbursement and bonuses), referral bonus rules and travel requests — on HVAR Connect, the internal platform used company-wide (10+ areas, ~200 people).",
          "Built the Ideas feature so employees can propose improvements to the company; launch planned for January 2027.",
          "Invited by my direct manager to co-present our process-mapping + AI development work at the XI Jornada da Computação (~100 viewers)."
        ],
        pt: [
          "Reduzi em 95% o tempo e o custo do fluxo de reembolso de despesas de viagem (RDV) construindo-o de ponta a ponta em React + TypeScript no GCP, com o Gemini (Vertex AI) lendo as notas fiscais e preenchendo todos os campos e uma aprovação em 3 etapas (gestor → administrador → financeiro) com disparo de e-mails.",
          "Entreguei um ganho estimado de 78% em tempo e custo nos demais fluxos internos (gestão de certificações com consulta, reembolso e bônus, regras de bônus por indicação e pedidos de viagem) no HVAR Connect, a plataforma interna usada pela empresa inteira (mais de 10 áreas, cerca de 200 pessoas).",
          "Criei a funcionalidade de Lançamento de Ideias para os colaboradores sugerirem melhorias na empresa; o lançamento está previsto para janeiro de 2027.",
          "Fui convidado pelo meu gestor direto para palestrar com ele sobre nosso trabalho de mapeamento de processos e desenvolvimento com IA na XI Jornada da Computação (cerca de 100 espectadores)."
        ]
      },
      stack: ["React", "TypeScript", "Vertex AI (Gemini)", "Cloud Run", "Cloud Functions", "Firestore", "Cloud Storage", "BigQuery", "Terraform"]
    },
    {
      company: "EMBRAPII · IFSULDEMINAS",
      logo: "assets/logos/cooxupe.webp", logoSquare: true,
      logoLabel: { en: "Partner: Cooxupé", pt: "Parceira: Cooxupé" },
      role: { en: "Front-End Developer (research scholarship)", pt: "Desenvolvedor Front-End (bolsista)" },
      period: { en: "Jun 2025 – Present", pt: "jun 2025 – atual" },
      place: { en: "Machado, MG · Remote", pt: "Machado, MG · Remoto" },
      about: { en: "EMBRAPII Coffee Agroindustry hub at IF Sul de Minas, building Novo SISMET with Cooxupé — a weather-intelligence platform for coffee growing.", pt: "Polo EMBRAPII de Agroindústria do Café do IF Sul de Minas, que desenvolve com a Cooxupé o Novo SISMET, uma plataforma de inteligência climática para a cafeicultura." },
      highlights: {
        en: [
          "Develop the front end of Novo SISMET, a weather-intelligence web platform used by thousands of coffee growers across southern Minas Gerais, built in partnership with Cooxupé.",
          "Worked on nearly every module: climate dashboards, interactive station maps (Leaflet + clustering), ECharts graphs, alerts, station management and PDF/Excel report exports — fed daily by Davis stations and Cooxupé's own weather stations.",
          "Integrate Spring Boot APIs, real-time updates over WebSocket (STOMP/SockJS) and Azure AD sign-in (MSAL), in a 12-developer Scrum team (dailies, plannings, retros) coordinated by professors."
        ],
        pt: [
          "Desenvolvo o front-end do Novo SISMET, uma plataforma web de inteligência climática usada por milhares de cafeicultores do Sul de Minas, construída em parceria com a Cooxupé.",
          "Atuei em quase todos os módulos: dashboards climáticos, mapas interativos de estações (Leaflet + clusterização), gráficos em ECharts, alertas, gestão de estações e exportação de relatórios em PDF/Excel, alimentados diariamente por estações Davis e estações próprias da Cooxupé.",
          "Integro APIs Spring Boot, atualizações em tempo real via WebSocket (STOMP/SockJS) e login com Azure AD (MSAL), numa equipe Scrum de 12 desenvolvedores (dailies, plannings e retros) coordenada por professores."
        ]
      },
      stack: ["Angular 20", "TypeScript", "RxJS", "ECharts", "Leaflet", "Bootstrap", "MSAL", "WebSocket", "Spring Boot", "Oracle", "Docker"]
    },
    {
      company: "Gass Company",
      logo: "assets/logos/gass.webp", logoSquare: true,
      role: { en: "Mobile Developer Intern", pt: "Estagiário Dev Mobile" },
      period: { en: "May 2025 – Jul 2025", pt: "mai 2025 – jul 2025" },
      place: { en: "São Paulo · Remote", pt: "São Paulo · Remoto" },
      about: { en: "Company whose main product is a Flutter app used inside client restaurants.", pt: "Empresa cujo produto principal é um app em Flutter usado dentro dos restaurantes clientes." },
      highlights: {
        en: [
          "Opened a new revenue stream for the company by building per-client color theming (white-label) into its main Flutter app, sold as an add-on to restaurants.",
          "Built the login page and API integrations of the app in Flutter/Dart."
        ],
        pt: [
          "Abri uma nova fonte de receita para a empresa ao implementar a personalização de cores por cliente (white-label) no aplicativo principal em Flutter, vendida como adicional aos restaurantes.",
          "Construí a página de login e as integrações com APIs do app em Flutter/Dart."
        ]
      },
      stack: ["Flutter", "Dart", "REST APIs"]
    },
    {
      company: "NTT DATA",
      logo: "assets/logos/ntt-data.webp",
      role: { en: "Site Reliability Engineer", pt: "Engenheiro de Confiabilidade (SRE)" },
      period: { en: "Jan 2023 – Apr 2024", pt: "jan 2023 – abr 2024" },
      place: { en: "Indaiatuba, SP · Full time", pt: "Indaiatuba, SP · Tempo integral" },
      about: { en: "Observability consulting for Itaú and Bradesco, two of Brazil's largest banks.", pt: "Consultoria de observabilidade para Itaú e Bradesco, dois dos maiores bancos do Brasil." },
      highlights: {
        en: [
          "Built ~40 Grafana observability dashboards for banking applications of Itaú and Bradesco, using Prometheus, OpenTelemetry, AppDynamics, Dynatrace and AWS.",
          "Documented ~50 projects end to end, standardizing knowledge for the consulting team.",
          "Contributed to a Python AI solution that forecasts the error-budget exhaustion date against each project's SLAs, bringing predictability to reliability decisions."
        ],
        pt: [
          "Construí cerca de 40 dashboards de observabilidade no Grafana para aplicações bancárias do Itaú e do Bradesco, com Prometheus, OpenTelemetry, AppDynamics, Dynatrace e AWS.",
          "Documentei cerca de 50 projetos de ponta a ponta, padronizando o conhecimento da equipe de consultoria.",
          "Contribuí com uma solução de IA em Python que prevê a data de estouro do Error Budget conforme os SLAs de cada projeto, trazendo previsibilidade às decisões de confiabilidade."
        ]
      },
      stack: ["Grafana", "Prometheus", "OpenTelemetry", "AppDynamics", "Dynatrace", "AWS", "Python"]
    },
    {
      company: "FIEC",
      logo: "assets/logos/fiec.webp",
      role: { en: "Front-End Developer Intern", pt: "Estagiário Dev Front-End" },
      period: { en: "May 2022 – Jul 2022", pt: "mai 2022 – jul 2022" },
      place: { en: "Indaiatuba, SP", pt: "Indaiatuba, SP" },
      about: { en: "Indaiatuba's municipal education and culture foundation.", pt: "Fundação Indaiatubana de Educação e Cultura." },
      highlights: {
        en: [
          "Built the web registration system for Indaiatuba's blood donation campaigns (HTML, CSS, JavaScript), used in campaigns that registered 1,278 donor candidates and collected 1,118 blood bags — 504.9 liters — in 6 months.",
          "Started the Flutter mobile app for registration as part of a new mobile-first initiative."
        ],
        pt: [
          "Desenvolvi o sistema web de cadastro das campanhas de doação de sangue de Indaiatuba (HTML, CSS e JavaScript), usado em campanhas que registraram 1.278 candidatos e coletaram 1.118 bolsas de sangue (504,9 litros) em 6 meses.",
          "Iniciei o app mobile de cadastro em Flutter, parte de uma nova iniciativa de uso mobile."
        ]
      },
      stack: ["HTML", "CSS", "JavaScript", "Flutter"],
      link: { url: "https://www.facebook.com/EUSOUFIEC/posts/cada-doa%C3%A7%C3%A3o-carrega-uma-hist%C3%B3ria-e-cada-hist%C3%B3ria-pode-representar-uma-vida-salva/1610573664204694/", label: { en: "Campaign results (FIEC)", pt: "Resultado das campanhas (FIEC)" } }
    },
    {
      company: "eKaizen Digital",
      logo: "assets/logos/ekaizen.webp",
      role: { en: "Front-End Developer Intern", pt: "Estagiário Dev Front-End" },
      period: { en: "Mar 2022 – May 2022", pt: "mar 2022 – mai 2022" },
      place: { en: "Indaiatuba, SP · On site", pt: "Indaiatuba, SP · Presencial" },
      about: { en: "", pt: "" },
      highlights: {
        en: ["First professional experience: front-end development with AngularJS, JavaScript and TypeScript."],
        pt: ["Primeira experiência profissional: desenvolvimento front-end com AngularJS, JavaScript e TypeScript."]
      },
      stack: ["AngularJS", "JavaScript", "TypeScript"]
    }
  ],

  international: [
    {
      title: { en: "ELAP scholarship · Sault College", pt: "Bolsa ELAP · Sault College" },
      where: { en: "Sault Ste. Marie, Ontario, Canada", pt: "Sault Ste. Marie, Ontário, Canadá" },
      period: { en: "Jan 2027 – Apr 2027", pt: "jan 2027 – abr 2027" },
      text: {
        en: "Fully funded exchange through the Canadian government's Emerging Leaders in the Americas Program to study Computer Programming. The call was open to 10 institutions across southern Minas Gerais — with a single spot, which I was awarded.",
        pt: "Intercâmbio totalmente financiado pelo programa ELAP (Emerging Leaders in the Americas Program), do governo canadense, para estudar Computer Programming. O edital reuniu 10 instituições do Sul de Minas e tinha uma única vaga, que foi minha."
      },
      badge: { en: "1 spot · 10 institutions", pt: "1 vaga · 10 instituições" }
    },
    {
      title: { en: "Double degree · Master's at UPB", pt: "Dupla diplomação · Mestrado na UPB" },
      where: { en: "Universidade Politécnica de Bragança (formerly IPB), Portugal", pt: "Universidade Politécnica de Bragança (antigo IPB), Portugal" },
      period: { en: "Sep 2027 – ~Dec 2028", pt: "set 2027 – ~dez 2028" },
      text: {
        en: "Selected for IF Sul de Minas' double-degree program: about 15 months in Portugal finishing a master's, with a R$ 20,000 grant. My class had only two spots, one of them funded — I got the funded one.",
        pt: "Selecionado no edital de dupla diplomação do IF Sul de Minas: cerca de 15 meses em Portugal concluindo um mestrado, com subsídio de R$ 20 mil. Minha turma tinha só duas vagas, uma com subsídio, e fiquei com ela."
      },
      badge: { en: "R$ 20k grant", pt: "Subsídio de R$ 20 mil" }
    }
  ],

  projects: [
    {
      name: "CellScan",
      tag: { en: "Undergraduate thesis · AI", pt: "TCC · IA" },
      year: "2026",
      image: "assets/img/cellscan-resultado.webp",
      gallery: ["assets/img/tcc-cellscan-banca.webp"],
      text: {
        en: "AI web platform that counts and measures cell nuclei in microscopy images using the StarDist deep-learning model. Born from a real need of a PhD researcher at Unicamp who measured myocardial cell nuclei by hand: each image now takes 30 s–2 min (226 nuclei detected in one field). Approved by the examining board in 2026, advised by Prof. Dr. Matheus Eloy Franco.",
        pt: "Plataforma web com IA que conta e mede núcleos celulares em imagens de microscopia usando o modelo de deep learning StarDist. Nasceu da necessidade real de uma doutoranda da Unicamp que media núcleos de células do miocárdio à mão: agora cada imagem leva de 30 s a 2 min (226 núcleos detectados em um campo). Aprovado pela banca em 2026, com orientação do Prof. Dr. Matheus Eloy Franco."
      },
      stack: ["Python", "StarDist", "TensorFlow", "Flask", "React", "Azure", "GitHub Actions"],
      links: [{ label: "GitHub", url: "https://github.com/Mateus-Oliveira-Monteiro/Nuclei-Segmentation-AI" }],
      featured: true
    },
    {
      name: { en: "Machado Public Library website", pt: "Site da Biblioteca Municipal de Machado" },
      tag: { en: "Volunteer", pt: "Voluntário" },
      year: "2024",
      image: "assets/img/biblioteca-site.webp",
      gallery: ["assets/img/biblioteca-google-maps.webp"],
      text: {
        en: "With classmates Endrio Emanuel and Leonardo de Paiva, built the library's first website, with Prismic CMS so staff can update featured books. I also put the library on Google Maps, where it had no information at all. 1,000+ visits recorded.",
        pt: "Com os colegas Endrio Emanuel e Leonardo de Paiva, criei o primeiro site da biblioteca, com o CMS Prismic para a equipe atualizar os livros em destaque. Também coloquei a biblioteca no Google Maps, onde não havia nenhuma informação sobre ela. Mais de 1.000 acessos registrados."
      },
      cvText: {
        en: "Volunteer website for the city library, built with 2 classmates, with Prismic CMS for staff updates; also put the library on Google Maps for the first time. 1,000+ visits recorded.",
        pt: "Site voluntário da biblioteca municipal, feito com 2 colegas, com o CMS Prismic para a equipe atualizar; também coloquei a biblioteca no Google Maps pela primeira vez. Mais de 1.000 acessos registrados."
      },
      stack: ["HTML", "CSS", "JavaScript", "Prismic CMS"],
      links: [{ label: { en: "Live site", pt: "Site no ar" }, url: "https://bibliotecamunicipaldemachado.vercel.app/" }],
      featured: true
    },
    {
      name: { en: "Granja Paineiras · AI automation", pt: "Granja Paineiras · automação com IA" },
      tag: { en: "Freelance · team of 4", pt: "Freelance · equipe de 4" },
      text: {
        en: "IT consulting for a poultry business: automated the company's entire WhatsApp customer service with AI on n8n, integrated the sales flow between systems, built an institutional website and set up IT governance practices.",
        pt: "Consultoria de T.I. para uma granja: automatizamos todo o atendimento por WhatsApp da empresa com IA no n8n, integramos o fluxo de vendas entre sistemas, criamos um site institucional e implantamos boas práticas de governança de T.I."
      },
      cvText: {
        en: "Freelance with 3 friends: automated a poultry company's entire WhatsApp customer service with AI on n8n, integrated its sales flow and built its institutional website.",
        pt: "Freelance com 3 amigos: automatizamos todo o atendimento por WhatsApp de uma granja com IA no n8n, integramos o fluxo de vendas e criamos o site institucional."
      },
      stack: ["n8n", "AI agents", "WhatsApp API", "IT governance"]
    },
    {
      name: { en: "Error-budget forecasting AI", pt: "IA de previsão de Error Budget" },
      tag: { en: "NTT DATA", pt: "NTT DATA" },
      text: {
        en: "Python model that analyzes an application's operational metrics to predict the date its error budget will run out under the defined SLAs, supporting reliability decisions.",
        pt: "Modelo em Python que analisa métricas operacionais de uma aplicação para prever a data de estouro do Error Budget conforme os SLAs, apoiando as decisões de confiabilidade."
      },
      stack: ["Python", "Machine Learning", "SRE"]
    },
    {
      name: { en: "Congressional expense anomalies", pt: "Anomalias nas despesas da Câmara" },
      tag: { en: "Machine learning · open data", pt: "Machine learning · dados abertos" },
      text: {
        en: "Unsupervised detection over all 2023–2024 expense documents of Brazil's federal deputies. The best model builds an audit queue of the 1% most atypical documents that captures 14.5% of all amounts the Chamber disallowed.",
        pt: "Detecção não supervisionada sobre todos os documentos de despesas dos deputados federais de 2023 e 2024. O melhor modelo monta uma fila de auditoria com o 1% mais atípico, que concentra 14,5% de todos os valores glosados pela Câmara."
      },
      cvText: {
        en: "Unsupervised anomaly detection over all 2023-2024 expense documents of Brazil's federal deputies; the audit queue of the 1% most atypical documents captures 14.5% of all disallowed amounts.",
        pt: "Detecção não supervisionada de anomalias em todos os documentos de despesas dos deputados federais de 2023 e 2024; a fila de auditoria com o 1% mais atípico concentra 14,5% de todos os valores glosados."
      },
      stack: ["Python", "scikit-learn", "Isolation Forest", "pandas"],
      links: [{ label: "GitHub", url: "https://github.com/Mateus-Oliveira-Monteiro/tp-ceap-anomalias" }]
    },
    {
      name: "FUB — Fazendo um Bico",
      tag: { en: "FIEC final project", pt: "TCC da FIEC" },
      year: "2022",
      text: {
        en: "Platform connecting people who need a quick job done with people looking for gig work: job posts, applications, contracts, ratings and notifications, with Google sign-in. Team project with 100+ collaborative commits.",
        pt: "Plataforma que conecta quem precisa de um serviço rápido a quem procura bicos: anúncios, candidaturas, contratos, avaliações e notificações, com login Google. Projeto em equipe com mais de 100 commits colaborativos."
      },
      stack: ["React", "React Router", "Sass", "JWT"],
      links: [{ label: "GitHub", url: "https://github.com/Mateus-Oliveira-Monteiro/fub-react" }]
    },
    {
      name: "Flower Killer",
      tag: { en: "IoT + AI", pt: "IoT + IA" },
      text: {
        en: "Smart irrigation: an ESP8266 reads soil moisture into Firebase in real time, a Flutter app turns the pump on with one tap and Google Gemini tells how much water each plant needs.",
        pt: "Irrigação inteligente: um ESP8266 envia a umidade do solo ao Firebase em tempo real, um app Flutter liga a bomba com um toque e o Google Gemini diz quanta água cada planta precisa."
      },
      stack: ["ESP8266", "Flutter", "Firebase", "Gemini"],
      links: [{ label: "GitHub", url: "https://github.com/Mateus-Oliveira-Monteiro/Flowers" }]
    },
    {
      name: { en: "Income classification", pt: "Classificação de renda" },
      tag: { en: "Machine learning", pt: "Machine learning" },
      text: {
        en: "6 algorithms × 3 configurations with stratified 10-fold cross-validation and statistical tests on the UCI Adult dataset; Gradient Boosting won in all folds (ROC-AUC 0.93).",
        pt: "6 algoritmos × 3 configurações com validação cruzada estratificada de 10 folds e testes estatísticos no dataset Adult da UCI; o Gradient Boosting venceu em todos os folds (ROC-AUC 0,93)."
      },
      stack: ["Python", "scikit-learn", "SMOTE"],
      links: [{ label: "GitHub", url: "https://github.com/Mateus-Oliveira-Monteiro/adult-income-classificacao" }]
    },
    {
      name: "U-Train",
      tag: { en: "Android", pt: "Android" },
      text: {
        en: "Workout app for students and personal trainers with Firebase auth, Firestore, Room persistence and an exercise catalog from the Wger API.",
        pt: "App de treinos para alunos e personal trainers com autenticação Firebase, Firestore, persistência com Room e catálogo de exercícios da API Wger."
      },
      stack: ["Java", "Android", "Firebase", "Retrofit"],
      links: [{ label: "GitHub", url: "https://github.com/Mateus-Oliveira-Monteiro/U_train_v2" }]
    },
    {
      name: { en: "Knapsack metaheuristics", pt: "Metaheurísticas da mochila" },
      tag: { en: "Optimization", pt: "Otimização" },
      text: {
        en: "0-1 knapsack problem solved with Iterated Local Search, Tabu Search and a Genetic Algorithm, benchmarked on 9 canonical instances.",
        pt: "Problema da mochila 0-1 resolvido com Iterated Local Search, Busca Tabu e Algoritmo Genético, comparados em 9 instâncias canônicas."
      },
      stack: ["Python", "Metaheuristics"],
      links: [{ label: "GitHub", url: "https://github.com/Mateus-Oliveira-Monteiro/knapsack_heuristics" }]
    }
  ],
  moreProjects: {
    text: { en: "All 52 university projects, organized by subject, are on GitHub.", pt: "Todos os 52 projetos da faculdade, organizados por disciplina, estão no GitHub." },
    url: "https://github.com/Mateus-Oliveira-Monteiro/Federal-Institute"
  },

  community: [
    {
      title: { en: "Robotics coach · Autobots (IF Sul de Minas)", pt: "Treinador de robótica · Autobots (IF Sul de Minas)" },
      period: "2025 – 2026",
      text: {
        en: "1 year as a volunteer and 6 months as an extension scholar in the robotics group. Coached 5 technical high-school students for the OBR (Brazilian Robotics Olympiad): 2nd place at Feira ET (Varginha, 2026) and a spot in the state stage — the competition where I started, ten years later, now on the other side.",
        pt: "1 ano como voluntário e 6 meses como bolsista de extensão no grupo de robótica. Treinei 5 alunos do ensino técnico para a OBR (Olimpíada Brasileira de Robótica): 2º lugar na Feira ET (Varginha, 2026) e vaga na etapa estadual. A competição onde comecei, dez anos depois, agora do outro lado."
      },
      images: ["assets/img/obr-tecnico-premiacao.webp", "assets/img/obr-tecnico-segundo-lugar.webp", "assets/img/obr-tecnico-equipe.webp", "assets/img/obr-tecnico-time.webp"]
    },
    {
      title: { en: "Host & organizer · X Jornada da Computação", pt: "Apresentador e organizador · X Jornada da Computação" },
      period: "2025",
      text: {
        en: "Main host and do-it-all organizer of IF Sul de Minas' computing conference: 500+ students, 8 talks and 10 workshops. I handled speakers, schedules, workshops and prizes.",
        pt: "Apresentador principal e o faz-tudo da organização da jornada de computação do IF Sul de Minas: mais de 500 alunos, 8 palestras e 10 minicursos. Cuidei de palestrantes, horários, minicursos e brindes."
      },
      images: [{ src: "assets/img/jornada-x-apresentador.webp", focus: "center 12%" }, { src: "assets/img/jornada-x-com-palestrante.webp", focus: "center 8%" }]
    },
    {
      title: { en: "Speaker · XI Jornada da Computação", pt: "Palestrante · XI Jornada da Computação" },
      period: "26/10/2026",
      text: {
        en: "\"From process design to solution\" — invited by my HVAR manager, Kleber Marcelo Araújo, to co-present how we map processes and develop with AI. Online, ~100 viewers.",
        pt: "\"Do desenho de processo à solução\": convidado pelo meu gestor na HVAR, Kleber Marcelo Araújo, para apresentar com ele como mapeamos processos e desenvolvemos com IA. Online, cerca de 100 espectadores."
      },
      images: ["assets/img/palestra-jornada-xi-anuncio.webp"]
    },
    {
      title: { en: "Teaching assistant & science-fair mentor", pt: "Monitor e mentor em feira de ciências" },
      period: { en: "Volunteer", pt: "Voluntário" },
      text: {
        en: "Teaching assistant in Databases II, Data Structures II and Cybersecurity. I also co-advised technical high-school students on \"RAIA – AI Assistance Robot\", which took 2nd place in Technology, Engineering & Innovation at IF Sul de Minas' 3rd Science, Technology and Culture Fair (FeCTeC, Oct 2025), earning me an honorable mention.",
        pt: "Monitor em Banco de Dados 2, Estrutura de Dados 2 e Cibersegurança. Também coorientei alunos do ensino técnico no \"RAIA – Robô de Assistência com Inteligência Artificial\", que ficou em 2º lugar em Tecnologia, Engenharia e Inovação na 3ª Feira de Ciência, Tecnologia e Cultura do IF Sul de Minas (FeCTeC, out 2025), o que me rendeu uma menção honrosa."
      },
      images: [{ src: "assets/img/fectec-mencao-honrosa.webp", caption: { en: "Honorable mention — FeCTeC 2025", pt: "Menção honrosa — FeCTeC 2025" } }]
    },
    {
      title: { en: "Robotics workshops for local schools", pt: "Minicursos de robótica para escolas da região" },
      period: { en: "Volunteer", pt: "Voluntário" },
      text: {
        en: "Taught robotics with LEGO and Arduino to about 10 schools in the region, with classes of 10 to 40 students each.",
        pt: "Dei aulas de robótica com LEGO e Arduino para cerca de 10 escolas da região, com turmas de 10 a 40 alunos cada."
      },
      images: ["assets/img/robotica-escolas-aula-1.webp", "assets/img/robotica-escolas-aula-2.webp", "assets/img/robotica-if-ajudando-aula.webp"]
    },
    {
      title: { en: "Google Sheets & Docs classes", pt: "Aulas de Google Planilhas e Docs" },
      period: { en: "Volunteer", pt: "Voluntário" },
      text: {
        en: "Taught spreadsheets and documents to ~20 students of IF's Business Administration class.",
        pt: "Ensinei planilhas e documentos para cerca de 20 alunos da turma de Administração do IF."
      },
      images: ["assets/img/aula-planilhas-turma.webp", "assets/img/aula-planilhas-1.webp", "assets/img/aula-planilhas-2.webp"]
    },
    {
      title: { en: "Face of IF Sul de Minas' course video", pt: "Rosto do vídeo de divulgação do IF" },
      period: "2026",
      text: {
        en: "Chosen by the marketing team to present the Information Systems course.",
        pt: "Escolhido pelo marketing para apresentar o curso de Sistemas de Informação."
      },
      video: { src: "assets/video/video-if.mp4", poster: "assets/img/video-if-poster.webp" }
    }
  ],

  certifications: [
    { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", status: "done", logo: "assets/logos/aws.svg" },
    { name: "Google Cloud Digital Leader", issuer: "Google Cloud", status: "done", logo: "assets/logos/google-cloud.svg" },
    { name: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services", status: "progress", logo: "assets/logos/aws.svg" }
  ],
  courses: [
    { name: { en: "SRE training track (Udemy)", pt: "Trilha de capacitação S.R.E (Udemy)" }, hours: 100 },
    { name: { en: "Java Spring Framework + AWS", pt: "Java Spring Framework + AWS" }, hours: 40 },
    { name: { en: "AWS Academy Graduate – Machine Learning Foundations", pt: "AWS Academy Graduate – Machine Learning Foundations" }, hours: 20 },
    { name: { en: "Golang Developer's Guide", pt: "Golang Developers Guide" }, hours: 10 }
  ],

  education: [
    {
      school: "Universidade Politécnica de Bragança (UPB) · Portugal",
      degree: { en: "Master's — double degree", pt: "Mestrado — dupla diplomação" },
      period: { en: "Sep 2027 – ~Dec 2028", pt: "set 2027 – ~dez 2028" },
      future: true
    },
    {
      school: "Sault College · Canada",
      degree: { en: "Computer Programming (ELAP exchange)", pt: "Computer Programming (intercâmbio ELAP)" },
      period: { en: "Jan 2027 – Apr 2027", pt: "jan 2027 – abr 2027" },
      future: true
    },
    {
      school: "Instituto Federal Sul de Minas · Machado, MG",
      degree: { en: "B.Sc. in Information Systems", pt: "Bacharelado em Sistemas de Informação" },
      period: { en: "2023 – present · thesis approved in 2026", pt: "2023 – atual · TCC aprovado em 2026" },
      note: { en: "Graduation after the international programs, which are part of the degree.", pt: "A colação acontece depois das experiências internacionais, que fazem parte do curso." },
      images: [{ src: "assets/img/if-turma-jornada.webp", caption: { en: "Information Systems class at IF Sul de Minas", pt: "Turma de Sistemas de Informação no IF Sul de Minas" } }, { src: "assets/img/if-futebol.webp", caption: { en: "Football with classmates and professors", pt: "Futebol com colegas e professores" } }]
    },
    {
      school: "FIEC · Indaiatuba, SP",
      degree: { en: "IT Technical Course", pt: "Curso Técnico em T.I." },
      period: { en: "Jan 2021 – Jul 2022", pt: "jan 2021 – jul 2022" },
      images: [{ src: "assets/img/fiec-tcc.webp", focus: "center 35%" }, { src: "assets/img/fiec-formatura-1.webp", focus: "center 15%" }, "assets/img/fiec-formatura-2.webp"]
    }
  ],

  skills: [
    { group: { en: "Front end", pt: "Front-end" }, items: ["Angular", "React", "TypeScript", "JavaScript", "RxJS", "HTML/CSS", "Sass", "Bootstrap"] },
    { group: { en: "Back end", pt: "Back-end" }, items: ["Java", "Spring Boot", "Python", "Flask", "Node.js", "Go", "PHP", "C#"] },
    { group: { en: "Cloud & DevOps", pt: "Cloud e DevOps" }, items: ["GCP", "AWS", "Azure", "Docker", "Terraform", "GitHub Actions", "CI/CD"] },
    { group: { en: "Observability", pt: "Observabilidade" }, items: ["Grafana", "Prometheus", "OpenTelemetry", "Dynatrace", "AppDynamics"] },
    { group: { en: "AI & data", pt: "IA e dados" }, items: ["Vertex AI / Gemini", "TensorFlow", "StarDist", "scikit-learn", "pandas", "BigQuery", "n8n"] },
    { group: { en: "Mobile & databases", pt: "Mobile e bancos" }, items: ["Flutter", "Android", "Oracle", "MySQL", "Firestore", "Firebase"] }
  ],
  languages: [
    { name: { en: "Portuguese", pt: "Português" }, level: { en: "Native", pt: "Nativo" } },
    { name: { en: "English", pt: "Inglês" }, level: { en: "Fluent (IELTS B2)", pt: "Fluente (IELTS B2)" } },
    { name: { en: "Spanish", pt: "Espanhol" }, level: { en: "Intermediate", pt: "Intermediário" } }
  ],

  roots: {
    title: { en: "Where it started", pt: "Onde tudo começou" },
    text: {
      en: "Colégio Meta, 2018: team leader, programmer and builder. Champions of the TPR (São Paulo Robotics Tournament), OBR (Brazilian Robotics Olympiad) national stage in João Pessoa and the FLL (FIRST LEGO League) Innovative Project award.",
      pt: "Colégio Meta, 2018: líder, programador e montador do time. Campeões do TPR (Torneio Paulista de Robótica), etapa nacional da OBR (Olimpíada Brasileira de Robótica) em João Pessoa e prêmio de Projeto Inovador na FLL (FIRST LEGO League)."
    },
    images: ["assets/img/robotica-2018-robo-na-mao.webp", "assets/img/robotica-2018-equipe-meta.webp"]
  },

  personal: {
    title: { en: "Off the clock", pt: "Fora do expediente" },
    intro: {
      en: "Solo trails and waterfalls, fishing, street races, trumpet, board-game nights and competitive CS2 and Rainbow Six Siege. I read mostly philosophy and look at the sky with a lot of admiration.",
      pt: "Trilhas sozinho e cachoeiras, pescaria, corridas de rua, trompete, noites de jogos de tabuleiro e CS2 e Rainbow Six Siege competitivos. Leio principalmente filosofia e olho para o céu com muita admiração."
    },
    reading: { en: "Recently on the shelf", pt: "Na estante" },
    books: ["O Mundo de Sofia — Jostein Gaarder", "O Príncipe — Maquiavel", "Um Antropólogo em Marte — Oliver Sacks", "O Dilema do Porco-Espinho — Leandro Karnal"],
    gallery: [
      { src: "assets/img/vida-cachoeira.webp", caption: { en: "Solo trail", pt: "Trilha solo" } },
      { src: "assets/img/vida-cachoeira-2.webp", caption: { en: "Waterfalls", pt: "Cachoeiras" } },
      { src: "assets/img/vida-pescaria.webp", caption: { en: "Fishing", pt: "Pescaria" } },
      { src: "assets/img/vida-corrida.webp", caption: { en: "Street race", pt: "Corrida de rua" } },
      { src: "assets/img/vida-cs2-inatel.webp", caption: { en: "CS2 · 3rd place, university athletics championship (for IF)", pt: "CS2 · 3º lugar no campeonato de atléticas (pelo IF)" } },
      { src: "assets/img/vida-jogo-tabuleiro.webp", caption: { en: "Board-game nights", pt: "Noites de tabuleiro" } },
      { src: "assets/img/vida-trompete.webp", caption: { en: "Trumpet", pt: "Trompete" } }
    ]
  }
};
