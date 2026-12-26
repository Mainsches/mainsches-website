import type { LocalAiContent } from "./types";

export const localAiDe: LocalAiContent = {
  hero: {
    label: "Lokale KI",
    titleLines: ["Ihre Daten.", "Ihre Hardware.", "Ihre KI."],
    lede: "KI kann auf Infrastruktur laufen, die Ihr Unternehmen selbst kontrolliert. Mainsches berät Sie, richtet passende Lösungen ein und verbindet sie mit den Programmen und Abläufen, die Sie bereits nutzen.",
    ctaPrimary: "Eignungscheck starten",
    ctaSecondary: "Beratung anfragen",
    diagram: {
      ariaLabel:
        "Schema: Unterlagen, E-Mails und Geschäftsdaten werden auf der eigenen Infrastruktur lokal verarbeitet. Daraus entstehen Antworten, Entwürfe und Übersichten.",
      boundary: "Ihre Infrastruktur",
      inputs: ["Unterlagen", "E-Mails", "Geschäftsdaten"],
      core: ["Lokale", "Verarbeitung"],
      outputs: ["Antworten", "Entwürfe", "Übersichten"],
    },
  },

  definition: {
    label: "Grundlagen",
    title: "Was ist lokale KI?",
    lead: "Lokale KI ist künstliche Intelligenz, die auf Geräten oder Servern unter der Kontrolle eines Unternehmens läuft, statt im Rechenzentrum eines KI-Anbieters.",
    blocks: [
      {
        title: "Wo die Verarbeitung stattfindet",
        body: "Eine Frage, ein Dokument oder eine E-Mail wird auf einem Rechner im Betrieb verarbeitet. Das kann ein Arbeitsplatzgerät sein oder ein Server, auf den mehrere Personen zugreifen.",
      },
      {
        title: "Wie Sie die Kontrolle behalten",
        body: "Sie bestimmen, welche Geräte eingesetzt werden, wer Zugriff erhält und wann etwas geändert wird. Damit verbunden ist auch Verantwortung: Zugriffsrechte, Updates und Datensicherung gehören zum Betrieb dazu.",
      },
      {
        title: "Wie KI mit Ihren Informationen arbeitet",
        body: "Lokale KI kann Unterlagen, Nachrichten oder Geschäftsdaten einbeziehen, die Sie dafür freigeben. So beantwortet sie Fragen anhand Ihrer eigenen Informationen und bereitet Arbeitsschritte vor. Ergebnisse sollten überprüfbar bleiben, denn auch lokale KI macht Fehler.",
      },
      {
        title: "Welche Abhängigkeiten bleiben",
        body: "Lokal bedeutet nicht automatisch vollständig unabhängig. E-Mail-Anbieter, Cloud-Speicher, Updates oder Fernwartung können weiterhin eine Verbindung nach aussen brauchen. Welche Wege Ihre Daten nehmen, lässt sich nur für die konkrete Lösung beantworten.",
      },
    ],
  },

  comparison: {
    label: "Vergleich",
    title: "Lokale KI oder Cloud-KI?",
    lede: "Beide Ansätze haben ihren Platz. Entscheidend sind Ihre Aufgabe, Ihre Daten und der Aufwand, den Sie selbst tragen möchten.",
    caption: "Lokale KI und Cloud-KI im Vergleich nach neun Kriterien",
    criterionLabel: "Kriterium",
    localLabel: "Lokale KI",
    cloudLabel: "Cloud-KI",
    rows: [
      {
        criterion: "Datenverarbeitung",
        local: "Auf einem Rechner oder Server unter Ihrer Kontrolle.",
        cloud: "In den Rechenzentren des Anbieters, je nach Dienst auch im Ausland.",
      },
      {
        criterion: "Kontrolle über Informationen",
        local: "Zugriff und Speicherung regeln Sie selbst. Diese Regeln müssen eingerichtet und gepflegt werden.",
        cloud: "Vertrag und Einstellungen des Anbieters legen fest, wie Daten verarbeitet und aufbewahrt werden.",
      },
      {
        criterion: "Internetabhängigkeit",
        local: "Die KI selbst kann ohne Internet arbeiten. Verbundene Dienste brauchen es oft weiterhin.",
        cloud: "Eine stabile Verbindung ist Voraussetzung.",
      },
      {
        criterion: "Anfangsinvestition",
        local: "Einrichtung und je nach Aufgabe neue Hardware fallen zu Beginn an.",
        cloud: "Der Einstieg gelingt meist ohne eigene Hardware.",
      },
      {
        criterion: "Laufende Kosten",
        local: "Strom, Wartung und Betreuung. Die Kosten hängen weniger von der Anzahl Anfragen ab.",
        cloud: "Abonnement oder Abrechnung nach Nutzung. Mit der Nutzung können die Kosten steigen.",
      },
      {
        criterion: "Hardwarebedarf",
        local: "Rechenleistung und Speicher müssen zur Aufgabe passen.",
        cloud: "Ein gewöhnlicher Arbeitsplatzrechner genügt in der Regel.",
      },
      {
        criterion: "Skalierbarkeit",
        local: "Durch die vorhandene Hardware begrenzt. Mehr Last erfordert einen Ausbau.",
        cloud: "Zusätzliche Leistung ist meist rasch verfügbar, im Rahmen des gewählten Tarifs.",
      },
      {
        criterion: "Anpassbarkeit",
        local: "Weitgehend frei gestaltbar, dafür mit eigenem Entwicklungsaufwand.",
        cloud: "Anpassbar, soweit der Anbieter es vorsieht. Funktionen können sich ändern.",
      },
      {
        criterion: "Wartung",
        local: "Updates, Überwachung und Datensicherung liegen bei Ihnen oder Ihrem Dienstleister.",
        cloud: "Den Betrieb der Plattform übernimmt der Anbieter.",
      },
    ],
    strengthsLabel: "Stark, wenn",
    limitsLabel: "Grenzen",
    summary: [
      {
        title: "Lokale KI",
        strengths:
          "Informationen im eigenen Umfeld verarbeitet werden sollen, Aufgaben regelmässig anfallen oder eine Lösung eng an Ihre Abläufe angepasst wird.",
        limits:
          "Sehr anspruchsvolle Aufgaben können die eigene Hardware überfordern. Einrichtung und Betrieb brauchen Zeit und Fachwissen.",
      },
      {
        title: "Cloud-KI",
        strengths:
          "Sie rasch beginnen möchten, der Bedarf stark schwankt oder besonders leistungsfähige KI gefragt ist.",
        limits:
          "Informationen verlassen Ihr Umfeld. Preise, Funktionen und Bedingungen bestimmt der Anbieter.",
      },
    ],
    hybrid: {
      title: "Hybride KI verbindet beides",
      body: "Bei einem hybriden Aufbau bleiben ausgewählte Aufgaben auf der eigenen Infrastruktur, andere übernimmt ein Cloud-Dienst. Das funktioniert nur mit klaren Regeln: Vor dem Start muss feststehen, welche Informationen nach aussen gehen dürfen und welche nicht.",
    },
  },

  applications: {
    label: "Anwendungen",
    title: "Was Unternehmen damit erreichen können.",
    lede: "Sieben Beispiele für individuelle Lösungen. Welche davon sich lohnt, zeigt sich an Ihren Abläufen und Daten.",
    problemLabel: "Ausgangslage",
    processLabel: "Mit KI-Unterstützung",
    outcomeLabel: "Praktischer Nutzen",
    items: [
      {
        id: "documents",
        title: "Dokumente analysieren",
        problem:
          "Verträge, Berichte und Offerten müssen gelesen werden, obwohl oft nur wenige Stellen entscheidend sind.",
        process:
          "Die KI fasst Inhalte zusammen, stellt Dokumente einander gegenüber und verweist auf die relevanten Abschnitte.",
        outcome:
          "Sie beginnen bei den wichtigen Stellen und prüfen diese im Original.",
      },
      {
        id: "knowledge",
        title: "Internes Wissen durchsuchen",
        problem:
          "Antworten stecken in Ordnern, Protokollen und alten Projekten. Wer sie kennt, wird ständig gefragt.",
        process:
          "Mitarbeitende stellen eine Frage in eigenen Worten. Die KI sucht in freigegebenen Unterlagen und nennt die Quelle.",
        outcome:
          "Vorhandenes Wissen wird auffindbar, auch wenn die zuständige Person gerade nicht da ist.",
      },
      {
        id: "email",
        title: "Eingehende E-Mails verarbeiten",
        problem:
          "Anfragen, Bestellungen und Rückfragen landen im selben Postfach und werden von Hand sortiert.",
        process:
          "Die KI erkennt das Anliegen, ordnet die Nachricht zu und bereitet einen Antwortentwurf vor.",
        outcome:
          "Das Postfach ist vorsortiert. Vor dem Versand entscheidet weiterhin ein Mensch.",
      },
      {
        id: "extraction",
        title: "Angaben strukturiert erfassen",
        problem:
          "Mengen, Termine und Adressen werden aus Formularen und PDF-Dateien abgetippt.",
        process:
          "Die KI liest die gesuchten Angaben aus und überträgt sie in eine feste Struktur. Regeln markieren, was fehlt oder nicht zusammenpasst.",
        outcome:
          "Aus Fliesstext werden Daten, die Sie kontrollieren und weiterverwenden können.",
      },
      {
        id: "administration",
        title: "Administration automatisieren",
        problem:
          "Ablegen, benennen, nachfassen, zusammenstellen: Kleine Schritte wiederholen sich jede Woche.",
        process:
          "Ein festgelegter Ablauf verbindet Ihre Programme. KI kommt dort zum Einsatz, wo Texte verstanden oder formuliert werden müssen.",
        outcome:
          "Routinearbeit läuft nach klaren Regeln, Ausnahmen landen bei Ihnen.",
      },
      {
        id: "assistants",
        title: "Eigene KI-Assistenten aufbauen",
        problem:
          "Allgemeine Chat-Werkzeuge kennen weder Ihre Begriffe noch Ihre Vorgaben.",
        process:
          "Ein Assistent wird für eine bestimmte Aufgabe eingerichtet, mit Ihren Vorlagen, Regeln und ausgewählten Unterlagen.",
        outcome:
          "Ihr Team erhält Unterstützung, die zur Aufgabe passt und klare Grenzen hat.",
      },
      {
        id: "technical",
        title: "Technische Unterlagen auswerten",
        problem:
          "Datenblätter, Normen und Handbücher sind umfangreich, und die gesuchte Angabe steht irgendwo dazwischen.",
        process:
          "Die KI findet Kennwerte und Anforderungen und stellt sie mit Fundstelle zusammen. Zeichnungen und komplexe Tabellen brauchen einen gesonderten Test.",
        outcome:
          "Fachleute suchen weniger und haben mehr Zeit für die Beurteilung.",
      },
    ],
  },

  hardware: {
    label: "Infrastruktur",
    title: "Welche Hardware braucht lokale KI?",
    lede: "Es gibt keine Antwort, die für alle gilt. Diese Einordnung hilft, den eigenen Ausgangspunkt zu erkennen.",
    tasksLabel: "Mögliche Aufgaben",
    noteLabel: "Zu beachten",
    steps: [
      {
        title: "Bürocomputer und Laptops",
        body: "Vorhandene Geräte eignen sich, um erste Erfahrungen zu sammeln.",
        tasks:
          "Kurze Texte zusammenfassen, einzelne Angaben auslesen, Ideen mit Beispieldaten testen.",
        note: "Arbeitsspeicher und Tempo setzen früh Grenzen, vor allem neben anderen Programmen.",
      },
      {
        title: "Leistungsstarke Arbeitsplatzrechner",
        body: "Geräte mit viel Speicher und starker Grafikeinheit erweitern den Spielraum für einzelne Personen.",
        tasks:
          "Längere Dokumente bearbeiten, in Unterlagen suchen, einen persönlichen Assistenten nutzen.",
        note: "Für mehrere gleichzeitige Nutzer sind solche Geräte meist nicht ausgelegt.",
      },
      {
        title: "Dedizierte lokale Server",
        body: "Ein eigener Server stellt KI im Netzwerk für ein Team oder für automatische Abläufe bereit.",
        tasks:
          "Gemeinsame Wissenssuche, laufende E-Mail-Verarbeitung, mehrere Anwendungen nebeneinander.",
        note: "Ein vorhandener Server ist nicht automatisch geeignet. Betrieb und Absicherung gehören zur Planung.",
      },
    ],
    hybrid: {
      title: "Hybride Infrastruktur",
      body: "Eigene Hardware übernimmt die Grundlast, ein externer Dienst ergänzt sie bei ausgewählten Aufgaben.",
      tasks:
        "Unkritische, rechenintensive Aufgaben auslagern und interne Informationen lokal verarbeiten.",
      note: "Datenwege, Zuständigkeiten und Verträge müssen vorab geklärt sein.",
    },
    factorsTitle: "Wovon die Eignung abhängt",
    factors: [
      {
        title: "Aufgabe",
        body: "Kurze Texte zu sortieren verlangt weniger, als lange Dokumente zu vergleichen.",
      },
      {
        title: "Gleichzeitige Nutzung",
        body: "Es zählt, wie viele Anfragen gleichzeitig eintreffen, nicht nur die Teamgrösse.",
      },
      {
        title: "Verfügbarer Speicher",
        body: "Er bestimmt wesentlich, welche KI überhaupt auf einem Gerät läuft.",
      },
      {
        title: "Komplexität der Dokumente",
        body: "Scans, Tabellen und Zeichnungen sind anspruchsvoller als reiner Text.",
      },
      {
        title: "Erwartetes Tempo",
        body: "Eine Auswertung über Nacht stellt andere Anforderungen als eine sofortige Antwort.",
      },
    ],
  },

  assessment: {
    label: "Eignungscheck",
    title: "Passt lokale KI zu Ihrem Unternehmen?",
    lede: "Sechs Fragen, eine erste Einschätzung. Sie erfahren, welcher Aufbau zu Ihren Angaben passt und welche Mainsches-Leistung als Nächstes sinnvoll sein könnte.",
    privacy:
      "Die Auswertung läuft vollständig in Ihrem Browser. Ihre Antworten werden weder übertragen noch gespeichert und sind nach dem Neuladen der Seite gelöscht. Wenn Sie eine Anfrage öffnen, wird nur die gewählte Leistung vorausgewählt — nicht Ihre Antworten.",
    noScript:
      "Der Eignungscheck benötigt JavaScript. Sie können Ihre Fragen auch direkt in einer Beratung klären.",
    noScriptCta: "Beratung anfragen",
    progress: "Frage {current} von {total}",
    multipleHint: "Mehrere Antworten möglich",
    singleHint: "Eine Antwort auswählen",
    exploringExclusiveHint:
      "«Möglichkeiten kennenlernen» schliesst andere Anwendungen aus. Sie können die Auswahl jederzeit ändern.",
    missing: "Bitte wählen Sie mindestens eine Antwort aus.",
    back: "Zurück",
    next: "Weiter",
    showResult: "Ergebnis anzeigen",
    questions: {
      applications: {
        step: "Anwendungen",
        question: "Wofür möchten Sie KI einsetzen?",
        options: {
          documents: { label: "Dokumente analysieren" },
          knowledge: { label: "Internes Wissen durchsuchen" },
          automation: { label: "Abläufe automatisieren" },
          email: { label: "E-Mails verarbeiten" },
          assistants: { label: "Individuelle KI-Assistenten" },
          exploring: { label: "Möglichkeiten kennenlernen" },
        },
      },
      sensitivity: {
        step: "Daten",
        question: "Wie sensibel sind die Informationen, um die es geht?",
        options: {
          public: {
            label: "Öffentliche Informationen",
            hint: "Zum Beispiel Website-Texte oder Produktblätter",
          },
          internal: {
            label: "Interne Geschäftsinformationen",
            hint: "Zum Beispiel Anleitungen oder Protokolle",
          },
          confidential: {
            label: "Vertrauliche Kunden- und Geschäftsdaten",
            hint: "Zum Beispiel Verträge, Offerten oder Aufträge",
          },
          sensitive: {
            label: "Besonders schützenswerte Informationen",
            hint: "Zum Beispiel Gesundheitsdaten oder Personaldossiers",
          },
        },
      },
      infrastructure: {
        step: "Infrastruktur",
        question: "Welche Hardware ist bereits vorhanden?",
        options: {
          office: { label: "Bürocomputer oder Laptop" },
          powerful: {
            label: "Leistungsstarker Computer",
            hint: "Zum Beispiel für Grafik, CAD oder Video",
          },
          server: { label: "Eigener Server" },
          unknown: { label: "Weiss ich nicht" },
        },
      },
      users: {
        step: "Nutzung",
        question: "Wie viele Personen sollen die Lösung nutzen?",
        options: {
          one: { label: "Eine Person" },
          few: { label: "2 bis 5 Personen" },
          team: { label: "6 bis 20 Personen" },
          many: { label: "Mehr als 20 Personen" },
        },
      },
      priorities: {
        step: "Prioritäten",
        question: "Was ist Ihnen besonders wichtig?",
        options: {
          control: { label: "Kontrolle über die Daten" },
          independence: { label: "Unabhängigkeit von externen Anbietern" },
          costs: { label: "Planbare Kosten" },
          performance: { label: "Hohe Leistung" },
          automation: { label: "Individuelle Automatisierung" },
        },
      },
      aiStage: {
        step: "Stand",
        question: "Wie weit sind Sie mit dem Einsatz von KI?",
        options: {
          firstTime: { label: "Wir beschäftigen uns erstmals mit KI." },
          usingApps: {
            label: "Wir verwenden bereits einzelne KI-Anwendungen.",
          },
          improveWorkflows: {
            label: "Wir möchten bestehende Arbeitsabläufe verbessern.",
          },
          customSolution: {
            label: "Wir benötigen eine individuell entwickelte Lösung.",
          },
          ownInfrastructure: {
            label: "Wir möchten KI auf eigener Infrastruktur betreiben.",
          },
          training: {
            label:
              "Wir möchten den Umgang mit KI lernen oder unsere Mitarbeitenden schulen.",
          },
        },
      },
    },
    result: {
      label: "Ihre erste Einschätzung",
      announcement: "Ihr Ergebnis liegt vor: {result}",
      examplesTitle: "Passende Anwendungsbeispiele",
      technicalTitle: "Technische Richtung",
      recommendationEyebrow: "Unsere Empfehlung",
      detailsShow: "Technische Details anzeigen",
      detailsHide: "Technische Details ausblenden",
      detailsTitle: "Hintergrund und Hinweise",
      disclaimer:
        "Diese Einschätzung beruht nur auf Ihren sechs Antworten. Sie ist weder eine verbindliche Hardware-Empfehlung noch eine Beurteilung von Sicherheit oder rechtlichen Vorgaben.",
      ctaNote:
        "Beim Öffnen der Anfrage werden Ihre Antworten nicht übermittelt. Beschreiben Sie Ihr Anliegen in Ihren eigenen Worten.",
      edit: "Antworten anpassen",
      restart: "Neu starten",
      headlines: {
        workstationStart:
          "Lokale KI am Arbeitsplatz ist ein möglicher Einstieg für Sie.",
        sharedTryout:
          "Mit wenigen Personen lohnt sich zuerst ein begrenzter Einstieg.",
        centralLocal:
          "Eine zentrale lokale Umgebung passt zu Ihrer Nutzungssituation.",
        workflowAutomation:
          "Ihre gewählten Aufgaben sprechen für strukturierte KI-Unterstützung.",
        hybridSetup:
          "Unterschiedliche Anforderungen können einen kombinierten Ansatz rechtfertigen.",
        feasibilityStep:
          "Zuerst Klarheit schaffen, bevor Infrastruktur geplant wird.",
        customSoftware:
          "Individuelle Entwicklung deckt Ihre Anforderungen am ehesten ab.",
        integrationSetup:
          "Einrichtung und Einbindung auf Ihrer Infrastruktur stehen im Vordergrund.",
        toolOrientation:
          "Orientierung bei Werkzeugen und lokalem Einsatz ist der nächste Schritt.",
        trainingCourse:
          "Ein praxisnaher KI-Einstieg für Ihr Team ist passend.",
      },
      summaries: {
        workstationStart:
          "Sie nutzen die Lösung voraussichtlich selbst am Arbeitsplatz. Ob Ihr vorhandenes Gerät für einen ersten Test reicht, lässt sich mit realistischen Beispielen prüfen — ohne Garantie.",
        sharedTryout:
          "Bei zwei bis fünf Personen kann ein Arbeitsplatz als begrenzter Einstieg dienen, etwa für einen Test mit fiktiven Beispielen. Gleichzeitige Nutzung oder gemeinsame Datenquellen sollten früh mitgedacht werden.",
        centralLocal:
          "Mehrere Nutzer oder zentrale Dokumente sprechen für eine gemeinsame lokale Umgebung. Das bedeutet nicht automatisch neue Hardware — Kapazität und Zugriff müssen geprüft werden.",
        workflowAutomation:
          "Sie haben Automatisierung oder E-Mail-Verarbeitung genannt. Sinnvoll ist zuerst ein klar umrissener Ablauf, den wir gemeinsam auf Automatisierungspotenzial prüfen.",
        hybridSetup:
          "Öffentliche oder weniger sensible Aufgaben und hohe Rechenanforderungen können nach expliziter Prüfung getrennte Wege rechtfertigen. Vertrauliche Schritte bleiben dabei lokal.",
        feasibilityStep:
          "Ihre Anwendung ist noch offen oder die Technik ungeklärt. Eine strukturierte Potenzialanalyse ordnet Aufgaben, Daten und nächste Schritte ein.",
        customSoftware:
          "Sie benötigen eine individuell entwickelte Lösung. Fertige Werkzeuge allein reichen dafür voraussichtlich nicht aus.",
        integration:
          "Sie möchten KI auf eigener Infrastruktur betreiben. Wir prüfen mit Ihnen Geräte, Datenquellen und einen sinnvollen Testablauf.",
        consulting:
          "Sie wünschen Orientierung bei passenden Werkzeugen, Aufgaben und vorhandener Technik — unabhängig davon, ob Sie bereits erste KI-Anwendungen nutzen.",
        training:
          "Sie möchten KI sicher erlernen, bevor grössere Vorhaben starten. Ein Einsteigerkurs mit Praxisbezug zu Ihrem Betrieb kann dazu passen.",
      },
      serviceNames: {
        toolConsulting: "Lokale KI & Tool-Beratung",
        localAiIntegration: "Lokale KI – Einrichtung & Integration",
        customAiDevelopment: "Individuelle KI-Softwareentwicklung",
        automation: "Automatisierung wiederkehrender Aufgaben",
        potentialAnalysis: "KI-Potenzialanalyse",
        starterCourses: "KI-Einsteigerkurse für Unternehmen",
      },
      serviceCtas: {
        toolConsulting: "Beratung anfragen",
        localAiIntegration: "Einrichtung besprechen",
        customAiDevelopment: "Entwicklung besprechen",
        automation: "Automatisierung besprechen",
        potentialAnalysis: "Potenzialanalyse anfragen",
        starterCourses: "Kurs anfragen",
      },
      serviceExplanations: {
        trainingExplicit:
          "Sie möchten den Umgang mit KI erlernen oder Mitarbeitende schulen — dafür ist ein strukturierter Einsteigerkurs der naheliegende Schritt.",
        customExplicit:
          "Ihre Anforderungen sprechen für eine individuell entwickelte KI-Lösung.",
        integrationExplicit:
          "Sie wollen KI auf eigener Infrastruktur einrichten und in bestehende Abläufe einbinden.",
        automationExplicit:
          "Ihre Auswahl zielt auf wiederkehrende Abläufe oder E-Mail — dort unterstützen wir bei Analyse und Umsetzung.",
        potentialExplicit:
          "Ziel und technische Basis sind noch offen — eine Potenzialanalyse strukturiert die nächsten Schritte.",
        consultingUsingApps:
          "Sie nutzen bereits einzelne KI-Werkzeuge und brauchen Orientierung für den weiteren lokalen Einsatz.",
        consultingGeneral:
          "Sie wünschen eine Beratung zu passenden Aufgaben, Werkzeugen und Ihrer vorhandenen Technik.",
        learningGeneral:
          "Der Schwerpunkt liegt auf sicherem Erlernen, nicht auf einem sofortigen Grossprojekt.",
      },
      secondaryServiceLabel: "Zusätzlich relevant",
      hub: {
        name: "Mainsches Hub",
        description:
          "Lokale KI, Unternehmenswissen und Geschäftsprozesse in einem gemeinsamen System.",
        link: "Mainsches Hub entdecken →",
      },
      directions: {
        workstation: {
          title: "Lokale KI auf einem einzelnen Arbeitsplatz",
          body: "Die KI läuft auf dem Rechner der Person, die sie nutzt. Der Aufbau bleibt überschaubar, und Sie sammeln Erfahrung, bevor Sie über weitere Investitionen entscheiden.",
        },
        dedicated: {
          title: "Dedizierte lokale Infrastruktur",
          body: "Ein eigener Rechner oder Server stellt die KI im Betrieb bereit. So lassen sich Zugriff, Kapazität und Betrieb an einer Stelle planen, getrennt von den einzelnen Arbeitsplätzen.",
        },
        hybrid: {
          title: "Hybride Infrastruktur",
          body: "Ein Teil der Aufgaben läuft auf eigener Hardware, rechenintensive und unkritische Aufgaben kann ein externer Dienst übernehmen. Welche Daten welchen Weg nehmen, wird vorher festgelegt.",
        },
        feasibility: {
          title: "Zuerst Machbarkeit und Infrastruktur prüfen",
          body: "Bevor ein Aufbau empfohlen werden kann, braucht es eine kurze Bestandesaufnahme: Welche Aufgabe steht im Vordergrund, welche Daten sind beteiligt, und was leistet die vorhandene Technik?",
        },
      },
      conclusions: {
        exploringOnly:
          "Sie möchten zuerst herausfinden, was möglich ist. Dafür brauchen Sie noch keine neue Infrastruktur, sondern eine konkrete Aufgabe, an der sich der Nutzen prüfen lässt.",
        singleWorkstation:
          "Eine Person soll die Lösung nutzen. Ein Arbeitsplatzrechner kann ein sinnvoller Startpunkt sein, sofern Aufgabe und Gerät zusammenpassen.",
        evaluateShared:
          "Wenige Personen teilen sich die Nutzung. Ein Arbeitsplatzrechner kann für einen persönlichen oder begrenzten Test genügen; gemeinsamer Zugriff oder viele gleichzeitige Anfragen sprechen eher für eine zentrale Umgebung.",
        centralCapacity:
          "Mehrere Personen arbeiten mit derselben Lösung. Kapazität, Zugriff und gleichzeitige Nutzung sollten von Anfang an mitgedacht werden.",
        existingServerOption:
          "Ein Server ist vorhanden. Er kann eine Basis sein, wenn genügend Kapazität frei ist — das ist nicht vorausgesetzt.",
        performanceNeedsHardware:
          "Hohe Leistung auf einem gewöhnlichen Bürogerät ist selten realistisch. Lokal braucht es dafür meist dedizierte Hardware oder eine zentrale Umgebung.",
        mixedWorkloads:
          "Unterschiedliche Aufgaben können unterschiedliche Umgebungen rechtfertigen: vertrauliche Schritte lokal, geprüfte Spitzenlasten nach expliziter Freigabe extern.",
        publicTeamHybrid:
          "Ein grösseres Team arbeitet mit weniger sensiblen Informationen. Ein kombinierter Aufbau kann den Einstieg erleichtern, wenn Datenwege vorher geprüft wurden.",
      },
      useCases: {
        documents:
          "Dokumente zusammenfassen, vergleichen und wichtige Passagen mit Fundstelle anzeigen.",
        knowledge:
          "Fragen anhand freigegebener interner Unterlagen beantworten und die Quelle nennen.",
        automation:
          "Wiederkehrende Schritte zwischen Ihren Programmen nach festen Regeln verbinden.",
        email:
          "Eingehende Nachrichten zuordnen und Antwortentwürfe zur Freigabe vorbereiten.",
        assistants:
          "Einen Assistenten für eine klar umrissene Aufgabe mit Ihren Vorgaben einrichten.",
        exploring:
          "In einem kleinen Test mit fiktiven Beispielen herausfinden, wo KI im Alltag hilft.",
      },
      infrastructure: {
        office:
          "Ein Bürogerät kann für kleine Aufgaben genügen. Ob das bei Ihnen zutrifft, zeigt erst ein Test mit realistischen Beispielen.",
        powerful:
          "Ein leistungsstarker Computer ist ein guter Ausgangspunkt, aber keine Garantie. Entscheidend sind Speicher, Grafikeinheit und die konkrete Aufgabe.",
        server:
          "Ein vorhandener Server ist nicht automatisch für KI ausgelegt. Freie Kapazität, Speicher und bestehende Aufgaben müssen geprüft werden.",
        unknown:
          "Modell, Alter und Speicher Ihrer Geräte reichen für eine erste Einordnung. Diese Angaben lassen sich gemeinsam zusammentragen.",
        concurrentUsers:
          "Schon wenige gleichzeitige Anfragen können die Antwortzeiten spürbar verlängern. Das erwartete Nutzungsverhalten muss individuell beurteilt werden.",
        largeTeam:
          "Bei dieser Teamgrösse braucht es eine individuelle Kapazitätsplanung: Wie viele Anfragen treffen gleichzeitig ein, und welche Wartezeit ist akzeptabel?",
        documentLoad:
          "Umfang und Aufbau Ihrer Dokumente beeinflussen den Bedarf stark. Scans und verschachtelte Tabellen sollten früh getestet werden.",
      },
      considerations: {
        confidentialData: {
          title: "Vertrauliche Daten",
          body: "Berechtigungen, Zugriffskontrolle, Absicherung und Datenwege müssen vor dem Einsatz geklärt sein. Lokale Verarbeitung allein genügt nicht.",
        },
        sensitiveData: {
          title: "Besonders schützenswerte Daten",
          body: "Klären Sie Berechtigungen, Zugriffskontrolle, Absicherung und sämtliche Datenwege, bevor echte Daten verwendet werden. Rechtliche Vorgaben sollten Fachpersonen beurteilen.",
        },
        performanceVsConfidentiality: {
          title: "Leistung und Vertraulichkeit",
          body: "Diese Ziele können sich widersprechen: Die leistungsfähigste KI läuft oft bei externen Anbietern. Wir gewichten die Vertraulichkeit höher und schlagen deshalb keinen externen Dienst vor. Mehr Leistung bedeutet dann mehr eigene Hardware.",
        },
        performanceVsIndependence: {
          title: "Leistung und Unabhängigkeit",
          body: "Wer externe Anbieter vermeiden will, muss die Rechenleistung selbst bereitstellen. Die Empfehlung folgt Ihrer Unabhängigkeit, bei Leistungsspitzen sind Abstriche möglich.",
        },
        performanceVsControl: {
          title: "Leistung und Datenkontrolle",
          body: "Externe Dienste könnten mehr Leistung bieten, würden aber interne Informationen verarbeiten. Die Empfehlung gewichtet die Kontrolle höher.",
        },
        externalServices: {
          title: "Einsatz externer Dienste",
          body: "Welche Informationen an einen externen Dienst gehen dürfen, muss vorab ausdrücklich geprüft und festgelegt werden. Im Zweifel bleiben sie lokal.",
        },
        control: {
          title: "Kontrolle über die Daten",
          body: "Kontrolle entsteht durch klare Regeln: Wer darf was sehen, was wird aufbewahrt, und wer ist dafür zuständig?",
        },
        independence: {
          title: "Verbleibende Abhängigkeiten",
          body: "Auch eine lokale Lösung braucht Updates, Ersatzteile und Betreuung. Es lohnt sich, diese Punkte von Anfang an einzuplanen.",
        },
        costs: {
          title: "Planbare Kosten",
          body: "Neben der Anschaffung zählen Einrichtung, Strom, Wartung und Weiterentwicklung. Ob sich das rechnet, hängt von der tatsächlichen Nutzung ab.",
        },
        automation: {
          title: "Grenzen der Automatisierung",
          body: "Legen Sie fest, welche Schritte selbstständig ablaufen dürfen und wo eine Person freigibt. Auch die Schnittstellen Ihrer Programme sind zu prüfen.",
        },
        email: {
          title: "E-Mail bleibt ein verbundener Dienst",
          body: "Die Auswertung kann lokal erfolgen. Die Nachrichten laufen aber weiterhin über Ihren E-Mail-Anbieter.",
        },
        resultQuality: {
          title: "Qualität der Ergebnisse",
          body: "KI kann überzeugend klingen und trotzdem falsch liegen. Wichtige Ergebnisse brauchen eine Kontrolle durch Menschen.",
        },
      },
      nextSteps: {
        inventory:
          "Tragen Sie die wichtigsten Angaben zu Ihren Geräten zusammen. In einer ersten Beratung ordnen wir ein, was damit möglich ist.",
        findUseCase:
          "Notieren Sie eine Aufgabe, die Sie jede Woche Zeit kostet. Daran lässt sich in einer Beratung rasch zeigen, ob KI helfen kann.",
        testOnDevice:
          "Wählen Sie eine einzelne Aufgabe und testen Sie diese mit fiktiven Beispielen auf dem vorgesehenen Gerät. Wir helfen beim Aufbau und bei der Beurteilung.",
        clarifyProtection:
          "Halten Sie fest, welche Daten beteiligt sind und wer Zugriff haben soll. Auf dieser Grundlage planen wir Aufbau und Test, zunächst ohne echte Daten.",
        planCapacity:
          "Schätzen Sie, wie oft und von wie vielen Personen die Lösung gleichzeitig genutzt wird. Daraus leiten wir mit Ihnen den Bedarf ab und planen einen Test.",
        separateData:
          "Teilen Sie Ihre Aufgaben in zwei Gruppen: solche, die lokal bleiben müssen, und solche, die nach einer Prüfung extern laufen dürfen. Dabei unterstützen wir Sie.",
      },
    },
  },

  expertise: {
    label: "Mainsches",
    title: "Von der ersten Frage bis zur laufenden Lösung.",
    lede: "Mainsches ist ein Schweizer Software- und KI-Unternehmen mit Schwerpunkt auf lokaler KI. Sie können uns für einen einzelnen Schritt beiziehen oder für das ganze Vorhaben.",
    services: [
      {
        title: "Beratung und Potenzialanalyse",
        body: "Wir betrachten Ihre Abläufe, Daten und Geräte und sagen Ihnen, wo sich KI lohnt und wo nicht.",
      },
      {
        title: "Einrichtung und Konfiguration",
        body: "Wir installieren die passende Umgebung auf Ihrer Hardware, stimmen sie auf die Aufgabe ab und testen sie mit Beispielen.",
      },
      {
        title: "Individuelle Entwicklung",
        body: "Wenn fertige Werkzeuge nicht passen, entwickeln wir eigene KI-Software, von der Oberfläche bis zur Prüflogik.",
      },
      {
        title: "Integration und Automatisierung",
        body: "Wir verbinden KI mit Ihren bestehenden Programmen und automatisieren wiederkehrende Aufgaben, mit Freigaben an den richtigen Stellen.",
      },
    ],
    hub: {
      title: "Was wir beraten, entwickeln wir auch selbst.",
      body: "Mit Mainsches Hub bauen wir ein eigenes System, das lokale KI mit Unterlagen und Geschäftsdaten verbindet. Es ist in Entwicklung. Die Erfahrung daraus fliesst in unsere Beratung ein, und Fragen aus der Praxis schärfen das Produkt. Individuelle Projekte sind unabhängig vom Hub möglich.",
    },
    hubLink: "Mainsches Hub kennenlernen",
    servicesLink: "Alle Leistungen ansehen",
    useCasesLink: "Anwendungsfälle von Mainsches Hub",
  },

  faq: {
    label: "FAQ",
    title: "Häufige Fragen zu lokaler KI.",
    items: [
      {
        question: "Was ist lokale KI?",
        answer:
          "Von lokaler KI spricht man, wenn die Berechnung auf eigener Hardware stattfindet und nicht bei einem KI-Anbieter. Für die Nutzer kann sie aussehen wie ein gewohntes Chat-Fenster oder unsichtbar in einem bestehenden Programm arbeiten.",
      },
      {
        question: "Kann KI ohne Internet funktionieren?",
        answer:
          "Ja, sofern alle nötigen Bestandteile auf dem Gerät installiert sind. Für die Einrichtung und für Updates wird in der Regel trotzdem eine Verbindung benötigt, ebenso für Funktionen, die auf E-Mail oder Online-Dienste zugreifen.",
      },
      {
        question: "Welche Hardware benötigt lokale KI?",
        answer:
          "Das reicht vom vorhandenen Laptop bis zum eigenen Server. Besonders wichtig sind der Speicher und die Grafikeinheit. Statt vorschnell etwas anzuschaffen, empfehlen wir einen Test mit typischen Beispielen aus Ihrem Alltag.",
      },
      {
        question: "Ist lokale KI für kleine Unternehmen geeignet?",
        answer:
          "Sie kann es sein, wenn eine klar begrenzte Aufgabe regelmässig anfällt. Kleine Betriebe profitieren von kurzen Entscheidungswegen, sollten aber einplanen, wer die Lösung betreut. Für gelegentliche, unkritische Aufgaben ist ein Cloud-Dienst oft einfacher.",
      },
      {
        question: "Was kostet eine lokale KI-Lösung?",
        answer:
          "Die Kosten setzen sich aus Beratung, Einrichtung, allfälliger Hardware und dem laufenden Betrieb zusammen. Ein Test auf einem vorhandenen Gerät ist deutlich weniger aufwendig als eine Teamlösung mit Anbindung an mehrere Programme. Einen Preis nennen wir, sobald der Umfang klar ist.",
      },
      {
        question: "Bleiben meine Daten im Unternehmen?",
        answer:
          "Die KI-Verarbeitung kann vollständig auf Ihren Geräten erfolgen. Ob Daten das Unternehmen auf anderem Weg verlassen, hängt von verbundenen Diensten, Datensicherung, Fernzugriff und Berechtigungen ab. Deshalb gehört eine Übersicht aller Datenwege zu jedem Projekt.",
      },
      {
        question: "Kann lokale KI bestehende Programme ergänzen?",
        answer:
          "Häufig ja. Voraussetzung ist, dass ein Programm eine Schnittstelle bietet oder Dateien austauschen kann. Bei älteren oder geschlossenen Systemen klären wir zuerst, welche Anbindung technisch und vertraglich möglich ist.",
      },
      {
        question: "Unterstützt Mainsches die Einrichtung?",
        answer:
          "Ja. Wir begleiten Sie von der Auswahl über die Installation bis zur Anbindung an Ihre Abläufe. Wenn Sie intern oder mit einem IT-Partner arbeiten, stimmen wir uns mit diesen Personen ab.",
      },
    ],
  },

  closing: {
    label: "Beratung",
    title: "Welche Aufgabe möchten Sie lokal lösen?",
    lede: "Beschreiben Sie uns Ihr Vorhaben. Wir sagen Ihnen offen, ob lokale KI dafür der richtige Weg ist, und schlagen einen konkreten ersten Schritt vor.",
    cta: "Beratung zu lokaler KI anfragen",
    assessmentLink: "Zum Eignungscheck",
  },
};
