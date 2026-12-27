import type { Callout, KnowledgeCategory } from "@/lib/knowledge/config";
import type { Locale } from "./config";

/** Metadata for one page in one language. */
export interface PageMeta {
  title: string;
  description: string;
}

export interface ConsoleStep {
  label: string;
  text: string;
}

export interface ConsoleScenario {
  id: string;
  /** Chip label the user clicks. */
  chip: string;
  /** Exactly five steps; the first is the task, the last the result. */
  steps: ConsoleStep[];
  /** What the owner decides once the sequence has finished. */
  decision: string;
}

export interface FlowStep {
  id: string;
  name: string;
  what: string;
  why: string;
  benefit: string;
}

export interface UseCaseItem {
  id: string;
  title: string;
  summary: string;
  points: string[];
  planned?: boolean;
  plannedNote?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LegalCard {
  label: string;
  title: string;
  /** Paragraphs; rendered as separate <p> elements. */
  paragraphs: string[];
}

/**
 * Full translation contract. Both dictionaries must satisfy this interface,
 * which makes partially translated pages a compile-time error.
 */
export interface Dictionary {
  locale: Locale;

  common: {
    brand: string;
    skipToContent: string;
    languageLabel: string;
    menuOpen: string;
    menuClose: string;
    conceptDemo: string;
    inDevelopment: string;
    breadcrumbHome: string;
    externalLinkHint: string;
  };

  nav: {
    ariaPrimary: string;
    /** Product name: navigation group, breadcrumb, and footer link. */
    product: string;
    /** First link inside the product group. */
    productOverview: string;
    workflows: string;
    security: string;
    useCases: string;
    localAi: string;
    knowledge: string;
    services: string;
    pilot: string;
    homeAria: string;
  };

  footer: {
    tagline: string;
    navigate: string;
    company: string;
    legal: string;
    contact: string;
    impressum: string;
    privacy: string;
    /** Accessible name for the icon-only LinkedIn link. */
    linkedinAria: string;
    otherProductsTitle: string;
    copyright: string;
  };

  meta: {
    home: PageMeta;
    product: PageMeta;
    workflows: PageMeta;
    security: PageMeta;
    useCases: PageMeta;
    localAi: PageMeta;
    knowledge: PageMeta;
    services: PageMeta;
    pilot: PageMeta;
    legal: PageMeta;
    privacy: PageMeta;
  };

  home: {
    hero: {
      eyebrow: string;
      titlePre: string;
      titleGold: string;
      lede: string;
      ctaPrimary: string;
      ctaSecondary: string;
    };

    /** Homepage intelligence-core visual: local AI gathering business information. */
    heroDiagram: {
      documents: string;
      emails: string;
      knowledge: string;
      businessData: string;
      ariaLabel: string;
    };

    localAi: {
      label: string;
      title: string;
      lede: string;
      examples: { area: string; question: string; body: string }[];
      /** Contextual link to the dedicated local-AI page. */
      pageLink: string;
    };

    hub: {
      label: string;
      title: string;
      tagline: string;
      lede: string;
      statusNote: string;
      visionNote: string;
      productLink: string;
      pilotLink: string;
    };

    console: {
      windowTitle: string;
      scenarioGroupLabel: string;
      decisionLabel: string;
      statusRunning: string;
      replay: string;
      scenarios: ConsoleScenario[];
    };

    consulting: {
      label: string;
      title: string;
      lede: string;
      cta: string;
      allServicesLink: string;
    };

    otherProducts: {
      label: string;
      title: string;
      lede: string;
      mobileAppTag: string;
      webAppTag: string;
      mainschesAi: string;
      swipeSort: string;
      swipeSortCta: string;
      idRadar: string;
      idRadarCta: string;
    };

    faq: {
      label: string;
      title: string;
      items: FaqItem[];
    };
  };

  product: {
    heroLabel: string;
    heroTitle: string;
    heroLede: string;
    areasTitle: string;
    areas: { title: string; body: string }[];
    /** Contextual deep links from the building blocks to their detail pages. */
    workflowsLink: string;
    securityLink: string;
    principlesTitle: string;
    principles: { title: string; body: string }[];
    faq: FaqItem[];
    faqTitle: string;
    cta: string;
  };

  workflowsPage: {
    heroLabel: string;
    heroTitle: string;
    heroLede: string;
    /** Interactive six-step walk-through of one order. */
    flow: {
      label: string;
      title: string;
      lede: string;
      stepListLabel: string;
      whatLabel: string;
      whyLabel: string;
      benefitLabel: string;
      steps: FlowStep[];
    };
    examplesTitle: string;
    examplesLede: string;
    examples: { title: string; body: string; steps: string[] }[];
    cta: string;
    useCasesLink: string;
  };

