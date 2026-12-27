import type { Dictionary } from "../types";

export const en = {
  locale: "en",

  common: {
    brand: "Mainsches",
    skipToContent: "Skip to content",
    languageLabel: "Language",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    conceptDemo: "Interactive demo · Sample data",
    inDevelopment: "In development",
    breadcrumbHome: "Home",
    externalLinkHint: "opens in a new tab",
  },

  nav: {
    ariaPrimary: "Primary navigation",
    product: "Mainsches Hub",
    productOverview: "Product overview",
    workflows: "Workflows",
    security: "Security",
    useCases: "Use cases",
    localAi: "Local AI",
    knowledge: "Insights",
    services: "Services",
    pilot: "Pilot program",
    homeAria: "Mainsches — home",
  },

  footer: {
    tagline:
      "Mainsches helps businesses put local AI to work and builds Mainsches Hub, its own system for small businesses.",
    navigate: "Navigation",
    company: "Company",
    legal: "Legal",
    contact: "Contact",
    impressum: "Legal notice",
    privacy: "Privacy",
    linkedinAria: "Mainsches on LinkedIn – opens in a new tab",
    otherProductsTitle: "Other products by Mainsches",
    copyright: "Mainsches, Switzerland. All rights reserved.",
  },

  meta: {
    home: {
      title: "Mainsches – Local AI, Consulting and Mainsches Hub",
      description:
        "The future of AI is local. Mainsches helps businesses run AI on their own hardware and is building Mainsches Hub for small businesses.",
    },
    product: {
      title: "Mainsches Hub — Local AI for Small Businesses",
      description:
        "Mainsches Hub connects local AI with your documents and business data, for example from an order email to a draft order. The AI prepares, you decide.",
    },
    workflows: {
      title: "From an Order Email to a Draft Order — Mainsches Hub",
      description:
        "Step by step: how Mainsches Hub reads an order, checks the details, and presents a draft order. You confirm whether it is accepted.",
    },
    security: {
      title: "Security and Data Paths — Mainsches Hub",
      description:
        "Where the AI works, which paths your data takes, and when you confirm: how Mainsches Hub is put together, explained in plain terms.",
    },
    useCases: {
      title: "Use Cases for Local AI — Mainsches Hub",
      description:
        "Prepare orders, search documents, query business data: use cases for Mainsches Hub for self-employed professionals and small businesses.",
    },
    localAi: {
      title: "Local AI for Business: Consulting and Implementation | Mainsches",
      description:
        "What local AI can do, where its limits are, and what hardware it needs. With a cloud comparison, an assessment, and consulting from Mainsches.",
    },
    knowledge: {
      title: "Insights: Analysis and Benchmarks on Local AI | Mainsches",
      description:
        "Original benchmarks, technical analysis and lessons learned by Mainsches while building intelligent software and local AI systems.",
    },
    services: {
      title: "Services — Local AI & Tool Consulting | Mainsches",
      description:
        "Mainsches advises businesses and teams on local AI and AI tools, and offers potential analyses, starter courses, automation, and AI-supported websites.",
    },
    pilot: {
      title: "Pilot Program — Help Shape Mainsches Hub",
      description:
        "Which task costs you time every week? Register your interest in the Mainsches Hub pilot program. For small businesses, partners, and investors.",
    },
    legal: {
      title: "Legal Notice — Mainsches",
      description:
        "Legal notice and operator information for mainsches.com, the website of Mainsches Hub and Mainsches, Switzerland.",
    },
    privacy: {
      title: "Privacy Policy — Mainsches",
      description:
        "How mainsches.com processes personal data: website visits, enquiry forms, the local suitability check, hosting, and your rights.",
    },
  },

  home: {
    hero: {
      eyebrow: "Mainsches · Our vision",
      titlePre: "The future of AI is",
      titleGold: "local.",
      lede: "We want every business to be able to run AI on its own hardware. That’s why we’re building Mainsches Hub and helping businesses put local AI to work.",
      ctaPrimary: "Explore Mainsches Hub",
      ctaSecondary: "Local AI consulting",
    },

    heroDiagram: {
      documents: "Documents",
      emails: "Emails",
      knowledge: "Knowledge",
      businessData: "Business data",
      ariaLabel:
        "Local AI at the center: documents, emails, knowledge, and business data from the company flow into a local intelligence system. Control stays with the business.",
    },

    localAi: {
      label: "Local AI",
      title: "What becomes possible with local AI?",
      lede: "With local AI, the language model runs on a computer or server in your business.",
      examples: [
        {
          area: "Keep know-how",
          question: "“How did we solve this on the last job?”",
          body: "Past decisions can be found again in project reports and notes.",
        },
        {
          area: "Understand documents",
          question: "“What tolerance does the spec sheet give?”",
          body: "An answer with its source helps you check the figure in the original.",
        },
        {
          area: "Prepare the work",
          question: "“What’s still missing for the quote?”",
          body: "AI can sort the details of an enquiry and collect open points for a follow-up question.",
        },
      ],
      pageLink: "Local AI explained, with an assessment",
    },

    hub: {
      label: "Our product",
      title: "Mainsches Hub",
      tagline: "AI prepares. Software checks. You decide.",
      lede: "With Mainsches Hub, we are building a system for self-employed professionals and small businesses. It connects local AI with your documents and business data. The interactive demo shows what that can look like day to day.",
      statusNote:
        "Mainsches Hub is in development and not yet cleared for use with real business data.",
      visionNote:
        "Our goal is one continuous flow from the first enquiry to payment. You decide when a suggestion becomes a binding order.",
      productLink: "More about Mainsches Hub",
      pilotLink: "Register pilot interest",
    },

    console: {
      windowTitle: "Mainsches Hub",
      scenarioGroupLabel: "Choose an example",
      decisionLabel: "Your decision",
      statusRunning: "running",
      replay: "Replay",
      scenarios: [
        {
          id: "order",
          chip: "Prepare an order",
          steps: [
            { label: "Task", text: "Prepare an order" },
            { label: "Input", text: "Order from Sample Building Services Ltd" },
            { label: "Line items", text: "Three items captured with quantities" },
            {
              label: "Matching",
              text: "Customer and items matched with the master data",
            },
            { label: "Result", text: "Draft order ready for your review" },
          ],
          decision:
            "You review the three line items and accept or discard the draft. No order is created without your confirmation.",
        },
        {
          id: "documents",
          chip: "Search documents",
          steps: [
            { label: "Task", text: "Search documents" },
            {
              label: "Question",
              text: "“What payment terms apply in the framework agreement with Sample Ltd?”",
            },
            { label: "Sources", text: "Framework agreement and addendum found" },
            { label: "Reference", text: "Framework agreement, page 3, payment section" },
            { label: "Result", text: "“30 days net”, with its reference" },
          ],
          decision: "You open the reference and check the figure in the original.",
        },
        {
          id: "business-data",
          chip: "Query business data",
          steps: [
            { label: "Task", text: "Query business data" },
            {
              label: "Question",
              text: "“Which orders from Sample Ltd are still open?”",
            },
            { label: "Data", text: "Customer and order data searched" },
            { label: "Matches", text: "Two open orders found" },
            { label: "Result", text: "Overview with date and amount" },
          ],
          decision: "You decide which order to follow up first.",
        },
      ],
    },

    consulting: {
      label: "Services",
      title: "Where does local AI pay off in your business?",
      lede: "Let’s start with one task that costs you time every week. Together we work out which data, devices, and tools it needs, and how to test the idea with an example.",
      cta: "See local AI consulting",
      allServicesLink: "View all services",
    },

    otherProducts: {
      label: "Other products by Mainsches",
      title: "More products by Mainsches",
      lede: "Independent products by Mainsches — separate from Mainsches Hub.",
      mobileAppTag: "Mobile app",
      webAppTag: "Web app",
      mainschesAi:
        "Sketch to image: upload a drawing, add a prompt, get a polished visual.",
      swipeSort:
        "Fast photo cleanup: sort, keep, and delete with simple swipes.",
      swipeSortCta: "Google Play",
      idRadar:
        "Shows how visible your identity is across public data sources.",
      idRadarCta: "idradar.ch",
    },

    faq: {
      label: "FAQ",
      title: "Common questions to get started.",
      items: [
        {
          question: "What does local AI mean?",
          answer:
            "With local AI, the language model runs on a computer or server in your business. Your texts and documents do not have to go to an external AI service for this.",
        },
        {
          question: "Which tasks are a good place to start?",
          answer:
            "Recurring, text-heavy tasks work well, such as searching documents, sorting enquiries, or preparing orders. It is best to start with one task that costs you time every week.",
        },
        {
          question: "Do I need a new computer for this?",
          answer:
            "Not necessarily. Whether your devices are enough depends on the model, the amount of text, and the task. We check that together with a concrete example.",
        },
        {
          question: "What is Mainsches Hub?",
          answer:
            "Mainsches Hub is our own system for self-employed professionals and small businesses. It connects local AI with your documents and business data. The product page explains where it stands today.",
        },
        {
          question: "Can I get advice without using Mainsches Hub?",
          answer:
            "Yes. Consulting on local AI, AI tools, and automation does not require Mainsches Hub. Each service can be requested on its own.",
        },
      ],
    },
  },

  product: {
    heroLabel: "Mainsches Hub",
    heroTitle: "Mainsches Hub: local AI for everyday small-business work.",
    heroLede:
      "With Mainsches Hub, we are building a system for self-employed professionals and small businesses. It connects local AI with your documents and business data. Where it stands today: Mainsches Hub runs as a prototype on a single computer, and we demonstrate it with sample data. It is not yet cleared for use with real business data.",
    areasTitle: "What Mainsches Hub shows",
    areas: [
      {
        title: "From an order email to a draft order",
        body: "An order arrives by email. Local AI extracts the customer, items, and quantities. The software checks every detail against the text and matches customers and items with your master data. You review the draft order and decide whether to accept it.",
      },
      {
        title: "Questions about documents",
        body: "You ask a question about your documents. The answer names its source so you can check the detail in the original.",
      },
      {
        title: "Querying business data",
        body: "Customer, item, and order data can be queried directly instead of searching lists by hand.",
      },
      {
        title: "Local AI, your choice of model",
        body: "The language model runs on your own computer. You choose which model is used.",
      },
    ],
    workflowsLink: "See how an order runs",
    securityLink: "Data paths and security",
    principlesTitle: "Design principles",
    principles: [
      {
        title: "A person decides",
        body: "The AI prepares, the software checks, and you confirm. No draft silently turns into an order.",
      },
      {
        title: "Local as the foundation",
        body: "The language model works on your own computer. Whether a model is good enough for a task depends on the model, the text length, and the hardware.",
      },
      {
        title: "Check, don't trust blindly",
        body: "Extracted details are checked against the text, and answers from documents name their source.",
      },
      {
        title: "Our vision",
        body: "In the long run, Mainsches Hub is meant to become a kind of “AI operating system” for small businesses: one continuous flow from the first enquiry to payment. That is our goal, not a current feature.",
      },
    ],
    faqTitle: "Product FAQ",
    faq: [
      {
        question: "Is Mainsches Hub a chatbot?",
        answer:
          "No. A chat is part of the interface, but the focus is on concrete tasks such as preparing an order. The AI extracts, the software checks, and you decide.",
      },
      {
        question: "Which AI models does Mainsches Hub use?",
        answer:
          "Mainsches Hub works with local models that you select. Not every model or computer suits every task.",
      },
      {
        question: "Does the Hub choose the model or the workflow by itself?",
        answer:
          "No. You choose the model. The workflows are predefined, such as preparing an order; you cannot freely build your own workflows in the Hub.",
      },
      {
        question: "Can I already use Mainsches Hub with real business data?",
        answer:
          "Not yet. Right now we show Mainsches Hub in introductory calls and demos with sample data. You can already register your interest in the pilot program today.",
      },
    ],
    cta: "Register interest",
  },

  workflowsPage: {
    heroLabel: "Workflows",
    heroTitle: "From an order email to a draft order.",
    heroLede:
      "Using one order as an example, we show how Mainsches Hub works. The order is read in and extracted, the software checks the details, and you decide whether it is accepted.",
    flow: {
      label: "How an order runs",
      title: "Six steps up to your decision.",
      lede: "Select a step to see what happens, why it works this way, and what you gain.",
      stepListLabel: "Process steps",
      whatLabel: "What happens",
      whyLabel: "Why this way",
      benefitLabel: "What you gain",
      steps: [
        {
          id: "input",
          name: "Intake",
          what: "An order from Sample Building Services Ltd arrives by email and is read in.",
          why: "Orders arrive where you already work today: in your inbox.",
          benefit: "No forwarding or copying by hand.",
        },
        {
          id: "intent",
          name: "Extraction",
          what: "Local AI extracts the customer, items, and quantities from the email.",
          why: "The language model runs on your own computer, and you choose the model.",
          benefit: "No retyping details from the email.",
        },
        {
          id: "scope",
          name: "Evidence check",
          what: "The software checks that every extracted detail appears in the text of the order.",
          why: "A language model can be wrong, so its output is checked rather than trusted blindly.",
          benefit: "Unsupported details stand out before they are used.",
        },
        {
          id: "workflow",
          name: "Matching",
          what: "Customer and items are matched against the stored master data.",
          why: "The draft should point to known records, not to guesses.",
          benefit: "Discrepancies are visible at a glance.",
        },
        {
          id: "model",
          name: "Draft order",
          what: "A draft order is created from the checked details.",
          why: "A draft is not yet an order.",
          benefit: "All details and check results in one place.",
        },
        {
          id: "output",
          name: "Your decision",
          what: "You review the draft and decide whether it is accepted.",
          why: "The final decision lies with a person, not with the AI.",
          benefit: "Nothing is accepted without your confirmation.",
        },
      ],
    },
    examplesTitle: "Three workflows at a glance",
    examplesLede: "Each follows the same principle: the AI prepares, the software checks, you decide.",
    examples: [
      {
        title: "Prepare an order",
        body: "An order email becomes a checked draft order.",
        steps: [
          "Input: order email",
          "AI: local model extracts",
          "Check: text evidence, customers, items",
          "Result: draft for approval",
        ],
      },
      {
        title: "Search documents",
        body: "Questions about documents with a text layer, answered with a source reference.",
        steps: [
          "Input: your question",
          "Source: your documents",
          "AI: local model",
          "Result: answer with source reference",
        ],
      },
      {
        title: "Query business data",
        body: "Query customer, item, and order data directly.",
        steps: [
          "Input: your question",
          "Data: stored business data",
          "AI: local model",
          "Result: overview you can verify",
        ],
      },
    ],
    cta: "Discuss your workflow",
    useCasesLink: "See the use cases",
  },

  securityPage: {
    heroLabel: "Security",
    heroTitle: "Where your data travels.",
    heroLede:
      "Mainsches Hub uses local AI and checks results before you accept anything. This page explains which paths your data takes and where you make the call.",
    principlesTitle: "Principles",
    principles: [
      {
        title: "Local language model",
        body: "AI processing runs with a language model on your own computer.",
      },
      {
        title: "You choose the model",
        body: "You decide which model is used.",
      },
      {
        title: "Checked before accepted",
        body: "Extracted details are checked against text evidence. The draft order is only accepted after you confirm it.",
      },
      {
        title: "Sources for checking",
        body: "Answers from documents name their source, so you can see what the AI relied on and check the detail in the original.",
      },
      {
        title: "Your setup matters too",
        body: "How well data is protected also depends on the computers, network, and access rights in your business. We go through these points together.",
      },
    ],
    dataTitle: "The data paths of an order",
    dataLede:
      "Local means the AI works inside your business. Connected services such as your email provider keep working as they do today.",
    dataPoints: [
      {
        title: "Arrives via your email provider",
        body: "Orders arrive by email as usual, through your email provider's server. Local AI does not change that path.",
      },
      {
        title: "Extracted on your computer",
        body: "The language model reads the order on your own computer. For this step, the text is not sent to an external AI service.",
      },
      {
        title: "You decide",
        body: "Only your confirmation turns the draft into an order.",
      },
    ],
    faqTitle: "Security FAQ",
    faq: [
      {
        question: "Does my data have to go to the cloud?",
        answer:
          "Not for AI processing: the language model runs on your own computer. Email, however, still travels through your email provider's server as usual.",
      },
      {
        question: "Can I trace where an answer comes from?",
        answer:
          "For questions about documents, the answer names its source. That lets you check the detail directly in the original.",
      },
      {
        question: "Does everything run locally then?",
        answer:
          "No. The AI processing is local. Services that Mainsches Hub connects to, such as your email provider, keep running where they run today.",
      },
    ],
    cta: "Discuss your requirements",
  },

  useCasesPage: {
    heroLabel: "Use cases",
    heroTitle: "How Mainsches Hub fits into everyday work.",
    heroLede:
      "Explore three examples of how Mainsches Hub prepares draft orders, searches documents and answers questions about business data. The demo uses sample data.",
    switcher: {
      tabsLabel: "Choose a use case",
      cases: [
        {
          id: "orders",
          title: "Preparing orders",
          summary:
            "An order email is read in, extracted, and checked. The result is a draft order, and you decide whether it is accepted.",
          points: [
            "Arrives by email",
            "Evidence check and matching of customers and items",
            "Accepted only after your confirmation",
          ],
        },
        {
          id: "documents",
          title: "Questions about documents",
          summary:
            "Ask questions about your own documents. The answer names its source so you can check it in the original.",
          points: [
            "For documents with a text layer",
            "A source reference with every answer",
            "Sources make checking easier but do not replace it",
          ],
        },
        {
          id: "business-data",
          title: "Querying business data",
          summary:
            "Query stored customer, item, and order data directly instead of searching lists by hand.",
          points: [
            "Answers from your own business data",
            "Local language model on your computer",
            "Results you can verify",
          ],
        },
      ],
    },
    productLink: "Explore the product overview",
    cta: "Discuss your workflow",
  },

  servicesPage: {
    heroLabel: "Services",
    heroTitle: "Put AI to practical use in your business.",
    heroLede:
      "Mainsches helps businesses and teams identify worthwhile AI applications, choose suitable tools, and implement concrete solutions. One focus is local AI on your own devices. You do not need Mainsches Hub to get advice.",
    offersTitle: "What we offer",
    priceOnRequest: "Price on request",
    offers: [
      {
        id: "toolConsulting",
        number: "01",
        title: "Local AI & tool consulting",
        purpose:
          "Which tasks can AI handle on your own devices? We work out with you what makes sense for your business and where the limits are. Choosing general AI tools and comparing them with cloud alternatives is part of it too.",
        points: [
          "pick one concrete workflow, such as extracting an order",
          "assess existing hardware, suitable models, and external services",
          "plan a test with fictional examples and measurable success criteria",
          "select suitable tools and compare them with cloud alternatives",
        ],
        cta: "Request consultation",
        featured: true,
      },
      {
        id: "localAiIntegration",
        number: "02",
        title: "Local AI setup & integration",
        purpose:
          "We set up local AI on your existing or planned infrastructure and integrate it into your working environment.",
        points: [
          "review existing hardware and infrastructure",
          "install and configure local AI",
          "connect suitable documents and data sources",
          "introduction, functional tests, and handover",
        ],
        cta: "Request consultation",
      },
      {
        id: "customAiDevelopment",
        number: "03",
        title: "Custom AI software development",
        purpose:
          "We build tailored software that connects artificial intelligence with your existing business processes and requirements.",
        points: [
          "custom AI assistants",
          "intelligent document processing",
          "integration of existing applications and data sources",
          "tailored user interfaces and business logic",
        ],
        cta: "Request consultation",
      },
      {
        id: "automation",
        number: "04",
        title: "Automating recurring tasks",
        purpose:
          "Structure, simplify, or automate manual and recurring work with appropriate tools.",
        points: [
          "identify recurring tasks",
          "design suitable automations",
          "example: social media automation for recurring posts",
        ],
        cta: "Request consultation",
      },
      {
        id: "potentialAnalysis",
        number: "05",
        title: "AI potential analysis",
        purpose:
          "Analyse where AI can add value in your organisation and which tasks or processes have clear potential.",
        points: [
          "review existing workflows",
          "identify sensible AI use cases",
          "prioritise concrete next steps",
        ],
        cta: "Request consultation",
      },
      {
        id: "starterCourses",
        number: "06",
        title: "AI starter courses for teams",
        purpose:
          "Hands-on introduction for employees and teams who want to use AI safely and effectively in daily work.",
        points: [
          "work productively with AI",
          "prompting and working with files",
          "privacy, limits, and best practices",
        ],
        cta: "Request consultation",
      },
      {
        id: "aiWebsites",
        number: "07",
        title: "AI-supported websites",
        purpose:
          "Plan and build modern company, project, and landing pages — with targeted AI support for structure, content, and implementation.",
        points: [
          "concept and page structure",
          "content and design",
          "technical implementation and deployment",
        ],
        cta: "Request consultation",
      },
    ],
    formTitle: "Send an enquiry",
    formLede:
      "Briefly describe what you need. We will get back to you without obligation.",
    dialogClose: "Close dialog",
    form: {
      name: "Name *",
      company: "Company",
      email: "Email *",
      emailHint: "We will reply to this address.",
      phone: "Phone number",
      interest: "Interest *",
      interestPotentialAnalysis: "AI potential analysis",
      interestToolConsulting: "Local AI & tool consulting",
      interestLocalAiIntegration: "Local AI setup & integration",
      interestCustomAiDevelopment: "Custom AI software development",
      interestStarterCourses: "AI starter courses for teams",
      interestAutomation: "Automating recurring tasks",
      interestAiWebsites: "AI-supported website",
      interestUnsure: "Not sure yet / general consultation",
      message: "What would you like to improve or implement? *",
      submit: "Send enquiry",
      submitting: "Sending …",
      errorSummaryTitle: "Please check the highlighted fields",
      errors: {
        name: "Please enter your name.",
        email: "Please enter a valid email address.",
        interest: "Please select a service or “Not sure yet”.",
        message: "Please describe your request (at least 10 characters).",
      },
      success: "Thank you for your enquiry",
      successDetail: "We have received your message and will reply shortly.",
      notConfiguredTitle: "Form unavailable on this environment",
      notConfiguredBody:
        "Sending is not configured here. Please email us directly instead.",
      serverError:
        "Something went wrong while sending. Please try again later or email us directly.",
      fallbackLabel: "Send email",
      privacyNoticePre:
        "For information on how we process your details, please see our ",
      privacyNoticeLinkLabel: "privacy policy",
      privacyNoticePost: ".",
    },
    faqTitle: "Questions about local AI",
    faq: [
      {
        question: "Is my existing computer enough for local AI?",
        answer:
          "That depends on the model, the length of the texts, and the task. There is no blanket minimum requirement. In a consultation, we check your devices against a concrete example.",
      },
      {
        question: "When does a cloud solution make sense?",
        answer:
          "For example, when a task needs more computing power than your devices offer, or when no confidential data is involved. We compare both options by effort, cost, and privacy.",
      },
      {
        question: "How can we test a use case without confidential data?",
        answer:
          "Together we create fictional examples that resemble your workflow, such as a made-up order. Before we start, we agree on how success will be measured.",
      },
    ],
    pilotPanelTitle: "Interested in Mainsches Hub?",
    pilotPanelLede:
      "Separately from any consulting, you can register your interest in the Mainsches Hub pilot program. Today, that starts with an introductory call.",
    pilotPanelCta: "Register interest",
  },

  pilotPage: {
    heroLabel: "Pilot program",
    heroTitle: "Help shape Mainsches Hub.",
    heroLede:
      "Which task costs you time every week? Describe how it works and register your interest in the pilot program.",
    audiencesTitle: "Who we would like to hear from",
    audiences: [
      {
        title: "Self-employed & small businesses",
        body: "Especially in the trades and technical services, with recurring tasks such as orders or paperwork. In a call, we discuss whether your workflow suits the pilot program.",
      },
      {
        title: "Strategic partners",
        body: "Integrators, consultancies, and providers who want to develop local AI for small businesses with us.",
      },
      {
        title: "Investors",
        body: "Conversations about investing in the development of Mainsches Hub, a Swiss approach to local AI for small businesses.",
      },
    ],
    formTitle: "Register interest",
    formLede:
      "Right now we offer introductory calls and demos with sample data. Use with real business data is not possible yet.",
    form: {
      name: "Name",
      email: "Business email",
      emailHint: "We use this address only to answer your request.",
      company: "Company",
      role: "Role",
      interest: "My interest",
      interestPilot: "Pilot program",
      interestPartner: "Partnership",
      interestInvestor: "Investment",
      message: "Your workflow in broad strokes",
      messageNote:
        "Please do not enter customer data or confidential business information here.",
      consentPre: "I have read the ",
      consentLinkLabel: "privacy policy",
      consentPost: " and agree to the processing of my data to handle this request.",
      submit: "Register interest",
      submitting: "Sending…",
      errorSummaryTitle: "Please review the following fields:",
      errors: {
        name: "Please enter your name (at least 2 characters).",
        email: "Please enter a valid business email address.",
        company: "Please enter your company name.",
        role: "Please enter your role.",
        interest: "Please choose what you are interested in.",
        message: "Please briefly describe your workflow (at least 10 characters).",
        consent: "Please agree to the privacy policy so we may process your request.",
      },
      privacyNoticePre:
        "For information on how we process your details, please see our ",
      privacyNoticeLinkLabel: "privacy policy",
      privacyNoticePost: ".",
      success: "Your interest has been registered.",
      successDetail:
        "Thank you. We will get back to you personally to arrange an introductory call. This does not yet include access to Mainsches Hub.",
      notConfiguredTitle: "Sending is not available right now",
      notConfiguredBody:
        "The form backend is not configured in this environment. Your message was not sent — please email us directly instead:",
      serverError:
        "Your request could not be sent. Please try again, or email us directly:",
      fallbackLabel: "Email us directly",
    },
    faqTitle: "Pilot FAQ",
    faq: [
      {
        question: "What happens after I register?",
        answer:
          "We read your details personally and reply by email. If there is a fit, we arrange a no-obligation introductory call. Registering does not include access to Mainsches Hub.",
      },
      {
        question: "What should I tell you for the first call?",
        answer:
          "Describe the task that costs you time today and roughly how it works. We do not need customer data or confidential documents; for examples we use fictional data.",
      },
      {
        question: "When can I start a pilot?",
        answer:
          "There is no start date yet. First, Mainsches Hub has to be ready for use with real business data. Until then, we show the workflows in demos with sample data.",
      },
    ],
  },

  legalPage: {
    heroLabel: "Legal notice",
    heroTitle: "Legal notice",
    heroLede:
      "This website provides information about Mainsches, Mainsches Hub, and further software products. It does not offer direct online sales.",
    cards: [
      {
        label: "Website operator",
        title: "Mainsches",
        paragraphs: [
          "Operator: Angelo S.",
          "Country of operation: Switzerland",
          "Contact email: contact@mainsches.com",
        ],
      },
      {
        label: "Current website scope",
        title: "Informational website",
        paragraphs: [
          "mainsches.com presents software products, concepts, and general information about Mainsches — in particular Mainsches Hub. No products or paid services are sold directly through this website, and no binding online orders can be placed here.",
        ],
      },
      {
        label: "Responsible for content",
        title: "Content responsibility",
        paragraphs: ["Responsible for the content of this website:", "Angelo S., Mainsches"],
      },
      {
        label: "Postal address",
        title: "Address notice",
        paragraphs: [
          "A public business correspondence address is not currently published on this website.",
        ],
      },
    ],
  },

  privacyPage: {
    heroLabel: "Privacy",
    heroTitle: "Privacy policy",
    heroLede:
      "This privacy policy describes how mainsches.com processes personal data when you visit the website, submit an enquiry, or use the local suitability check on the Local AI page.",
    cards: [
      {
        label: "Controller",
        title: "Responsible party",
        paragraphs: [
          "Mainsches, Switzerland.",
          "Contact: contact@mainsches.com",
        ],
      },
      {
        label: "Website visits",
        title: "Technical processing",
        paragraphs: [
          "When you visit this website, technical connection data may be processed to deliver the site securely and reliably. This can include IP-related request data, browser information, device information, and operational logs that are technically necessary for operation and security. This processing runs through the hosting infrastructure; details depend on the active configuration.",
        ],
      },
      {
        label: "Pilot program",
        title: "Pilot program enquiries",
        paragraphs: [
          "If you use the pilot program form, the data you submit may include your name, email address, company, role, area of interest (pilot, partner, or investment), and message content.",
          "This information is processed to handle your enquiry, reply to you, and protect the form against spam and abuse.",
        ],
      },
      {
        label: "Services enquiries",
        title: "Consulting and services enquiries",
        paragraphs: [
          "If you use the services enquiry form (including in the dialog on the services page), the data may include your name, email address, optional company name, optional phone number, selected service, the language version of the form, and message content.",
          "This information is processed to handle your enquiry, reply to you, and protect the form against spam and abuse.",
        ],
      },
      {
        label: "Suitability check",
        title: "Local suitability check (Local AI)",
        paragraphs: [
          "On the Local AI page you can complete a suitability questionnaire in your browser. Your answers are processed only locally in browser memory. They are not sent to our servers automatically and are not stored persistently.",
          "If you then request a consultation, you can carry the recommended service into the services enquiry form as a pre-selected option. Data is transmitted only when you explicitly submit that form.",
        ],
      },
      {
        label: "Email delivery",
        title: "Notification by email",
        paragraphs: [
          "Content and contact details from submitted forms are forwarded by email to the inbox configured for Mainsches (via SMTP, using environment variables on the hosting platform). Notification messages use the configured SMTP address as the sender; your email address is set as the reply-to address for responses.",
        ],
      },
      {
        label: "Anti-spam and security",
        title: "Protection of the enquiry forms",
        paragraphs: [
          "Both enquiry forms use measures such as hidden fields (honeypot), timing checks, and per-IP submission limits within each server instance to detect abuse and keep the service secure.",
        ],
      },
      {
        label: "Analytics",
        title: "Website analytics",
        paragraphs: [
          "This website may use analytics features provided by the hosting platform (e.g. Vercel Analytics). Whether data is collected, and to what extent, depends on configuration in the Vercel dashboard — please verify there. If enabled, aggregated usage data (e.g. page views and general usage patterns) may help improve performance and content.",
        ],
      },
      {
        label: "Service providers",
        title: "Hosting and infrastructure",
        paragraphs: [
          "The website is hosted on Vercel. Page delivery, API routes for the forms, and outbound email rely on the server and SMTP infrastructure configured for the deployment.",
        ],
      },
      {
        label: "Retention",
        title: "Storage duration",
        paragraphs: [
          "Personal data is retained only for as long as necessary for the relevant purpose, such as responding to inquiries, maintaining security, and meeting legal or operational obligations.",
        ],
      },
      {
        label: "Your rights",
        title: "Questions and requests",
        paragraphs: [
          "You may contact Mainsches at any time if you have questions about personal data processing or would like to make a privacy-related request: contact@mainsches.com",
        ],
      },
      {
        label: "Updates",
        title: "Changes to this policy",
        paragraphs: [
          "This privacy policy may be updated if the website, services, or data processing activities change.",
        ],
      },
    ],
  },

  knowledge: {
    label: "Insights",
    titleLines: ["Applied AI.", "Real-world insights."],
    lede: "Technical analysis and insight from building intelligent software and local AI systems.",
    categories: {
      benchmarks: "Benchmarks",
      "local-ai": "Local AI",
      engineering: "Engineering",
      practice: "Practical Insights",
    },
    readingTime: "{minutes} min read",
    featured: "Featured",
    latest: "Latest articles",
    readArticle: "Read article",
    searchLabel: "Search articles",
    searchPlaceholder: "Title, topic or keyword",
    filterLabel: "Filter by category",
    filterAll: "All",
    resultOne: "1 article found",
    resultMany: "{count} articles found",
    noResults: "No article matches this selection.",
    reset: "Reset selection",
    empty: "The first articles will appear here shortly.",
    article: {
      by: "By",
      published: "Published",
      updated: "Updated",
      keyFindings: "Key points",
      contents: "Contents",
      environment: "Test environment",
      testedOn: "Tested on",
      callouts: {
        definition: "Definition",
        measured: "Measured result",
        observation: "Observation",
        interpretation: "Interpretation",
        hypothesis: "Hypothesis",
        limitation: "Limitation",
      },
      chartItem: "Variant",
      higherIsBetter: "Higher is better",
      lowerIsBetter: "Lower is better",
      source: "Source",
      sources: "Sources",
      accessed: "accessed",
      notes: "Notes",
      note: "Note",
      backToText: "Back to text",
      related: "Read next",
      services: "Relevant services",
      localAiLink: "Local AI for businesses",
      assessmentLink: "Local AI assessment",
      share: "Share",
      copyLink: "Copy link",
      copied: "Link copied",
      copyFailed: "Copying failed. Please use the address bar.",
      shareNative: "Share via …",
      shareLinkedIn: "Share on LinkedIn",
      discussLinkedIn: "Discussion on LinkedIn",
      tableScrollHint: "Scroll horizontally to see all columns",
    },
  },

  notFound: {
    code: "404",
    title: "This page does not exist.",
    body: "The address may be outdated or mistyped. The Hub, however, is exactly where it should be.",
    cta: "Back to the homepage",
  },
} satisfies Dictionary;
