import type { Dictionary } from "../types";

export const de = {
  locale: "de",

  common: {
    brand: "Mainsches",
    skipToContent: "Zum Inhalt springen",
    languageLabel: "Sprache",
    menuOpen: "Menü öffnen",
    menuClose: "Menü schliessen",
    conceptDemo: "Interaktive Demo · Beispieldaten",
    inDevelopment: "In Entwicklung",
    breadcrumbHome: "Startseite",
    externalLinkHint: "öffnet in neuem Tab",
  },

  nav: {
    ariaPrimary: "Hauptnavigation",
    product: "Mainsches Hub",
    productOverview: "Produktübersicht",
    workflows: "Workflows",
    security: "Sicherheit",
    useCases: "Anwendungsfälle",
    localAi: "Lokale KI",
    knowledge: "Wissen",
    services: "Angebot",
    pilot: "Pilotprogramm",
    homeAria: "Mainsches — Startseite",
  },

  footer: {
    tagline:
      "Mainsches berät Betriebe beim Einsatz lokaler KI und entwickelt dafür Mainsches Hub, ein eigenes System für kleine Betriebe.",
    navigate: "Navigation",
    company: "Unternehmen",
    legal: "Rechtliches",
    contact: "Kontakt",
    impressum: "Impressum",
    privacy: "Datenschutz",
    linkedinAria: "Mainsches auf LinkedIn – öffnet in neuem Tab",
    otherProductsTitle: "Weitere Produkte von Mainsches",
    copyright: "Mainsches, Schweiz. Alle Rechte vorbehalten.",
  },

  meta: {
    home: {
      title: "Mainsches – Lokale KI, Beratung und Mainsches Hub",
      description:
        "Die Zukunft der KI ist lokal. Mainsches berät Betriebe beim Einsatz lokaler KI auf eigener Hardware und entwickelt Mainsches Hub für kleine Betriebe.",
    },
    product: {
      title: "Mainsches Hub — lokale KI für kleine Betriebe",
      description:
        "Mainsches Hub verbindet lokale KI mit Ihren Unterlagen und Geschäftsdaten, etwa von der Bestellmail zum Auftragsentwurf. Die KI bereitet vor, Sie entscheiden.",
    },
    workflows: {
      title: "Von der Bestellmail zum Auftragsentwurf — Mainsches Hub",
      description:
        "Schritt für Schritt: wie Mainsches Hub eine Bestellung ausliest, die Angaben prüft und als Auftragsentwurf vorlegt. Die Übernahme bestätigen Sie selbst.",
    },
    security: {
      title: "Sicherheit und Datenwege — Mainsches Hub",
      description:
        "Wo die KI arbeitet, welche Wege Ihre Daten nehmen und wann Sie bestätigen: So ist Mainsches Hub aufgebaut, verständlich erklärt.",
    },
    useCases: {
      title: "Anwendungsfälle für lokale KI — Mainsches Hub",
      description:
        "Bestellungen vorbereiten, Unterlagen durchsuchen, Geschäftsdaten abfragen: Anwendungsfälle von Mainsches Hub für Selbstständige und kleine Betriebe.",
    },
    localAi: {
      title: "Lokale KI für Unternehmen: Beratung und Umsetzung | Mainsches",
      description:
        "Was lokale KI leistet, wo ihre Grenzen liegen und welche Hardware sie braucht. Mit Vergleich zur Cloud, Eignungscheck und Beratung durch Mainsches.",
    },
    knowledge: {
      title: "Wissen: Analysen und Benchmarks zu lokaler KI | Mainsches",
      description:
        "Eigene Benchmarks, technische Analysen und Erfahrungen von Mainsches aus der Entwicklung intelligenter Software und lokaler KI-Systeme.",
    },
    services: {
      title: "Angebot — lokale KI & Tool-Beratung | Mainsches",
      description:
        "Mainsches berät Betriebe und Teams zu lokaler KI und KI-Tools und bietet Potenzialanalysen, Einsteigerkurse, Automatisierung und KI-gestützte Webseiten.",
    },
    pilot: {
      title: "Pilotprogramm — Mainsches Hub mitgestalten",
      description:
        "Welcher Arbeitsschritt kostet Sie jede Woche Zeit? Melden Sie Ihr Interesse am Pilotprogramm von Mainsches Hub an. Für kleine Betriebe, Partner und Investoren.",
    },
    legal: {
      title: "Impressum — Mainsches",
      description:
        "Impressum und Betreiberangaben für mainsches.com, die Website von Mainsches Hub und Mainsches, Schweiz.",
    },
    privacy: {
      title: "Datenschutzerklärung — Mainsches",
      description:
        "Wie mainsches.com personenbezogene Daten verarbeitet: Websitebesuche, Anfrageformuläre, lokaler Eignungscheck, Hosting und Ihre Rechte.",
    },
  },

  home: {
    hero: {
      eyebrow: "Mainsches · Unsere Vision",
      titlePre: "Die Zukunft der KI ist",
      titleGold: "lokal.",
      lede: "Wir wollen, dass jedes Unternehmen KI auf der eigenen Hardware nutzen kann. Dafür entwickeln wir Mainsches Hub und beraten Sie beim Einsatz lokaler KI in Ihrem Betrieb.",
      ctaPrimary: "Mainsches Hub entdecken",
      ctaSecondary: "Beratung zu lokaler KI",
    },

    heroDiagram: {
      documents: "Unterlagen",
      emails: "E-Mails",
      knowledge: "Wissen",
      businessData: "Geschäftsdaten",
      ariaLabel:
        "Lokale KI im Zentrum: Unterlagen, E-Mails, Wissen und Geschäftsdaten aus dem Betrieb fliessen in ein lokales Intelligenzsystem. Die Kontrolle bleibt im Unternehmen.",
    },

    localAi: {
      label: "Lokale KI",
      title: "Was wird mit lokaler KI möglich?",
      lede: "Bei lokaler KI arbeitet das Sprachmodell auf einem Rechner oder Server in Ihrem Betrieb.",
      examples: [
        {
          area: "Wissen erhalten",
          question: "«Wie haben wir das beim letzten Auftrag gelöst?»",
          body: "Aus Projektberichten und Notizen lassen sich frühere Entscheidungen wiederfinden.",
        },
        {
          area: "Dokumente verstehen",
          question: "«Welche Toleranz steht im Datenblatt?»",
          body: "Eine Antwort mit Fundstelle hilft, die Angabe im Original nachzuprüfen.",
        },
        {
          area: "Arbeit vorbereiten",
          question: "«Was fehlt noch für die Offerte?»",
          body: "KI kann Angaben aus einer Anfrage ordnen und offene Punkte für eine Rückfrage sammeln.",
        },
      ],
      pageLink: "Lokale KI verständlich erklärt, mit Eignungscheck",
    },

    hub: {
      label: "Unser Produkt",
      title: "Mainsches Hub",
      tagline: "KI bereitet vor. Software prüft. Sie entscheiden.",
      lede: "Mit Mainsches Hub entwickeln wir ein System für Selbstständige und kleine Betriebe. Es verbindet lokale KI mit Ihren Unterlagen und Geschäftsdaten. Wie das im Alltag aussehen kann, zeigt die interaktive Demo.",
      statusNote:
        "Mainsches Hub ist in Entwicklung und noch nicht für den Einsatz mit echten Geschäftsdaten freigegeben.",
      visionNote:
        "Unser Ziel ist ein durchgängiger Ablauf von der ersten Anfrage bis zur Zahlung. Sie entscheiden, wann aus einem Vorschlag ein verbindlicher Auftrag wird.",
      productLink: "Mehr über Mainsches Hub",
      pilotLink: "Pilotinteresse anmelden",
    },

    console: {
      windowTitle: "Mainsches Hub",
      scenarioGroupLabel: "Beispiel wählen",
      decisionLabel: "Ihre Entscheidung",
      statusRunning: "läuft",
      replay: "Erneut abspielen",
      scenarios: [
        {
          id: "order",
          chip: "Bestellung vorbereiten",
          steps: [
            { label: "Aufgabe", text: "Bestellung vorbereiten" },
            { label: "Eingang", text: "Bestellung der Muster Haustechnik GmbH" },
            { label: "Positionen", text: "Drei Artikel mit Mengen erfasst" },
            {
              label: "Abgleich",
              text: "Kunde und Artikel mit den Stammdaten abgeglichen",
            },
            { label: "Ergebnis", text: "Auftragsentwurf bereit für Ihre Prüfung" },
          ],
          decision:
            "Sie prüfen die drei Positionen und übernehmen den Entwurf oder verwerfen ihn. Ohne Ihre Bestätigung entsteht kein Auftrag.",
        },
        {
          id: "documents",
          chip: "Unterlagen durchsuchen",
          steps: [
            { label: "Aufgabe", text: "Unterlagen durchsuchen" },
            {
              label: "Frage",
              text: "«Welche Zahlungsfrist gilt im Rahmenvertrag mit der Muster AG?»",
            },
            { label: "Quellen", text: "Rahmenvertrag und Nachtrag gefunden" },
            { label: "Fundstelle", text: "Rahmenvertrag, Seite 3, Abschnitt Zahlung" },
            { label: "Ergebnis", text: "«30 Tage netto», mit Fundstelle" },
          ],
          decision: "Sie öffnen die Fundstelle und prüfen die Angabe im Original.",
        },
        {
          id: "business-data",
          chip: "Geschäftsdaten abfragen",
          steps: [
            { label: "Aufgabe", text: "Geschäftsdaten abfragen" },
            {
              label: "Frage",
              text: "«Welche Aufträge der Muster AG sind noch offen?»",
            },
            { label: "Daten", text: "Kunden- und Auftragsdaten durchsucht" },
            { label: "Treffer", text: "Zwei offene Aufträge gefunden" },
            { label: "Ergebnis", text: "Übersicht mit Datum und Betrag" },
          ],
          decision: "Sie entscheiden, welchen Auftrag Sie zuerst nachfassen.",
        },
      ],
    },

    consulting: {
      label: "Angebot",
      title: "Wo lohnt sich lokale KI für Ihren Betrieb?",
      lede: "Beginnen wir mit einer Aufgabe, die Ihnen jede Woche Zeit kostet. Gemeinsam prüfen wir, welche Daten, Geräte und Werkzeuge dafür nötig sind und wie sich die Idee mit einem Beispiel testen lässt.",
      cta: "Zur Beratung für lokale KI",
      allServicesLink: "Alle Leistungen ansehen",
    },

    otherProducts: {
      label: "Weitere Produkte von Mainsches",
      title: "Weitere Produkte von Mainsches",
      lede: "Eigenständige Produkte von Mainsches — unabhängig von Mainsches Hub.",
      mobileAppTag: "Mobile App",
      webAppTag: "Web-App",
      mainschesAi:
        "Sketch to Image: Zeichnung hochladen, Prompt ergänzen, fertiges Bild erhalten.",
      swipeSort:
        "Schnelles Foto-Aufräumen: sortieren, behalten, löschen — per Swipe.",
      swipeSortCta: "Google Play",
      idRadar:
        "Zeigt, wie sichtbar Ihre Identität in öffentlichen Datenquellen ist.",
      idRadarCta: "idradar.ch",
    },

    faq: {
      label: "FAQ",
      title: "Häufige Fragen zum Einstieg.",
      items: [
        {
          question: "Was bedeutet lokale KI?",
          answer:
            "Bei lokaler KI arbeitet das Sprachmodell auf einem Rechner oder Server in Ihrem Betrieb. Ihre Texte und Unterlagen müssen dafür nicht an einen externen KI-Dienst gehen.",
        },
        {
          question: "Welche Aufgaben eignen sich für den Einstieg?",
          answer:
            "Gut geeignet sind wiederkehrende Aufgaben mit viel Text, etwa Unterlagen durchsuchen, Anfragen ordnen oder Bestellungen vorbereiten. Am besten beginnen wir mit einer Aufgabe, die Ihnen jede Woche Zeit kostet.",
        },
        {
          question: "Brauche ich dafür einen neuen Computer?",
          answer:
            "Nicht unbedingt. Ob Ihre Geräte genügen, hängt vom Modell, von der Textmenge und von der Aufgabe ab. Das prüfen wir gemeinsam an einem konkreten Beispiel.",
        },
        {
          question: "Was ist Mainsches Hub?",
          answer:
            "Mainsches Hub ist unser eigenes System für Selbstständige und kleine Betriebe. Es verbindet lokale KI mit Ihren Unterlagen und Geschäftsdaten. Den aktuellen Stand erklären wir auf der Produktseite.",
        },
        {
          question: "Kann ich mich unabhängig von Mainsches Hub beraten lassen?",
          answer:
            "Ja. Die Beratung zu lokaler KI, KI-Tools und Automatisierung setzt Mainsches Hub nicht voraus. Jede Leistung lässt sich einzeln anfragen.",
        },
      ],
    },
  },

  product: {
    heroLabel: "Mainsches Hub",
    heroTitle: "Mainsches Hub: lokale KI für den Alltag kleiner Betriebe.",
    heroLede:
      "Mit Mainsches Hub entwickeln wir ein System für Selbstständige und kleine Betriebe. Es verbindet lokale KI mit Ihren Unterlagen und Geschäftsdaten. Zum aktuellen Stand: Mainsches Hub läuft als Prototyp auf einem einzelnen Rechner, und wir zeigen ihn mit Beispieldaten. Für den Einsatz mit echten Geschäftsdaten ist er noch nicht freigegeben.",
    areasTitle: "Was Mainsches Hub zeigt",
    areas: [
      {
        title: "Von der Bestellmail zum Auftragsentwurf",
        body: "Eine Bestellung kommt per E-Mail an. Die lokale KI liest Kunde, Artikel und Mengen aus. Die Software prüft jede Angabe am Text und gleicht Kunden und Artikel mit Ihren Stammdaten ab. Den Auftragsentwurf prüfen Sie und entscheiden über die Übernahme.",
      },
      {
        title: "Fragen an Unterlagen",
        body: "Sie stellen eine Frage an Ihre Dokumente. Die Antwort nennt ihre Fundstelle, damit Sie die Angabe im Original nachprüfen können.",
      },
      {
        title: "Geschäftsdaten abfragen",
        body: "Kunden-, Artikel- und Auftragsdaten lassen sich direkt abfragen, statt Listen von Hand zu durchsuchen.",
      },
      {
        title: "Lokale KI, Ihre Modellwahl",
        body: "Das Sprachmodell läuft auf Ihrem eigenen Rechner. Welches Modell zum Einsatz kommt, wählen Sie selbst.",
      },
    ],
    workflowsLink: "Den Ablauf einer Bestellung ansehen",
    securityLink: "Datenwege und Sicherheit",
    principlesTitle: "Designprinzipien",
    principles: [
      {
        title: "Der Mensch entscheidet",
        body: "Die KI bereitet vor, die Software prüft, die Übernahme bestätigen Sie. Kein Entwurf wird stillschweigend zum Auftrag.",
      },
      {
        title: "Lokal als Grundlage",
        body: "Das Sprachmodell arbeitet auf Ihrem eigenen Rechner. Ob ein Modell für eine Aufgabe genügt, hängt von Modell, Textumfang und Hardware ab.",
      },
      {
        title: "Prüfen statt blind vertrauen",
        body: "Ausgelesene Angaben werden am Text geprüft, Antworten aus Dokumenten nennen ihre Fundstelle.",
      },
      {
        title: "Unser Zukunftsbild",
        body: "Langfristig soll Mainsches Hub eine Art «AI Operating System» für kleine Betriebe werden: ein durchgängiger Ablauf von der ersten Anfrage bis zur Zahlung. Das ist unser Ziel, keine heutige Funktion.",
      },
    ],
    faqTitle: "Produkt-FAQ",
    faq: [
      {
        question: "Ist Mainsches Hub ein Chatbot?",
        answer:
          "Nein. Ein Chat gehört zur Oberfläche, im Zentrum stehen aber konkrete Abläufe wie das Vorbereiten einer Bestellung. Die KI liest aus, die Software prüft, und Sie entscheiden.",
      },
      {
        question: "Welche KI-Modelle nutzt Mainsches Hub?",
        answer:
          "Mainsches Hub arbeitet mit lokalen Modellen, die Sie selbst auswählen. Nicht jedes Modell und nicht jeder Rechner eignet sich für jede Aufgabe.",
      },
      {
        question: "Wählt der Hub das Modell oder den Ablauf selbst?",
        answer:
          "Nein. Das Modell wählen Sie. Die Abläufe sind vorgegeben, etwa das Vorbereiten einer Bestellung; eigene Abläufe lassen sich im Hub nicht frei zusammenstellen.",
      },
      {
        question: "Kann ich Mainsches Hub schon mit echten Geschäftsdaten nutzen?",
        answer:
          "Noch nicht. Aktuell zeigen wir Mainsches Hub in Kennenlerngesprächen und Demos mit Beispieldaten. Ihr Interesse am Pilotprogramm können Sie bereits heute anmelden.",
      },
    ],
    cta: "Interesse anmelden",
  },

  workflowsPage: {
    heroLabel: "Workflows",
    heroTitle: "Von der Bestellmail zum Auftragsentwurf.",
    heroLede:
      "Am Beispiel einer Bestellung zeigen wir, wie Mainsches Hub arbeitet. Die Bestellung wird eingelesen und ausgelesen, die Software prüft die Angaben, und Sie entscheiden über die Übernahme.",
    flow: {
      label: "So läuft eine Bestellung",
      title: "Sechs Schritte bis zu Ihrer Entscheidung.",
      lede: "Wählen Sie einen Schritt und sehen Sie, was passiert, warum es so gelöst ist und was Sie davon haben.",
      stepListLabel: "Ablaufschritte",
      whatLabel: "Was passiert",
      whyLabel: "Warum so",
      benefitLabel: "Ihr Nutzen",
      steps: [
        {
          id: "input",
          name: "Eingang",
          what: "Eine Bestellung der Muster Haustechnik GmbH trifft per E-Mail ein und wird eingelesen.",
          why: "Bestellungen kommen dort an, wo Sie heute schon arbeiten: in Ihrem Postfach.",
          benefit: "Kein Weiterleiten oder Kopieren von Hand.",
        },
        {
          id: "intent",
          name: "Auslesen",
          what: "Die lokale KI liest Kunde, Artikel und Mengen aus der E-Mail aus.",
          why: "Das Sprachmodell arbeitet auf Ihrem eigenen Rechner, das Modell wählen Sie selbst.",
          benefit: "Kein Abtippen von Angaben aus der E-Mail.",
        },
        {
          id: "scope",
          name: "Belegprüfung",
          what: "Die Software prüft, ob jede ausgelesene Angabe im Text der Bestellung vorkommt.",
          why: "Ein Sprachmodell kann sich irren. Deshalb wird nachgeprüft, statt blind übernommen.",
          benefit: "Unbelegte Angaben fallen auf, bevor sie weiterverwendet werden.",
        },
        {
          id: "workflow",
          name: "Abgleich",
          what: "Kunde und Artikel werden mit den gespeicherten Stammdaten abgeglichen.",
          why: "Der Entwurf soll auf bekannte Einträge verweisen, nicht auf Vermutungen.",
          benefit: "Abweichungen sind auf einen Blick sichtbar.",
        },
        {
          id: "model",
          name: "Auftragsentwurf",
          what: "Aus den geprüften Angaben entsteht ein Auftragsentwurf.",
          why: "Ein Entwurf ist noch kein Auftrag.",
          benefit: "Alle Angaben und Prüfergebnisse an einem Ort.",
        },
        {
          id: "output",
          name: "Ihre Entscheidung",
          what: "Sie prüfen den Entwurf und entscheiden, ob er übernommen wird.",
          why: "Die letzte Entscheidung liegt beim Menschen, nicht bei der KI.",
          benefit: "Nichts wird ohne Ihre Bestätigung übernommen.",
        },
      ],
    },
    examplesTitle: "Drei Abläufe im Überblick",
    examplesLede: "Jeder Ablauf folgt demselben Prinzip: Die KI bereitet vor, die Software prüft, Sie entscheiden.",
    examples: [
      {
        title: "Bestellung vorbereiten",
        body: "Aus einer Bestellmail entsteht ein geprüfter Auftragsentwurf.",
        steps: [
          "Eingang: Bestellmail",
          "KI: lokales Modell liest aus",
          "Prüfung: Textbelege, Kunden, Artikel",
          "Ergebnis: Entwurf zur Freigabe",
        ],
      },
      {
        title: "Unterlagen durchsuchen",
        body: "Fragen an Dokumente mit Textebene, beantwortet mit Fundstelle.",
        steps: [
          "Eingang: Ihre Frage",
          "Quelle: Ihre Unterlagen",
          "KI: lokales Modell",
          "Ergebnis: Antwort mit Fundstelle",
        ],
      },
      {
        title: "Geschäftsdaten abfragen",
        body: "Kunden-, Artikel- und Auftragsdaten direkt abfragen.",
        steps: [
          "Eingang: Ihre Frage",
          "Daten: gespeicherte Geschäftsdaten",
          "KI: lokales Modell",
          "Ergebnis: Übersicht zum Nachprüfen",
        ],
      },
    ],
    cta: "Ihren Ablauf besprechen",
    useCasesLink: "Anwendungsfälle ansehen",
  },

  securityPage: {
    heroLabel: "Sicherheit",
    heroTitle: "Wo Ihre Daten unterwegs sind.",
    heroLede:
      "Mainsches Hub nutzt lokale KI und prüft Ergebnisse, bevor Sie etwas übernehmen. Hier erklären wir, welche Wege Ihre Daten nehmen und wo Sie entscheiden.",
    principlesTitle: "Grundsätze",
    principles: [
      {
        title: "Lokales Sprachmodell",
        body: "Die KI-Verarbeitung läuft mit einem Sprachmodell auf Ihrem eigenen Rechner.",
      },
      {
        title: "Modellwahl bei Ihnen",
        body: "Welches Modell eingesetzt wird, entscheiden Sie.",
      },
      {
        title: "Prüfung vor Übernahme",
        body: "Ausgelesene Angaben werden an Textbelegen geprüft. Der Auftragsentwurf wird erst nach Ihrer Bestätigung übernommen.",
      },
      {
        title: "Fundstellen zur Kontrolle",
        body: "Antworten aus Dokumenten nennen ihre Fundstelle. So sehen Sie, worauf sich die KI stützt, und prüfen die Angabe im Original.",
      },
      {
        title: "Ihre Einrichtung zählt mit",
        body: "Wie gut Daten geschützt sind, hängt auch von Rechner, Netzwerk und Zugängen in Ihrem Betrieb ab. Diese Punkte besprechen wir gemeinsam.",
      },
    ],
    dataTitle: "Die Datenwege einer Bestellung",
    dataLede:
      "Lokal heisst: Die KI arbeitet in Ihrem Betrieb. Verbundene Dienste wie Ihr Mailanbieter arbeiten weiter wie bisher.",
    dataPoints: [
      {
        title: "Eingang über Ihren Mailanbieter",
        body: "Bestellungen kommen wie gewohnt per E-Mail über den Server Ihres Mailanbieters. Dieser Weg ändert sich durch lokale KI nicht.",
      },
      {
        title: "Auslesen auf Ihrem Rechner",
        body: "Das Sprachmodell liest die Bestellung auf Ihrem eigenen Rechner aus. Für diesen Schritt geht der Text nicht an einen externen KI-Dienst.",
      },
      {
        title: "Entscheidung bei Ihnen",
        body: "Erst Ihre Bestätigung macht aus dem Entwurf einen Auftrag.",
      },
    ],
    faqTitle: "Sicherheits-FAQ",
    faq: [
      {
        question: "Müssen meine Daten in die Cloud?",
        answer:
          "Für die KI-Verarbeitung nicht: Das Sprachmodell läuft auf Ihrem eigenen Rechner. E-Mails laufen aber wie üblich über den Server Ihres Mailanbieters.",
      },
      {
        question: "Kann ich nachvollziehen, woher eine Antwort stammt?",
        answer:
          "Bei Fragen an Dokumente nennt die Antwort ihre Fundstelle. So prüfen Sie die Angabe direkt im Original.",
      },
      {
        question: "Läuft dann alles lokal?",
        answer:
          "Nein. Lokal ist die KI-Verarbeitung. Dienste, mit denen Mainsches Hub verbunden ist, etwa Ihr Mailanbieter, laufen dort, wo sie heute schon laufen.",
      },
    ],
    cta: "Ihre Anforderungen besprechen",
  },

  useCasesPage: {
    heroLabel: "Anwendungsfälle",
    heroTitle: "Wo Mainsches Hub im Alltag ansetzt.",
    heroLede:
      "Drei Beispiele zeigen, wie Mainsches Hub Bestellungen vorbereitet, Unterlagen durchsucht und Geschäftsdaten abfragt. Die Demo verwendet fiktive Daten.",
    switcher: {
      tabsLabel: "Anwendungsfall wählen",
      cases: [
        {
          id: "orders",
          title: "Bestellungen vorbereiten",
          summary:
            "Eine Bestellmail wird eingelesen, ausgelesen und geprüft. Am Ende steht ein Auftragsentwurf, über dessen Übernahme Sie entscheiden.",
          points: [
            "Eingang per E-Mail",
            "Belegprüfung und Abgleich von Kunden und Artikeln",
            "Übernahme erst nach Ihrer Bestätigung",
          ],
        },
        {
          id: "documents",
          title: "Fragen an Dokumente",
          summary:
            "Stellen Sie Fragen an eigene Unterlagen. Die Antwort nennt ihre Fundstelle, damit Sie im Original nachprüfen können.",
          points: [
            "Für Dokumente mit Textebene",
            "Fundstelle zu jeder Antwort",
            "Fundstellen erleichtern die Kontrolle, ersetzen sie aber nicht",
          ],
        },
        {
          id: "business-data",
          title: "Geschäftsdaten abfragen",
          summary:
            "Gespeicherte Kunden-, Artikel- und Auftragsdaten direkt abfragen, statt Listen von Hand zu durchsuchen.",
          points: [
            "Antworten aus den eigenen Geschäftsdaten",
            "Lokales Sprachmodell auf Ihrem Rechner",
            "Ergebnisse zum Nachprüfen",
          ],
        },
      ],
    },
    productLink: "Zur Produktübersicht",
    cta: "Ihren Ablauf besprechen",
  },

  servicesPage: {
    heroLabel: "Angebot",
    heroTitle: "KI praktisch und sinnvoll im Unternehmen einsetzen.",
    heroLede:
      "Mainsches unterstützt Betriebe und Teams dabei, passende KI-Anwendungen zu erkennen, geeignete Werkzeuge auszuwählen und konkrete Lösungen umzusetzen. Ein Schwerpunkt ist lokale KI auf eigenen Geräten. Für eine Beratung brauchen Sie Mainsches Hub nicht.",
    offersTitle: "Leistungen",
    priceOnRequest: "Preis auf Anfrage",
    offers: [
      {
        id: "toolConsulting",
        number: "01",
        title: "Lokale KI & Tool-Beratung",
        purpose:
          "Welche Aufgaben kann KI auf Ihren eigenen Geräten übernehmen? Wir prüfen mit Ihnen, was für Ihren Betrieb sinnvoll ist und wo die Grenzen liegen. Auch die Auswahl allgemeiner KI-Tools und der Vergleich mit Cloud-Alternativen gehören dazu.",
        points: [
          "einen konkreten Arbeitsablauf auswählen, etwa das Auslesen einer Bestellung",
          "vorhandene Hardware, geeignete Modelle und externe Dienste einordnen",
          "einen Test mit fiktiven Beispielen und messbaren Erfolgskriterien planen",
          "passende Tools auswählen und mit Cloud-Alternativen vergleichen",
        ],
        cta: "Anfrage stellen",
        featured: true,
      },
      {
        id: "localAiIntegration",
        number: "02",
        title: "Lokale KI – Einrichtung & Integration",
        purpose:
          "Wir richten lokale KI auf Ihrer bestehenden oder neu geplanten Infrastruktur ein und integrieren sie in Ihre Arbeitsumgebung.",
        points: [
          "Prüfung der vorhandenen Hardware und Infrastruktur",
          "Einrichtung und Konfiguration lokaler KI",
          "Anbindung geeigneter Dokumente und Datenquellen",
          "Einführung, Funktionstests und Übergabe",
        ],
        cta: "Anfrage stellen",
      },
      {
        id: "customAiDevelopment",
        number: "03",
        title: "Individuelle KI-Softwareentwicklung",
        purpose:
          "Wir entwickeln individuelle Softwarelösungen, die künstliche Intelligenz mit Ihren bestehenden Geschäftsprozessen und Anforderungen verbinden.",
        points: [
          "Entwicklung individueller KI-Assistenten",
          "Intelligente Dokumentenverarbeitung",
          "Integration bestehender Anwendungen und Datenquellen",
          "Entwicklung massgeschneiderter Benutzeroberflächen und Geschäftslogik",
        ],
        cta: "Anfrage stellen",
      },
      {
        id: "automation",
        number: "04",
        title: "Automatisierung wiederkehrender Aufgaben",
        purpose:
          "Manuelle und wiederkehrende Tätigkeiten strukturieren, vereinfachen oder automatisieren — mit passenden Werkzeugen.",
        points: [
          "wiederkehrende Aufgaben identifizieren",
          "geeignete Automatisierungen entwickeln",
          "Beispiel: Social-Media-Automation bei wiederkehrenden Posts",
        ],
        cta: "Anfrage stellen",
      },
      {
        id: "potentialAnalysis",
        number: "05",
        title: "KI-Potenzialanalyse",
        purpose:
          "Analysieren, wo KI im Unternehmen sinnvoll eingesetzt werden kann und welche Aufgaben oder Prozesse konkretes Potenzial haben.",
        points: [
          "bestehende Arbeitsabläufe analysieren",
          "sinnvolle KI-Anwendungsfälle identifizieren",
          "konkrete nächste Schritte priorisieren",
        ],
        cta: "Anfrage stellen",
      },
      {
        id: "starterCourses",
        number: "06",
        title: "KI-Einsteigerkurse für Unternehmen",
        purpose:
          "Praxisnaher Einstieg für Mitarbeitende und Teams, die KI sicher und sinnvoll in den Arbeitsalltag integrieren möchten.",
        points: [
          "sinnvoll mit KI arbeiten",
          "Prompting und Arbeit mit Dateien",
          "Datenschutz, Grenzen und Best Practices",
        ],
        cta: "Anfrage stellen",
      },
      {
        id: "aiWebsites",
        number: "07",
        title: "KI-gestützte Webseiten",
        purpose:
          "Moderne Unternehmens-, Projekt- und Landingpages planen und umsetzen — mit gezielter KI-Unterstützung bei Konzeption, Inhalten und Technik.",
        points: [
          "Konzeption und Seitenstruktur",
          "Inhalte und Design",
          "technische Umsetzung und Deployment",
        ],
        cta: "Anfrage stellen",
      },
    ],
    formTitle: "Anfrage stellen",
    formLede:
      "Beschreiben Sie kurz Ihr Anliegen. Wir melden uns unverbindlich bei Ihnen.",
    dialogClose: "Dialog schliessen",
    form: {
      name: "Name *",
      company: "Unternehmen",
      email: "E-Mail *",
      emailHint: "Wir antworten an diese Adresse.",
      phone: "Telefonnummer",
      interest: "Interesse *",
      interestPotentialAnalysis: "KI-Potenzialanalyse",
      interestToolConsulting: "Lokale KI & Tool-Beratung",
      interestLocalAiIntegration: "Lokale KI – Einrichtung & Integration",
      interestCustomAiDevelopment: "Individuelle KI-Softwareentwicklung",
      interestStarterCourses: "KI-Einsteigerkurse für Unternehmen",
      interestAutomation: "Automatisierung wiederkehrender Aufgaben",
      interestAiWebsites: "KI-gestützte Webseite",
      interestUnsure: "Noch unsicher / Beratung gewünscht",
      message: "Was möchten Sie verbessern oder umsetzen? *",
      submit: "Unverbindlich anfragen",
      submitting: "Wird gesendet …",
      errorSummaryTitle: "Bitte prüfen Sie die markierten Felder",
      errors: {
        name: "Bitte geben Sie Ihren Namen an.",
        email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
        interest: "Bitte wählen Sie eine Leistung oder «Noch unsicher».",
        message: "Bitte beschreiben Sie Ihr Anliegen (mindestens 10 Zeichen).",
      },
      success: "Vielen Dank für Ihre Anfrage",
      successDetail:
        "Wir haben Ihre Nachricht erhalten und melden uns in Kürze bei Ihnen.",
      notConfiguredTitle: "Formular derzeit nicht verfügbar",
      notConfiguredBody:
        "Der Versand ist auf dieser Umgebung nicht eingerichtet. Schreiben Sie uns direkt per E-Mail.",
      serverError:
        "Beim Senden ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut oder schreiben Sie uns direkt.",
      fallbackLabel: "E-Mail senden",
      privacyNoticePre:
        "Informationen zur Verarbeitung Ihrer Angaben finden Sie in unserer ",
      privacyNoticeLinkLabel: "Datenschutzerklärung",
      privacyNoticePost: ".",
    },
    faqTitle: "Fragen zur lokalen KI",
    faq: [
      {
        question: "Reicht mein vorhandener Computer für lokale KI?",
        answer:
          "Das hängt vom Modell, von der Länge der Texte und von der Aufgabe ab. Eine pauschale Mindestanforderung gibt es nicht. In der Beratung prüfen wir Ihre Geräte an einem konkreten Beispiel.",
      },
      {
        question: "Wann ist eine Cloud-Lösung sinnvoll?",
        answer:
          "Etwa wenn eine Aufgabe mehr Rechenleistung braucht, als Ihre Geräte bieten, oder wenn keine vertraulichen Daten betroffen sind. Wir vergleichen beide Wege nach Aufwand, Kosten und Datenschutz.",
      },
      {
        question: "Wie können wir einen Anwendungsfall ohne vertrauliche Daten testen?",
        answer:
          "Wir erstellen gemeinsam fiktive Beispiele, die Ihrem Ablauf ähneln, zum Beispiel eine erfundene Bestellung. Vorab legen wir fest, woran wir den Erfolg messen.",
      },
    ],
    pilotPanelTitle: "Interesse an Mainsches Hub?",
    pilotPanelLede:
      "Unabhängig von einer Beratung können Sie Ihr Interesse am Pilotprogramm von Mainsches Hub anmelden. Heute beginnt das mit einem Kennenlerngespräch.",
    pilotPanelCta: "Interesse anmelden",
  },

  pilotPage: {
    heroLabel: "Pilotprogramm",
    heroTitle: "Gestalten Sie Mainsches Hub mit.",
    heroLede:
      "Welcher Arbeitsschritt kostet Sie jede Woche Zeit? Beschreiben Sie uns den Ablauf und melden Sie Ihr Interesse am Pilotprogramm an.",
    audiencesTitle: "Wen wir ansprechen",
    audiences: [
      {
        title: "Selbstständige & kleine Betriebe",
        body: "Besonders aus Handwerk und technischen Dienstleistungen, mit wiederkehrenden Abläufen wie Bestellungen oder Unterlagen. Im Gespräch klären wir, ob sich Ihr Ablauf für das Pilotprogramm eignet.",
      },
      {
        title: "Strategische Partner",
        body: "Integratoren, Beratungen und Anbieter, die lokale KI für kleine Betriebe mit uns weiterdenken möchten.",
      },
      {
        title: "Investoren",
        body: "Gespräche über eine Beteiligung an der Entwicklung von Mainsches Hub, einem Schweizer Ansatz für lokale KI in kleinen Betrieben.",
      },
    ],
    formTitle: "Interesse anmelden",
    formLede:
      "Aktuell bieten wir Kennenlerngespräche und Demos mit Beispieldaten an. Ein Einsatz mit echten Geschäftsdaten ist noch nicht möglich.",
    form: {
      name: "Name",
      email: "Geschäftliche E-Mail",
      emailHint: "Wir verwenden diese Adresse nur zur Beantwortung Ihrer Anfrage.",
      company: "Unternehmen",
      role: "Rolle",
      interest: "Mein Interesse",
      interestPilot: "Pilotprogramm",
      interestPartner: "Partnerschaft",
      interestInvestor: "Investment",
      message: "Ihr Ablauf in groben Zügen",
      messageNote:
        "Bitte geben Sie hier keine Kundendaten oder vertraulichen Geschäftsinformationen ein.",
      consentPre: "Ich habe die ",
      consentLinkLabel: "Datenschutzerklärung",
      consentPost:
        " gelesen und bin mit der Verarbeitung meiner Daten zur Bearbeitung dieser Anfrage einverstanden.",
      submit: "Interesse anmelden",
      submitting: "Wird gesendet…",
      errorSummaryTitle: "Bitte prüfen Sie folgende Felder:",
      errors: {
        name: "Bitte geben Sie Ihren Namen ein (mindestens 2 Zeichen).",
        email: "Bitte geben Sie eine gültige geschäftliche E-Mail-Adresse ein.",
        company: "Bitte geben Sie Ihr Unternehmen an.",
        role: "Bitte geben Sie Ihre Rolle an.",
        interest: "Bitte wählen Sie, wofür Sie sich interessieren.",
        message: "Bitte beschreiben Sie Ihren Ablauf kurz (mindestens 10 Zeichen).",
        consent:
          "Bitte stimmen Sie der Datenschutzerklärung zu, damit wir Ihre Anfrage bearbeiten dürfen.",
      },
      success: "Ihr Interesse ist angemeldet.",
      successDetail:
        "Vielen Dank. Wir melden uns persönlich, um ein Kennenlerngespräch zu vereinbaren. Ein Zugang zu Mainsches Hub ist damit noch nicht verbunden.",
      privacyNoticePre:
        "Informationen zur Verarbeitung Ihrer Angaben finden Sie in unserer ",
      privacyNoticeLinkLabel: "Datenschutzerklärung",
      privacyNoticePost: ".",
      notConfiguredTitle: "Senden ist derzeit nicht verfügbar",
      notConfiguredBody:
        "Das Formular-Backend ist in dieser Umgebung nicht konfiguriert. Ihre Nachricht wurde nicht gesendet — schreiben Sie uns bitte direkt:",
      serverError:
        "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt:",
      fallbackLabel: "Direkt per E-Mail schreiben",
    },
    faqTitle: "Pilot-FAQ",
    faq: [
      {
        question: "Was passiert nach der Anmeldung?",
        answer:
          "Wir lesen Ihre Angaben persönlich und antworten per E-Mail. Passt es, vereinbaren wir ein unverbindliches Kennenlerngespräch. Ein Zugang zu Mainsches Hub ist mit der Anmeldung nicht verbunden.",
      },
      {
        question: "Welche Angaben soll ich zum Erstgespräch machen?",
        answer:
          "Beschreiben Sie den Arbeitsschritt, der Ihnen heute Zeit kostet, und wie er ungefähr abläuft. Kundendaten oder vertrauliche Unterlagen brauchen wir dafür nicht, für Beispiele verwenden wir fiktive Daten.",
      },
      {
        question: "Wann kann ich mit einem Pilotbetrieb beginnen?",
        answer:
          "Einen Starttermin gibt es noch nicht. Zuerst muss Mainsches Hub für den Einsatz mit echten Geschäftsdaten bereit sein. Bis dahin zeigen wir die Abläufe in Demos mit Beispieldaten.",
      },
    ],
  },

  legalPage: {
    heroLabel: "Impressum",
    heroTitle: "Impressum",
    heroLede:
      "Diese Website informiert über Mainsches, Mainsches Hub und weitere Softwareprodukte. Ein direkter Online-Verkauf findet nicht statt.",
    cards: [
      {
        label: "Betreiber der Website",
        title: "Mainsches",
        paragraphs: [
          "Betreiber: Angelo S.",
          "Sitz: Schweiz",
          "Kontakt: contact@mainsches.com",
        ],
      },
      {
        label: "Aktueller Umfang der Website",
        title: "Informationswebsite",
        paragraphs: [
          "mainsches.com stellt Softwareprodukte, Konzepte und allgemeine Informationen über Mainsches vor — insbesondere Mainsches Hub. Über diese Website werden derzeit keine Produkte oder kostenpflichtigen Dienstleistungen direkt verkauft; verbindliche Online-Bestellungen sind hier nicht möglich.",
        ],
      },
      {
        label: "Verantwortlich für den Inhalt",
        title: "Inhaltliche Verantwortung",
        paragraphs: ["Verantwortlich für den Inhalt dieser Website:", "Angelo S., Mainsches"],
      },
      {
        label: "Postanschrift",
        title: "Hinweis zur Adresse",
        paragraphs: [
          "Eine öffentliche Korrespondenzadresse wird auf dieser Website derzeit nicht veröffentlicht.",
        ],
      },
    ],
  },

  privacyPage: {
    heroLabel: "Datenschutz",
    heroTitle: "Datenschutzerklärung",
    heroLede:
      "Diese Datenschutzerklärung beschreibt, wie mainsches.com personenbezogene Daten verarbeitet, wenn Sie die Website besuchen, Anfragen stellen oder den lokalen Eignungscheck auf der Seite «Lokale KI» nutzen.",
    cards: [
      {
        label: "Verantwortliche Stelle",
        title: "Verantwortlich",
        paragraphs: ["Mainsches, Schweiz.", "Kontakt: contact@mainsches.com"],
      },
      {
        label: "Websitebesuche",
        title: "Technische Verarbeitung",
        paragraphs: [
          "Beim Besuch dieser Website können technische Verbindungsdaten verarbeitet werden, um die Seite sicher und zuverlässig auszuliefern. Dazu können IP-bezogene Anfragedaten, Browser-Informationen, Geräteinformationen und Betriebs-Logs gehören, die für Betrieb und Sicherheit technisch notwendig sind. Diese Verarbeitung erfolgt über die Hosting-Infrastruktur; Details hängen von der jeweiligen Konfiguration ab.",
        ],
      },
      {
        label: "Pilotprogramm",
        title: "Anfragen zum Pilotprogramm",
        paragraphs: [
          "Wenn Sie das Pilotprogramm-Formular nutzen, können die übermittelten Daten Ihren Namen, Ihre E-Mail-Adresse, Ihr Unternehmen, Ihre Rolle, Ihr Interesse (Pilot, Partner oder Investition) sowie den Nachrichteninhalt umfassen.",
          "Diese Angaben werden verarbeitet, um Ihre Anfrage zu bearbeiten, Ihnen zu antworten und das Formular vor Spam und Missbrauch zu schützen.",
        ],
      },
      {
        label: "Angebotsanfragen",
        title: "Anfragen zu Beratungsleistungen",
        paragraphs: [
          "Wenn Sie das Angebots- oder Kontaktformular nutzen (auch im Dialog auf der Angebotsseite), können die Daten Ihren Namen, Ihre E-Mail-Adresse, optional Ihr Unternehmen, optional Ihre Telefonnummer, die gewählte Leistung, die Sprachversion des Formulars sowie den Nachrichteninhalt umfassen.",
          "Diese Angaben werden verarbeitet, um Ihre Anfrage zu bearbeiten, Ihnen zu antworten und das Formular vor Spam und Missbrauch zu schützen.",
        ],
      },
      {
        label: "Eignungscheck",
        title: "Lokaler Eignungscheck (Lokale KI)",
        paragraphs: [
          "Auf der Seite «Lokale KI» können Sie einen Eignungscheck mit Fragen durchführen. Ihre Antworten werden ausschliesslich lokal im Speicher Ihres Browsers verarbeitet. Sie werden nicht automatisch an Server übermittelt und nicht dauerhaft gespeichert.",
          "Wenn Sie anschliessend eine Beratung anfragen, können Sie das gewählte Ergebnis als vorausgewählte Leistung im Angebotsformular übernehmen. Es wird erst eine Übermittlung ausgelöst, wenn Sie das Formular bewusst absenden.",
        ],
      },
      {
        label: "E-Mail-Versand",
        title: "Weiterleitung per E-Mail",
        paragraphs: [
          "Inhalt und Kontaktdaten aus abgesendeten Formularen werden per E-Mail an die bei Mainsches hinterlegte Empfangsadresse weitergeleitet (technisch per SMTP, konfiguriert über Umgebungsvariablen des Hostings). Als Absenderadresse der Benachrichtigung wird die konfigurierte SMTP-Adresse verwendet; für Antworten wird die von Ihnen angegebene E-Mail-Adresse als Reply-To gesetzt.",
        ],
      },
      {
        label: "Spam-Schutz und Sicherheit",
        title: "Schutz der Formulare",
        paragraphs: [
          "Beide Anfrageformulare nutzen Schutzmassnahmen wie versteckte Felder (Honeypot), Zeitprüfungen und eine anfragebezogene Begrenzung der Absendungen (pro IP-Adresse im jeweiligen Serverprozess), um Missbrauch zu erkennen und den Betrieb abzusichern.",
        ],
      },
      {
        label: "Analyse",
        title: "Website-Analyse",
        paragraphs: [
          "Diese Website kann Analysefunktionen des Hosting-Anbieters (z. B. Vercel Analytics) nutzen. Ob und in welchem Umfang Daten erhoben werden, hängt von der Konfiguration im Vercel-Dashboard ab — bitte dort prüfen. Wenn aktiv, können aggregierte Nutzungsdaten (z. B. Seitenaufrufe und allgemeine Nutzungsmuster) der Verbesserung von Leistung und Inhalten dienen.",
        ],
      },
      {
        label: "Dienstleister",
        title: "Hosting und Infrastruktur",
        paragraphs: [
          "Die Website wird bei Vercel gehostet. Für die Auslieferung der Seiten, den Betrieb der API-Routen für Formulare und den E-Mail-Versand kommt die dafür konfigurierte Server- und SMTP-Infrastruktur zum Einsatz.",
        ],
      },
      {
        label: "Speicherdauer",
        title: "Aufbewahrung",
        paragraphs: [
          "Personenbezogene Daten werden nur so lange aufbewahrt, wie es für den jeweiligen Zweck erforderlich ist — etwa zur Beantwortung von Anfragen, zur Gewährleistung der Sicherheit und zur Erfüllung rechtlicher oder betrieblicher Pflichten.",
        ],
      },
      {
        label: "Ihre Rechte",
        title: "Fragen und Anliegen",
        paragraphs: [
          "Bei Fragen zur Verarbeitung personenbezogener Daten oder für datenschutzbezogene Anliegen können Sie Mainsches jederzeit kontaktieren: contact@mainsches.com",
        ],
      },
      {
        label: "Änderungen",
        title: "Anpassungen dieser Erklärung",
        paragraphs: [
          "Diese Datenschutzerklärung kann angepasst werden, wenn sich Website, Dienste oder Datenverarbeitungen ändern.",
        ],
      },
    ],
  },

  knowledge: {
    label: "Wissen",
    titleLines: ["Wissen aus der Praxis.", "Erkenntnisse aus der Entwicklung."],
    lede: "Technische Analysen und Einblicke in die Entwicklung intelligenter Software und lokaler KI-Systeme.",
    categories: {
      benchmarks: "Benchmarks",
      "local-ai": "Lokale KI",
      engineering: "Engineering",
      practice: "Praxis",
    },
    readingTime: "{minutes} Min. Lesezeit",
    featured: "Im Fokus",
    latest: "Neueste Beiträge",
    readArticle: "Beitrag lesen",
    searchLabel: "Beiträge durchsuchen",
    searchPlaceholder: "Titel, Thema oder Stichwort",
    filterLabel: "Nach Kategorie filtern",
    filterAll: "Alle",
    resultOne: "1 Beitrag gefunden",
    resultMany: "{count} Beiträge gefunden",
    noResults: "Zu dieser Auswahl gibt es keinen Beitrag.",
    reset: "Auswahl zurücksetzen",
    empty: "Hier erscheinen in Kürze die ersten Beiträge.",
    article: {
      by: "Von",
      published: "Veröffentlicht am",
      updated: "Aktualisiert am",
      keyFindings: "Das Wichtigste in Kürze",
      contents: "Inhalt",
      environment: "Testumgebung",
      testedOn: "Getestet am",
      callouts: {
        definition: "Definition",
        measured: "Messergebnis",
        observation: "Beobachtung",
        interpretation: "Interpretation",
        hypothesis: "Hypothese",
        limitation: "Einschränkung",
      },
      chartItem: "Variante",
      higherIsBetter: "Höher ist besser",
      lowerIsBetter: "Tiefer ist besser",
      source: "Quelle",
      sources: "Quellen",
      accessed: "abgerufen am",
      notes: "Anmerkungen",
      note: "Anmerkung",
      backToText: "Zurück zum Text",
      related: "Weiterlesen",
      services: "Passende Angebote",
      localAiLink: "Lokale KI für Unternehmen",
      assessmentLink: "Eignungscheck für lokale KI",
      share: "Teilen",
      copyLink: "Link kopieren",
      copied: "Link kopiert",
      copyFailed: "Kopieren nicht möglich. Bitte die Adresszeile verwenden.",
      shareNative: "Teilen über …",
      shareLinkedIn: "Auf LinkedIn teilen",
      discussLinkedIn: "Diskussion auf LinkedIn",
      tableScrollHint: "Seitlich scrollen, um alle Spalten zu sehen",
    },
  },

  notFound: {
    code: "404",
    title: "Diese Seite gibt es nicht.",
    body: "Die Adresse ist möglicherweise veraltet oder vertippt. Der Hub dagegen ist genau da, wo er sein soll.",
    cta: "Zur Startseite",
  },
} satisfies Dictionary;
