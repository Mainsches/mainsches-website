import type { LocalAiContent } from "./types";

export const localAiEn: LocalAiContent = {
  hero: {
    label: "Local AI",
    titleLines: ["Your data.", "Your hardware.", "Your AI."],
    lede: "AI can run on infrastructure your company controls. Mainsches advises you, sets up suitable solutions, and connects them with the software and processes you already use.",
    ctaPrimary: "Start assessment",
    ctaSecondary: "Request consulting",
    diagram: {
      ariaLabel:
        "Diagram: documents, emails, and business data are processed locally on the company’s own infrastructure. The results are answers, drafts, and overviews.",
      boundary: "Your infrastructure",
      inputs: ["Documents", "Emails", "Business data"],
      core: ["Local", "processing"],
      outputs: ["Answers", "Drafts", "Overviews"],
    },
  },

  definition: {
    label: "The basics",
    title: "What is local AI?",
    lead: "Local AI is artificial intelligence that runs on devices or servers under a company’s own control, instead of in an AI provider’s data center.",
    blocks: [
      {
        title: "Where processing takes place",
        body: "A question, a document, or an email is processed on a computer within the business. That can be a single workstation or a server that several people share.",
      },
      {
        title: "How you keep control",
        body: "You decide which devices are used, who gets access, and when something changes. That control comes with responsibility: access rights, updates, and backups are part of running the system.",
      },
      {
        title: "How AI works with your information",
        body: "Local AI can draw on documents, messages, or business data that you make available to it. It then answers questions based on your own information and prepares work steps. Results should remain verifiable, because local AI makes mistakes too.",
      },
      {
        title: "Which dependencies remain",
        body: "Local does not automatically mean fully independent. Email providers, cloud storage, updates, or remote maintenance may still need an outside connection. Which paths your data takes can only be answered for a specific solution.",
      },
    ],
  },

  comparison: {
    label: "Comparison",
    title: "Local AI or cloud AI?",
    lede: "Both approaches have their place. What matters is your task, your data, and how much of the operation you want to handle yourself.",
    caption: "Local AI and cloud AI compared across nine criteria",
    criterionLabel: "Criterion",
    localLabel: "Local AI",
    cloudLabel: "Cloud AI",
    rows: [
      {
        criterion: "Data processing",
        local: "On a computer or server under your control.",
        cloud: "In the provider’s data centers, which may be in another country.",
      },
      {
        criterion: "Control over information",
        local: "You set the rules for access and storage. Those rules have to be put in place and maintained.",
        cloud: "The provider’s contract and settings define how data is processed and retained.",
      },
      {
        criterion: "Internet dependency",
        local: "The AI itself can work offline. Connected services often still need the internet.",
        cloud: "A stable connection is required.",
      },
      {
        criterion: "Initial investment",
        local: "Setup and, depending on the task, new hardware come at the start.",
        cloud: "You can usually begin without hardware of your own.",
      },
      {
        criterion: "Ongoing costs",
        local: "Power, maintenance, and support. Costs depend less on the number of requests.",
        cloud: "Subscription or pay-per-use. Costs can rise with usage.",
      },
      {
        criterion: "Hardware requirements",
        local: "Computing power and memory have to match the task.",
        cloud: "An ordinary office computer is generally enough.",
      },
      {
        criterion: "Scalability",
        local: "Limited by the hardware in place. More load means expanding it.",
        cloud: "Extra capacity is usually available quickly, within the chosen plan.",
      },
      {
        criterion: "Customisation",
        local: "Largely open to your own design, at the cost of development effort.",
        cloud: "Customisable as far as the provider allows. Features may change.",
      },
      {
        criterion: "Maintenance",
        local: "Updates, monitoring, and backups are up to you or your service partner.",
        cloud: "The provider operates the platform.",
      },
    ],
    strengthsLabel: "Strong when",
    limitsLabel: "Limits",
    summary: [
      {
        title: "Local AI",
        strengths:
          "information should be processed in your own environment, tasks recur regularly, or a solution needs to fit your processes closely.",
        limits:
          "Very demanding tasks can exceed your own hardware. Setup and operation take time and expertise.",
      },
      {
        title: "Cloud AI",
        strengths:
          "you want to start quickly, demand fluctuates widely, or you need especially capable AI.",
        limits:
          "Information leaves your environment. The provider sets prices, features, and terms.",
      },
    ],
    hybrid: {
      title: "Hybrid AI combines both",
      body: "In a hybrid setup, selected tasks stay on your own infrastructure while a cloud service handles others. This only works with clear rules: before you start, it must be settled which information may leave your environment and which may not.",
    },
  },

  applications: {
    label: "Applications",
    title: "What businesses can achieve with it.",
    lede: "Seven examples of individual solutions. Your processes and data show which one is worthwhile.",
    problemLabel: "The situation",
    processLabel: "With AI support",
    outcomeLabel: "Practical outcome",
    items: [
      {
        id: "documents",
        title: "Analyse documents",
        problem:
          "Contracts, reports, and quotes have to be read, even though only a few passages usually matter.",
        process:
          "The AI summarises content, sets documents side by side, and points to the relevant sections.",
        outcome:
          "You start with the passages that count and check them in the original.",
      },
      {
        id: "knowledge",
        title: "Search company knowledge",
        problem:
          "Answers sit in folders, minutes, and old projects. The people who know them get asked all the time.",
        process:
          "Employees ask a question in their own words. The AI searches approved documents and names the source.",
        outcome:
          "Existing knowledge can be found, even when the person responsible is away.",
      },
      {
        id: "email",
        title: "Process incoming emails",
        problem:
          "Enquiries, orders, and follow-up questions land in the same inbox and are sorted by hand.",
        process:
          "The AI recognises the request, assigns the message, and prepares a draft reply.",
        outcome:
          "The inbox is pre-sorted. A person still decides before anything is sent.",
      },
      {
        id: "extraction",
        title: "Extract structured information",
        problem:
          "Quantities, dates, and addresses are retyped from forms and PDF files.",
        process:
          "The AI reads out the details you need and puts them into a fixed structure. Rules flag what is missing or inconsistent.",
        outcome:
          "Running text becomes data you can check and use elsewhere.",
      },
      {
        id: "administration",
        title: "Automate administration",
        problem:
          "Filing, naming, following up, compiling: small steps repeat every week.",
        process:
          "A defined workflow connects your software. AI is used where text has to be understood or written.",
        outcome:
          "Routine work follows clear rules, and exceptions come to you.",
      },
      {
        id: "assistants",
        title: "Build your own AI assistants",
        problem:
          "General chat tools know neither your terminology nor your guidelines.",
        process:
          "An assistant is set up for one specific task, with your templates, rules, and selected documents.",
        outcome:
          "Your team gets support that fits the task and has clear limits.",
      },
      {
        id: "technical",
        title: "Analyse technical documentation",
        problem:
          "Data sheets, standards, and manuals are extensive, and the figure you need is somewhere in between.",
        process:
          "The AI finds values and requirements and compiles them with their source. Drawings and complex tables need a separate test.",
        outcome:
          "Specialists spend less time searching and more time on assessment.",
      },
    ],
  },

  hardware: {
    label: "Infrastructure",
    title: "What hardware does local AI need?",
    lede: "No single answer fits everyone. This overview helps you recognise your own starting point.",
    tasksLabel: "Possible tasks",
    noteLabel: "Keep in mind",
    steps: [
      {
        title: "Office computers and laptops",
        body: "Existing devices are suitable for gathering first experience.",
        tasks:
          "Summarise short texts, extract individual details, test ideas with sample data.",
        note: "Memory and speed set limits early on, especially alongside other software.",
      },
      {
        title: "Powerful workstations",
        body: "Computers with ample memory and a strong graphics unit give individuals more room.",
        tasks:
          "Work with longer documents, search files, use a personal assistant.",
        note: "They are not usually designed for several people at the same time.",
      },
      {
        title: "Dedicated local servers",
        body: "A dedicated server makes AI available on the network for a team or for automated processes.",
        tasks:
          "Shared knowledge search, continuous email processing, several applications side by side.",
        note: "An existing server is not automatically suitable. Operation and security are part of the planning.",
      },
    ],
    hybrid: {
      title: "Hybrid infrastructure",
      body: "Your own hardware carries the base load, and an external service supplements it for selected tasks.",
      tasks:
        "Move non-critical, compute-intensive tasks out while processing internal information locally.",
      note: "Data paths, responsibilities, and contracts must be settled first.",
    },
    factorsTitle: "What suitability depends on",
    factors: [
      {
        title: "Workload",
        body: "Sorting short texts demands less than comparing long documents.",
      },
      {
        title: "Concurrency",
        body: "What counts is how many requests arrive at once, not just team size.",
      },
      {
        title: "Available memory",
        body: "It largely determines which AI can run on a device at all.",
      },
      {
        title: "Document complexity",
        body: "Scans, tables, and drawings are more demanding than plain text.",
      },
      {
        title: "Expected speed",
        body: "An overnight analysis has different requirements from an instant answer.",
      },
    ],
  },

  assessment: {
    label: "Assessment",
    title: "Is local AI right for your business?",
    lede: "Six questions, one initial view. Find out which setup fits your answers and which Mainsches service could help next.",
    privacy:
      "The assessment runs entirely in your browser. Your answers are neither transmitted nor stored, and they are gone once you reload the page. Opening an enquiry only preselects the service — not your answers.",
    noScript:
      "The assessment requires JavaScript. You can also discuss your questions directly in a consultation.",
    noScriptCta: "Request consulting",
    progress: "Question {current} of {total}",
    multipleHint: "Select all that apply",
    singleHint: "Select one answer",
    exploringExclusiveHint:
      "“Exploring possibilities” clears other applications. You can change your selection at any time.",
    missing: "Please select at least one answer.",
    back: "Back",
    next: "Next",
    showResult: "Show result",
    questions: {
      applications: {
        step: "Applications",
        question: "What would you like to use AI for?",
        options: {
          documents: { label: "Document analysis" },
          knowledge: { label: "Internal knowledge search" },
          automation: { label: "Automation" },
          email: { label: "Email processing" },
          assistants: { label: "Individual AI assistants" },
          exploring: { label: "Exploring possibilities" },
        },
      },
      sensitivity: {
        step: "Data",
        question: "How sensitive is the information involved?",
        options: {
          public: {
            label: "Public information",
            hint: "For example website copy or product sheets",
          },
          internal: {
            label: "Internal business information",
            hint: "For example instructions or meeting notes",
          },
          confidential: {
            label: "Confidential customer and business data",
            hint: "For example contracts, quotes, or orders",
          },
          sensitive: {
            label: "Particularly sensitive information",
            hint: "For example health data or personnel files",
          },
        },
      },
      infrastructure: {
        step: "Infrastructure",
        question: "What hardware do you already have?",
        options: {
          office: { label: "Office computer or laptop" },
          powerful: {
            label: "Powerful computer",
            hint: "For example for graphics, CAD, or video",
          },
          server: { label: "Existing server" },
          unknown: { label: "I don’t know" },
        },
      },
      users: {
        step: "Users",
        question: "How many people will use the solution?",
        options: {
          one: { label: "One person" },
          few: { label: "2–5 people" },
          team: { label: "6–20 people" },
          many: { label: "More than 20 people" },
        },
      },
      priorities: {
        step: "Priorities",
        question: "What matters most to you?",
        options: {
          control: { label: "Control over data" },
          independence: { label: "Independence from external providers" },
          costs: { label: "Predictable costs" },
          performance: { label: "High performance" },
          automation: { label: "Individual automation" },
        },
      },
      aiStage: {
        step: "Stage",
        question: "How far along are you with AI?",
        options: {
          firstTime: { label: "We are just getting started with AI." },
          usingApps: { label: "We already use individual AI applications." },
          improveWorkflows: {
            label: "We want to improve existing workflows.",
          },
          customSolution: {
            label: "We need a custom-developed solution.",
          },
          ownInfrastructure: {
            label: "We want to run AI on our own infrastructure.",
          },
          training: {
            label:
              "We want to learn how to use AI or train our employees.",
          },
        },
      },
    },
    result: {
      label: "Your initial assessment",
      announcement: "Your result is ready: {result}",
      examplesTitle: "Relevant application examples",
      technicalTitle: "Technical direction",
      recommendationEyebrow: "Our recommendation",
      detailsShow: "Show technical details",
      detailsHide: "Hide technical details",
      detailsTitle: "Background and notes",
      disclaimer:
        "This view is based solely on your six answers. It is neither a binding hardware recommendation nor an opinion on security or legal requirements.",
      ctaNote:
        "Opening the enquiry does not send your answers. Describe your needs in your own words.",
      edit: "Change answers",
      restart: "Start again",
      headlines: {
        workstationStart:
          "Local AI at a single workstation could be a starting point for you.",
        sharedTryout:
          "With a small group, a limited first step is worth considering.",
        centralLocal:
          "A shared local environment fits your usage pattern.",
        workflowAutomation:
          "Your selected tasks point to structured AI support.",
        hybridSetup:
          "Mixed requirements may justify a combined approach.",
        feasibilityStep:
          "Clarity first, before planning infrastructure.",
        customSoftware:
          "Custom development is the closest match to your requirements.",
        integrationSetup:
          "Setup and integration on your infrastructure are in focus.",
        toolOrientation:
          "Guidance on tools and local use is the logical next step.",
        trainingCourse:
          "A practical AI introduction for your team is a good fit.",
      },
      summaries: {
        workstationStart:
          "You will likely use the solution yourself at your desk. Whether your current device is enough for an initial test needs checking with realistic examples — without a guarantee.",
        sharedTryout:
          "With two to five people, one workstation can serve as a limited entry point, for example a test with fictional examples. Concurrent use or shared data sources should be considered early.",
        centralLocal:
          "Several users or central documents suggest a shared local environment. That does not automatically require new hardware — capacity and access need review.",
        workflowAutomation:
          "You mentioned automation or email processing. A clearly scoped workflow is a sensible starting point to review automation potential together.",
        hybridSetup:
          "Public or less sensitive tasks and high compute needs may justify separate paths after explicit review. Confidential steps would remain local.",
        feasibilityStep:
          "Your use case or technology base is still open. A structured potential analysis maps tasks, data, and next steps.",
        customSoftware:
          "You need a custom-developed solution. Off-the-shelf tools alone are unlikely to be sufficient.",
        integration:
          "You want to run AI on your own infrastructure. We review devices, data sources, and a sensible test path with you.",
        consulting:
          "You want guidance on suitable tools, tasks, and existing technology — whether or not you already use individual AI apps.",
        training:
          "You want to learn how to use AI safely before larger projects begin. A starter course with practical relevance to your business can fit.",
      },
      serviceNames: {
        toolConsulting: "Local AI & tool consulting",
        localAiIntegration: "Local AI setup & integration",
        customAiDevelopment: "Custom AI software development",
        automation: "Automating recurring tasks",
        potentialAnalysis: "AI potential analysis",
        starterCourses: "AI starter courses for teams",
      },
      serviceCtas: {
        toolConsulting: "Request consultation",
        localAiIntegration: "Discuss setup",
        customAiDevelopment: "Discuss development",
        automation: "Discuss automation",
        potentialAnalysis: "Request analysis",
        starterCourses: "Request course",
      },
      serviceExplanations: {
        trainingExplicit:
          "You want to learn how to use AI or train staff — a structured starter course is the natural next step.",
        customExplicit:
          "Your requirements point to a custom-developed AI solution.",
        integrationExplicit:
          "You want to set up AI on your own infrastructure and connect it to existing workflows.",
        automationExplicit:
          "Your choices focus on recurring workflows or email — we support analysis and implementation there.",
        potentialExplicit:
          "Goals and technical basis are still open — a potential analysis structures next steps.",
        consultingUsingApps:
          "You already use individual AI tools and need orientation for further local use.",
        consultingGeneral:
          "You want consulting on suitable tasks, tools, and your existing technology.",
        learningGeneral:
          "The emphasis is on learning safely, not on a large project right away.",
      },
      secondaryServiceLabel: "Also relevant",
      hub: {
        name: "Mainsches Hub",
        description:
          "Local AI, business knowledge, and business processes in one shared system.",
        link: "Explore Mainsches Hub →",
      },
      directions: {
        workstation: {
          title: "Local AI on an individual workstation",
          body: "The AI runs on the computer of the person who uses it. The setup stays manageable, and you gain experience before deciding on further investment.",
        },
        dedicated: {
          title: "Dedicated local infrastructure",
          body: "A dedicated computer or server provides AI within the business. Access, capacity, and operation can be planned in one place, separate from individual workstations.",
        },
        hybrid: {
          title: "Hybrid infrastructure",
          body: "Some tasks run on your own hardware, while an external service can take on compute-intensive, non-critical ones. Which data takes which path is settled in advance.",
        },
        feasibility: {
          title: "Start with feasibility and infrastructure",
          body: "Before a setup can be recommended, a short review is needed: which task comes first, which data is involved, and what can your current technology handle?",
        },
      },
      conclusions: {
        exploringOnly:
          "You first want to find out what is possible. That does not take new infrastructure yet, but one concrete task that lets you test the benefit.",
        singleWorkstation:
          "One person will use the solution. A workstation can be a sensible starting point if task and device match.",
        evaluateShared:
          "A small group shares the solution. One workstation may suffice for personal or limited trials; shared access or many concurrent requests rather point to a central environment.",
        centralCapacity:
          "Several people use the same solution. Capacity, access, and concurrency should be planned from the start.",
        existingServerOption:
          "A server is available. It can be a basis if enough capacity is free — that is not guaranteed.",
        performanceNeedsHardware:
          "High performance on an ordinary office device is rarely realistic. Locally you usually need dedicated hardware or a central environment.",
        mixedWorkloads:
          "Different tasks may justify different environments: confidential steps locally, reviewed peak loads externally after explicit approval.",
        publicTeamHybrid:
          "A larger team works with less sensitive information. A combined setup can ease the start if data paths were reviewed first.",
      },
      useCases: {
        documents:
          "Summarise and compare documents and show important passages with their source.",
        knowledge:
          "Answer questions from approved internal documents and name the source.",
        automation:
          "Connect recurring steps between your software according to fixed rules.",
        email:
          "Assign incoming messages and prepare draft replies for approval.",
        assistants:
          "Set up an assistant for one clearly defined task, following your guidelines.",
        exploring:
          "Run a small test with fictional examples to find out where AI helps day to day.",
      },
      infrastructure: {
        office:
          "An office device can be enough for small tasks. Whether that applies to you only becomes clear in a test with realistic examples.",
        powerful:
          "A powerful computer is a good starting point but no guarantee. Memory, graphics unit, and the specific task are decisive.",
        server:
          "An existing server is not automatically designed for AI. Free capacity, memory, and its current duties need to be checked.",
        unknown:
          "The model, age, and memory of your devices are enough for a first classification. We can gather these details together.",
        concurrentUsers:
          "Even a few simultaneous requests can noticeably lengthen response times. Expected usage has to be assessed individually.",
        largeTeam:
          "A team of this size needs individual capacity planning: how many requests arrive at once, and what waiting time is acceptable?",
        documentLoad:
          "The length and structure of your documents strongly influence requirements. Scans and nested tables should be tested early.",
      },
      considerations: {
        confidentialData: {
          title: "Confidential data",
          body: "Permissions, access control, security, and data flows must be settled before use. Local processing alone is not enough.",
        },
        sensitiveData: {
          title: "Particularly sensitive data",
          body: "Clarify permissions, access control, security, and every data flow before using real data. Legal requirements should be assessed by qualified professionals.",
        },
        performanceVsConfidentiality: {
          title: "Performance and confidentiality",
          body: "These goals can conflict: the most capable AI often runs with external providers. We give confidentiality more weight and therefore do not suggest an external service. More performance then means more hardware of your own.",
        },
        performanceVsIndependence: {
          title: "Performance and independence",
          body: "Avoiding external providers means supplying the computing power yourself. The recommendation follows your wish for independence, so peak performance may be limited.",
        },
        performanceVsControl: {
          title: "Performance and data control",
          body: "External services could offer more performance but would process internal information. The recommendation gives control more weight.",
        },
        externalServices: {
          title: "Using external services",
          body: "Which information may go to an external service must be explicitly assessed and decided beforehand. If in doubt, it stays local.",
        },
        control: {
          title: "Control over data",
          body: "Control comes from clear rules: who may see what, what is retained, and who is responsible?",
        },
        independence: {
          title: "Remaining dependencies",
          body: "A local solution needs updates, spare parts, and support as well. It pays to plan for them from the start.",
        },
        costs: {
          title: "Predictable costs",
          body: "Beyond the purchase, setup, power, maintenance, and further development count. Whether it pays off depends on actual use.",
        },
        automation: {
          title: "Limits of automation",
          body: "Decide which steps may run on their own and where a person approves. The interfaces of your software need checking too.",
        },
        email: {
          title: "Email remains a connected service",
          body: "The analysis can take place locally. The messages themselves still travel through your email provider.",
        },
        resultQuality: {
          title: "Quality of results",
          body: "AI can sound convincing and still be wrong. Important results need to be checked by people.",
        },
      },
      nextSteps: {
        inventory:
          "Gather the key details of your devices. In a first consultation, we work out what is possible with them.",
        findUseCase:
          "Write down one task that costs you time every week. A consultation can quickly show whether AI can help with it.",
        testOnDevice:
          "Pick a single task and test it with fictional examples on the intended device. We help with the setup and the evaluation.",
        clarifyProtection:
          "Note which data is involved and who should have access. On that basis, we plan the setup and a test, initially without real data.",
        planCapacity:
          "Estimate how often and by how many people the solution will be used at once. From that, we derive the requirements with you and plan a test.",
        separateData:
          "Divide your tasks into two groups: those that must stay local and those that may run externally after an assessment. We support you with that.",
      },
    },
  },

  expertise: {
    label: "Mainsches",
    title: "From the first question to a working solution.",
    lede: "Mainsches is a Swiss software and AI company focused on local AI. You can bring us in for a single step or for the whole project.",
    services: [
      {
        title: "Consulting and potential analysis",
        body: "We look at your processes, data, and devices and tell you where AI is worthwhile and where it is not.",
      },
      {
        title: "Setup and configuration",
        body: "We install the right environment on your hardware, tune it to the task, and test it with examples.",
      },
      {
        title: "Individual development",
        body: "When off-the-shelf tools do not fit, we develop custom AI software, from the interface to the checking logic.",
      },
      {
        title: "Integration and automation",
        body: "We connect AI with your existing software and automate recurring tasks, with approvals in the right places.",
      },
    ],
    hub: {
      title: "What we advise on, we also build ourselves.",
      body: "With Mainsches Hub, we are building our own system that connects local AI with documents and business data. It is in development. What we learn there informs our consulting, and questions from practice sharpen the product. Individual projects are possible independently of the Hub.",
    },
    hubLink: "Get to know Mainsches Hub",
    servicesLink: "All consulting services",
    useCasesLink: "Mainsches Hub use cases",
  },

  faq: {
    label: "FAQ",
    title: "Common questions about local AI.",
    items: [
      {
        question: "What is local AI?",
        answer:
          "AI is called local when the computation happens on your own hardware rather than with an AI provider. To users, it can look like a familiar chat window or work invisibly inside existing software.",
      },
      {
        question: "Can AI work without the internet?",
        answer:
          "Yes, provided every required component is installed on the device. Setup and updates generally still need a connection, as do features that access email or online services.",
      },
      {
        question: "What hardware does local AI require?",
        answer:
          "It ranges from an existing laptop to a dedicated server. Memory and the graphics unit matter most. Rather than buying something too early, we recommend a test with typical examples from your daily work.",
      },
      {
        question: "Is local AI suitable for small businesses?",
        answer:
          "It can be, if a clearly defined task comes up regularly. Small businesses benefit from short decision paths but should plan who looks after the solution. For occasional, non-critical tasks, a cloud service is often simpler.",
      },
      {
        question: "What does a local AI solution cost?",
        answer:
          "Costs consist of consulting, setup, any hardware required, and ongoing operation. A test on an existing device takes far less effort than a team solution connected to several systems. We quote a price once the scope is clear.",
      },
      {
        question: "Does my data stay within the company?",
        answer:
          "AI processing can take place entirely on your devices. Whether data leaves the company in other ways depends on connected services, backups, remote access, and permissions. That is why every project should include an overview of all data flows.",
      },
      {
        question: "Can local AI complement existing software?",
        answer:
          "Often, yes. The software needs to offer an interface or be able to exchange files. For older or closed systems, we first clarify which connection is technically and contractually possible.",
      },
      {
        question: "Does Mainsches help with setup?",
        answer:
          "Yes. We support you from selection and installation through to integration with your processes. If you work with an internal team or an IT partner, we coordinate with them.",
      },
    ],
  },

  closing: {
    label: "Consulting",
    title: "Which task would you like to solve locally?",
    lede: "Tell us about your project. We will tell you openly whether local AI is the right way to go and suggest a concrete first step.",
    cta: "Request local AI consulting",
    assessmentLink: "Go to the assessment",
  },
};
