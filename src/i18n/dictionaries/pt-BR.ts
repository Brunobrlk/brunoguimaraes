import type { Dictionary } from "@/i18n/dictionaries/types";

export const ptBR: Dictionary = {
  locale: "pt-BR",
  metadata: {
    siteTitle: "Bruno de Sousa Guimarães | Desenvolvedor Android",
    siteDescription:
      "Bruno de Sousa Guimarães é um Desenvolvedor Android focado em experiências mobile de alta performance, confiáveis e bem acabadas.",
    role: "Desenvolvedor Android",
    pages: {
      home: {
        title: "Bruno de Sousa Guimarães | Desenvolvedor Android",
        description:
          "Portfólio e currículo de Bruno de Sousa Guimarães, Desenvolvedor Android com foco em produtos mobile robustos e performáticos.",
      },
      profile: {
        title: "Perfil | Bruno de Sousa Guimarães",
        description:
          "Perfil profissional, competências de engenharia, stack e fluxo de entrega de Bruno de Sousa Guimarães.",
      },
      experience: {
        title: "Experiência | Bruno de Sousa Guimarães",
        description:
          "Trajetória profissional, estágios, atuação acadêmica e evolução técnica de Bruno de Sousa Guimarães.",
      },
      projects: {
        title: "Projetos | Bruno de Sousa Guimarães",
        description:
          "Projetos Android de Bruno de Sousa Guimarães com capturas de tela, stack técnica e links de distribuição.",
      },
      contact: {
        title: "Contato | Bruno de Sousa Guimarães",
        description:
          "Entre em contato com Bruno de Sousa Guimarães para oportunidades em Android, mobile e engenharia de software.",
      },
    },
  },
  sidebar: {
    shortName: "Bruno de Sousa",
    role: "Engenheiro de Software",
    navAriaLabel: "Principal",
  },
  nav: {
    home: "Início",
    profile: "Perfil",
    experience: "Experiência",
    projects: "Projetos",
    contact: "Contato",
  },
  languageSwitcher: {
    label: "Idioma",
    localeNames: {
      en: "English",
      "pt-BR": "Português",
    },
  },
  home: {
    badge: "Desenvolvedor Android",
    title: "Engenharia de precisão para experiências Android modernas.",
    intro:
      "Desenvolvo aplicações de alta performance, resilientes e fluidas. Uno arquitetura de software, qualidade de entrega e experiência do usuário para construir soluções mobile robustas.",
    ctaViewWork: "Ver projetos",
    ctaDownloadCv: "Baixar CV",
    stats: [
      { value: "3+", label: "Anos de experiência" },
      { value: "9+", label: "Anos programando" },
      { value: "12", label: "Apps publicados" },
      { value: "Kotlin", label: "Stack principal" },
    ],
  },
  projects: {
    title: "Projetos em destaque",
    intro:
      "Uma seleção de aplicativos Android nativos desenvolvidos com arquitetura moderna e bibliotecas consolidadas no ecossistema.",
    screenshotAlt: "captura de tela",
    iconAlt: "ícone",
    viewSource: "Ver código-fonte",
    items: {
      "scoreboard-lite": {
        description:
          "Aplicativo de placar leve e confiável para acompanhar diferentes esportes e formatos de jogo com uma interface direta e eficiente.",
      },
      "nba-app": {
        description:
          "Aplicativo de estatísticas e placar ao vivo de basquete com suporte offline robusto, arquitetura escalável e navegação refinada.",
      },
    },
  },
  experience: {
    title: "Trajetória profissional",
    intro:
      "Um registro cronológico da minha experiência profissional, projetos e contribuições acadêmicas em engenharia de software.",
    items: {
      "maxima-tech": {
        title: "Desenvolvedor Android Pleno",
        company: "Máxima Tech",
        duration: "1 ano e 2 meses",
        description:
          "Liderei entregas de features e melhorias arquiteturais em produtos Android corporativos. Também apoiei desenvolvedores mais juniores e otimizei pipelines de CI/CD para reduzir o tempo entre desenvolvimento e release.",
      },
      "dantas-junior": {
        title: "Desenvolvedor Android",
        company: "Dantas Junior",
        duration: "6 meses",
        description:
          "Desenvolvi aplicativos Android nativos com foco em Arquitetura Limpa, manutenção de longo prazo e interfaces responsivas alinhadas aos requisitos de design.",
      },
      "flutter-internship": {
        title: "Desenvolvedor Flutter",
        company: "Estágio",
        duration: "3 meses",
        description:
          "Atuei em entregas multiplataforma com Flutter e Dart, colaborando em migração de bases legadas e na implementação de novos componentes interativos.",
      },
      robotics: {
        title: "Robótica (Lego)",
        company: "Atividade extracurricular",
        duration: "6 meses",
        description:
          "Participei de robótica competitiva com Lego Mindstorms, fortalecendo raciocínio lógico, trabalho em equipe e fundamentos iniciais de programação.",
      },
      teaching: {
        title: "Monitoria",
        company: "Estruturas de Dados",
        duration: "5 meses",
        description:
          "Apoiei a disciplina de Estruturas de Dados com sessões de estudo, revisão de atividades e suporte aos colegas em conceitos algorítmicos mais avançados.",
      },
    },
  },
  profile: {
    title: "Bruno de Sousa Guimarães",
    role: "Desenvolvedor Android",
    location: "Bahia, Brasil",
    age: "24 anos",
    aboutTitle: "Sobre",
    aboutBody:
      "Desenvolvedor Android com experiência prática em Kotlin, Java, XML, Material Design, SQL, Gradle, Firebase, GCP e APIs REST. Construo aplicativos mobile confiáveis, fáceis de manter e centrados no usuário, aplicando Arquitetura Limpa e boas práticas de engenharia. Também tenho vivência complementar com Flutter, tecnologias backend, Linux, DevOps e automação.",
    languagesTitle: "Idiomas",
    spokenLanguages: [
      { name: "Português", level: "Nativo", levelClass: "bg-primary-container text-on-primary-container" },
      { name: "Inglês", level: "B2-C1", levelClass: "bg-secondary-container text-on-secondary-container" },
    ],
    coreSkillsTitle: "Competências centrais de engenharia",
    coreSkillsRoot: "Desenvolvimento Android",
    qualityRoot: "Qualidade",
    skillCategories: {
      architecture: "Base & Arquitetura",
      ui: "UI & Experiência do Usuário",
      data: "Dados & Networking",
      testing: "Testes",
      performance: "Performance",
    },
    supportingEcosystemTitle: "Ecossistema de apoio",
    ecosystemCategories: {
      cloud: "Firebase & Cloud",
      devops: "DevOps & CI/CD",
      distribution: "Distribuição",
      supporting: "Tecnologias complementares",
    },
    ciCdTitle: "Fluxo de CI/CD",
    ciCd: {
      push: "Push",
      checks: ["Lint", "Testes unitários", "Testes instrumentados"],
      apkBuild: "Gerar APK",
      apkOutputs: ["Publicar na Amazon Appstore"],
      aabBuild: "Gerar AAB",
      aabOutputs: ["Publicar na Play Store", "Publicar na Huawei AppGallery"],
    },
  },
  contact: {
    title: "Vamos construir algo juntos.",
    intro:
      "Fique à vontade para entrar em contato se estiver buscando um desenvolvedor, tiver alguma pergunta ou apenas quiser se conectar.",
    formTitle: "Envie uma mensagem",
    formIntro: "Vou fazer o possível para responder o quanto antes.",
    directEmail: "Email direto",
    linkedinCta: "Conectar",
    responseTimeLabel: "Tempo de resposta",
    responseTimeValue: "Normalmente em até 24 horas",
    form: {
      labels: {
        name: "Nome",
        email: "Email",
        subject: "Assunto",
        message: "Mensagem",
      },
      placeholders: {
        name: "João da Silva",
        email: "joao@exemplo.com",
        subject: "Como posso ajudar?",
        message: "Escreva sua mensagem aqui...",
      },
      errors: {
        nameRequired: "O nome é obrigatório.",
        emailRequired: "O email é obrigatório.",
        emailInvalid: "Digite um endereço de email válido.",
        subjectRequired: "O assunto é obrigatório.",
        messageRequired: "A mensagem é obrigatória.",
        messageTooShort: "A mensagem está muito curta.",
      },
      submit: "Enviar mensagem",
      submitted: "Mensagem enviada!",
      emailSubjectPrefix: "Contato pelo site",
      emailBodyLabels: {
        name: "Nome",
        email: "Email",
        message: "Mensagem",
      },
    },
  },
};
