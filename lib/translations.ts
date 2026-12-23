export type Locale = "en" | "fr";

export const translations = {
  en: {
    nav: {
      back: "Back",
      work: "Work",
      process: "Process",
      about: "About",
      contact: "Contact",
    },
    home: {
      intro: "Hey my name is",
      outro: "cool websites and apps :)",
      words: ["design", "connect", "build"],
    },
    work: {
      roleLabel: "Role:",
      stackLabel: "Stack:",
      openProject: "Click to open project",
      openAria: "Open",
      navAria: "Project navigation",
    },
    process: {
      heading: "My Process",
      steps: [
        {
          number: "1",
          title: "Understanding the idea",
          description:
            "Everything starts with an idea or a problem to solve. I take the time to understand the need, the project goals, and the people it's built for.",
        },
        {
          number: "2",
          title: "Planning & Exploring",
          description:
            "I think through different ways to turn that idea into a real solution, exploring the right features, technologies, and approaches.",
        },
        {
          number: "3",
          title: "Designing the solution",
          description:
            "Before writing code, I map out the product's structure: its architecture, organization, interfaces, and how every part connects.",
        },
        {
          number: "4",
          title: "Bringing it to life",
          description:
            "Time to build. I craft the interfaces, set up the backend logic, design the APIs, and connect all the moving pieces together.",
        },
        {
          number: "5",
          title: "Testing & Improving",
          description:
            "I test the product, spot issues, and refine the details—because a working first version isn't always a finished one.",
        },
      ],
    },
    about: {
      cvButton: "Download CV",
      nameLabel: "Name:",
      jobLabel: "Job:",
      jobValue: "Web developer",
      jobNote: "(and a tiny bit of mobile)",
      goodAtLabel: "Good at:",
      goodAtValue:
        "Designing functional solutions that put humans at the center",
      badAtLabel: "Bad at:",
      badAtValue: "Over-complicating things with heavy motion :)",
      whatIDoLabel: "What I do:",
      webTitle: "Web Development",
      webItems: [
        "Frontend development",
        "Backend development",
        "API development & integration",
      ],
      interfaceTitle: "Interface & Interaction",
      interfaceItems: [
        "UI implementation",
        "CSS styling",
        "Interactive experiences",
      ],
      interfaceMotion: "Motion and animations",
      interfaceMotionNote: "(just a light touch)",
      mobileTitle: "Mobile Development",
      mobileNote: "(occasionally)",
      mobileItems: [
        "Cross-platform mobile applications",
        "Mobile interfaces",
        "API integration",
      ],
      toolsLabel: "Tools:",
      tools: {
        frontend: "Frontend",
        backend: "Backend",
        database: "Database",
        databaseValue: "MySQL, PostgreSQL, Supabase (a lot)",
        workflow: "Workflow",
        mobile: "Mobile",
        animation: "Animation",
        littleBit: "(a little bit)",
      },
      hobbiesLabel: "Hobbies:",
      hobbies: [
        "Writing",
        "Psychology",
        "Human-computer interaction",
        "Creativity",
        "Storytelling",
      ],
      ctaBold: "Want to work with me?",
      ctaLink: "Text me here",
    },
    contact: {
      cancel: "Cancel",
      title: "New Message",
      send: "Send",
      fromLabel: "From:",
      fromPlaceholder: "you@somewhere.com",
      toLabel: "To:",
      messagePlaceholder: "Let's work together! What are we making? :)",
      sentText: "Message sent! I will get back to you soon.",
      sendAnother: "Write another message",
      sendError: "Error while sending.",
      serverError: "Unable to reach the server.",
    },
  },

  fr: {
    nav: {
      back: "Retour",
      work: "Projets",
      process: "Process",
      about: "À propos",
      contact: "Contact",
    },
    home: {
      intro: "Salut, je m'appelle",
      outro: "des sites et apps sympas :)",
      words: ["designe", "connecte", "construis"],
    },
    work: {
      roleLabel: "Rôle :",
      stackLabel: "Stack :",
      openProject: "Cliquer pour ouvrir le projet",
      openAria: "Ouvrir",
      navAria: "Navigation des projets",
    },
    process: {
      heading: "Mon Process",
      steps: [
        {
          number: "1",
          title: "Comprendre l'idée",
          description:
            "Tout commence par une idée ou un problème à résoudre. Je prends le temps de comprendre le besoin, les objectifs du projet et les personnes auxquelles il s'adresse.",
        },
        {
          number: "2",
          title: "Planifier & Explorer",
          description:
            "Je réfléchis aux différentes possibilités pour transformer l'idée en solution. J'explore les fonctionnalités, les technologies et les approches envisageables.",
        },
        {
          number: "3",
          title: "Concevoir la solution",
          description:
            "Avant de coder, je réfléchis à la structure du produit : son architecture, son organisation, ses interfaces et la manière dont ses différentes parties vont communiquer.",
        },
        {
          number: "4",
          title: "Donner vie au projet",
          description:
            "C'est le moment de construire. Je développe les interfaces, mets en place la logique backend, conçois les API et connecte les différents composants.",
        },
        {
          number: "5",
          title: "Tester & Améliorer",
          description:
            "Je teste le produit, identifie les problèmes et apporte les améliorations nécessaires. Parce qu'une première version fonctionnelle n'est pas forcément une version aboutie.",
        },
      ],
    },
    about: {
      cvButton: "Télécharger le CV",
      nameLabel: "Nom :",
      jobLabel: "Métier :",
      jobValue: "Développeuse web",
      jobNote: "(et un tout petit peu de mobile)",
      goodAtLabel: "Forte pour :",
      goodAtValue:
        "Concevoir des solutions fonctionnelles qui placent l'humain au centre",
      badAtLabel: "Moins forte pour :",
      badAtValue: "Tout compliquer avec trop d'animations :)",
      whatIDoLabel: "Ce que je fais :",
      webTitle: "Développement Web",
      webItems: [
        "Développement Frontend",
        "Développement Backend",
        "Développement & intégration d'API",
      ],
      interfaceTitle: "Interface & Interaction",
      interfaceItems: [
        "Intégration UI",
        "Mise en forme CSS",
        "Expériences interactives",
      ],
      interfaceMotion: "Motion et animations",
      interfaceMotionNote: "(par petites touches)",
      mobileTitle: "Développement Mobile",
      mobileNote: "(occasionnellement)",
      mobileItems: [
        "Applications mobiles multiplateformes",
        "Interfaces mobiles",
        "Intégration d'API",
      ],
      toolsLabel: "Outils :",
      tools: {
        frontend: "Frontend",
        backend: "Backend",
        database: "Base de données",
        databaseValue: "MySQL, PostgreSQL, Supabase (beaucoup)",
        workflow: "Workflow",
        mobile: "Mobile",
        animation: "Animation",
        littleBit: "(un petit peu)",
      },
      hobbiesLabel: "Centres d'intérêt :",
      hobbies: [
        "Écriture",
        "Psychologie",
        "Interaction humain-machine",
        "Créativité",
        "Storytelling",
      ],
      ctaBold: "Envie qu'on travaille ensemble ?",
      ctaLink: "Écris-moi ici",
    },
    contact: {
      cancel: "Annuler",
      title: "Nouveau message",
      send: "Envoyer",
      fromLabel: "De :",
      fromPlaceholder: "vous@exemple.com",
      toLabel: "À :",
      messagePlaceholder:
        "Travaillons ensemble ! Quel projet créons-nous ? :)",
      sentText: "Message envoyé ! Je te répondrai très vite.",
      sendAnother: "Écrire un autre message",
      sendError: "Erreur lors de l'envoi.",
      serverError: "Impossible de contacter le serveur.",
    },
  },
} as const;