  securityPage: {
    heroLabel: string;
    heroTitle: string;
    heroLede: string;
    principlesTitle: string;
    principles: { title: string; body: string }[];
    dataTitle: string;
    dataLede: string;
    dataPoints: { title: string; body: string }[];
    faqTitle: string;
    faq: FaqItem[];
    cta: string;
  };

  useCasesPage: {
    heroLabel: string;
    heroTitle: string;
    heroLede: string;
    /** Interactive switcher of the publicly presented use cases. */
    switcher: {
      tabsLabel: string;
      cases: UseCaseItem[];
    };
    productLink: string;
    cta: string;
  };

  servicesPage: {
    heroLabel: string;
    heroTitle: string;
    heroLede: string;
    offersTitle: string;
    priceOnRequest: string;
    offers: {
      id: string;
      number: string;
      title: string;
      purpose: string;
      points: string[];
      cta: string;
      /** Highlighted card; also the target of the home-page deep link. */
      featured?: boolean;
    }[];
    faqTitle: string;
    faq: FaqItem[];
    formTitle: string;
    formLede: string;
    dialogClose: string;
    form: {
      name: string;
      company: string;
      email: string;
      emailHint: string;
      phone: string;
      interest: string;
      interestPotentialAnalysis: string;
      interestToolConsulting: string;
      interestLocalAiIntegration: string;
      interestCustomAiDevelopment: string;
      interestStarterCourses: string;
      interestAutomation: string;
      interestAiWebsites: string;
      interestUnsure: string;
      message: string;
      submit: string;
      submitting: string;
      errorSummaryTitle: string;
      errors: {
        name: string;
        email: string;
        interest: string;
        message: string;
      };
      success: string;
      successDetail: string;
      notConfiguredTitle: string;
      notConfiguredBody: string;
      serverError: string;
      fallbackLabel: string;
      privacyNoticePre: string;
      privacyNoticeLinkLabel: string;
      privacyNoticePost: string;
    };
    pilotPanelTitle: string;
    pilotPanelLede: string;
    pilotPanelCta: string;
  };

  pilotPage: {
    heroLabel: string;
    heroTitle: string;
    heroLede: string;
    audiencesTitle: string;
    audiences: { title: string; body: string }[];
    formTitle: string;
    formLede: string;
    form: {
      name: string;
      email: string;
      emailHint: string;
      company: string;
      role: string;
      interest: string;
      interestPilot: string;
      interestPartner: string;
      interestInvestor: string;
      message: string;
      /** Visible note above the message field, linked via aria-describedby. */
      messageNote: string;
      consentPre: string;
      consentLinkLabel: string;
      consentPost: string;
      submit: string;
      submitting: string;
      errorSummaryTitle: string;
      errors: {
        name: string;
        email: string;
        company: string;
        role: string;
        interest: string;
        message: string;
        consent: string;
      };
      success: string;
      successDetail: string;
      notConfiguredTitle: string;
      notConfiguredBody: string;
      serverError: string;
      fallbackLabel: string;
      privacyNoticePre: string;
      privacyNoticeLinkLabel: string;
      privacyNoticePost: string;
    };
    faqTitle: string;
    faq: FaqItem[];
  };

  legalPage: {
    heroLabel: string;
    heroTitle: string;
    heroLede: string;
    cards: LegalCard[];
  };

  privacyPage: {
    heroLabel: string;
    heroTitle: string;
    heroLede: string;
    cards: LegalCard[];
  };

  knowledge: {
    label: string;
    titleLines: [string, string];
    lede: string;
    categories: Record<KnowledgeCategory, string>;
    /** Contains {minutes}. */
    readingTime: string;
    featured: string;
    latest: string;
    readArticle: string;
    searchLabel: string;
    searchPlaceholder: string;
    filterLabel: string;
    filterAll: string;
    resultOne: string;
    /** Contains {count}. */
    resultMany: string;
    noResults: string;
    reset: string;
    empty: string;
    article: {
      by: string;
      published: string;
      updated: string;
      keyFindings: string;
      contents: string;
      environment: string;
      testedOn: string;
      callouts: Record<Callout, string>;
      chartItem: string;
      higherIsBetter: string;
      lowerIsBetter: string;
      source: string;
      sources: string;
      accessed: string;
      notes: string;
      note: string;
      backToText: string;
      related: string;
      services: string;
      localAiLink: string;
      assessmentLink: string;
      share: string;
      copyLink: string;
      copied: string;
      copyFailed: string;
      shareNative: string;
      shareLinkedIn: string;
      discussLinkedIn: string;
      tableScrollHint: string;
    };
  };

  notFound: {
    code: string;
    title: string;
    body: string;
    cta: string;
  };
}
