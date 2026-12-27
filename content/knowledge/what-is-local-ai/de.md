---
locale: de
slug: was-ist-lokale-ki
title: Was ist lokale KI und wann lohnt sie sich für Unternehmen?
description: Lokale KI einfach erklärt, mit Speicherbedarf, Aufwand, Grenzen und den Fragen, die Unternehmen vor dem Start klären sollten.
summary: Lokale KI verarbeitet Texte und Dokumente auf Hardware, die ein Unternehmen selbst kontrolliert. Dieser Beitrag erklärt, was das praktisch bedeutet, was es kostet und wann ein Cloud-Dienst die bessere Wahl ist.
keyFindings:
  - Entscheidend ist, wo die Modell-Inferenz stattfindet – und ob die gesamte Anwendung wirklich ohne ungewollte Datenweitergabe arbeitet.
  - Der Arbeitsspeicher bestimmt, welche Modelle auf einem Gerät laufen. Komprimierte Modelle brauchen weniger Speicher für die Gewichte; die Wirkung auf die Ausgabe hängt von Modell, Methode und Aufgabe ab.
  - Lokale KI passt zu wiederkehrenden, klar begrenzten Aufgaben mit vertraulichen Unterlagen. Bei seltenen oder sehr anspruchsvollen Aufgaben ist die Cloud oft sinnvoller.
  - Auch lokale Modelle machen Fehler, und das Datenschutzgesetz gilt für sie genauso.
---

## Was bedeutet «lokale KI»? {#definition}

> [!DEFINITION]
> Lokale KI bezeichnet die Ausführung von KI-Modellen auf Geräten oder Servern in einer vom Unternehmen kontrollierten Umgebung. Bei vollständig lokaler Inferenz werden die Eingaben für die Berechnung der Modell-Antwort in dieser Umgebung verarbeitet.

Gemeint sind heute meistens Sprachmodelle. Sie lesen und schreiben Text: Sie fassen zusammen, beantworten Fragen, formulieren Entwürfe oder ziehen einzelne Angaben aus einem Dokument. Technisch ist ein solches Modell eine grosse Datei mit gelernten Zahlenwerten, den Parametern. Ein Programm lädt diese Datei in den Speicher und erzeugt die Antwort schrittweise in kleinen Texteinheiten, sogenannten Token. Ein Token kann ein ganzes Wort, ein Wortteil oder auch einzelne Zeichen sein.

Steht der Rechner im eigenen Büro, spricht man von lokaler KI. Ob auch ein gemieteter Server in einem Schweizer Rechenzentrum dazugehört, ist Ansichtssache. Für die Beurteilung hilft eine einfachere Frage: Wer hat Zugriff auf die Maschine, auf der die Inferenz läuft?

Wichtig ist die Unterscheidung zwischen der Modell-Inferenz und der gesamten Anwendung. Ein Chatfenster, eine Schnittstelle zum Dokumentenspeicher oder ein Update-Dienst können zusätzliche Verbindungen nach aussen haben. Ob und welche Daten dabei ausgetauscht werden, hängt von den eingesetzten Komponenten und von der Konfiguration ab – nicht allein davon, dass ein Modell «lokal» heisst.

## Was ist der Unterschied zur externen Verarbeitung? {#unterschied}

Bei einem Cloud-Dienst schickt Ihr Gerät die Frage samt Dokument an einen Anbieter. Dieser berechnet die Antwort in seinem Rechenzentrum und sendet sie zurück. Bei lokaler Inferenz entfällt dieser Weg für die Modell-Berechnung.

Auf die Installation allein ist dabei kein Verlass. Ein Beispiel ist Ollama, ein verbreitetes Programm zum Ausführen von Sprachmodellen. Laut Hersteller bleiben Eingaben auf dem Gerät, solange ein Modell lokal läuft. Dieselbe Software bietet aber auch Modelle in der Cloud des Herstellers an, und diese Funktion lässt sich abschalten. [](source:ollama-faq) Wer «lokal» zusichern will, muss deshalb die Einstellungen kennen, die eingebundenen Dienste prüfen und den Netzwerkverkehr kontrollieren.

Tabelle: Drei Betriebsformen im Vergleich

| Frage | Lokal | Cloud-Dienst | Hybrid |
| --- | --- | --- | --- |
| Wo wird gerechnet? | Auf eigener Hardware | Beim Anbieter | Je nach Aufgabe |
| Wer betreibt das System? | Sie oder Ihr IT-Partner | Der Anbieter | Beide, mit klarer Aufteilung |
| Was kostet es zuerst? | Hardware und Einrichtung | Abhängig vom Dienst, der Integration und dem Preismodell (oft Abonnement oder nutzungsabhängig) | Anteile beider Modelle, zum Beispiel Hardware plus Cloud-Tarif |
| Was begrenzt die Leistung? | Hardware, Software, Modell, gleichzeitige Anfragen und Auslastung | Tarif, Infrastruktur des Anbieters und Auslastung | Aufteilung der Aufgaben und beide Betriebsmodelle |
| Was passiert ohne Internet? | Möglich, wenn alle benötigten Komponenten vor Ort verfügbar sind | Der Dienst ist nicht erreichbar | Nur der lokale Teil, sofern vollständig vor Ort betrieben wird |

## Welche Aufgaben laufen auf eigener Hardware? {#aufgaben}

Gut geeignet sind Aufgaben mit engem Rahmen, bei denen jemand das Ergebnis rasch prüfen kann:

- lange Dokumente zusammenfassen, etwa Protokolle oder Berichte
- Angaben wie Datum, Menge oder Kundennummer aus Texten auslesen
- eingehende Nachrichten nach Anliegen sortieren
- Antworten und Standardtexte vorformulieren
- Fragen zu eigenen Unterlagen beantworten

### Fragen an eigene Dokumente {#eigene-dokumente}

Ein Sprachmodell kennt Ihre Verträge und Handbücher nicht. Damit es darüber Auskunft geben kann, sucht ein vorgeschaltetes Programm zuerst die passenden Textstellen heraus und gibt sie dem Modell zusammen mit der Frage. Das Verfahren heisst *Retrieval-Augmented Generation*, kurz RAG, und wurde 2020 unter diesem Namen beschrieben. [](source:rag)

Für den Alltag hat das zwei Vorteile. Neue Dokumente stehen zur Verfügung, ohne dass jemand das Modell neu trainiert. Und die Antwort kann auf die verwendete Textstelle verweisen, sodass sie sich im Original nachprüfen lässt.

Die Qualität hängt dann stark von der Suche ab. Findet sie die richtige Stelle nicht, hilft auch ein gutes Modell wenig. Schlecht gescannte Seiten, veraltete Versionen und doppelte Ablagen wirken sich direkt auf die Antworten aus.

## Welche Hardware braucht es? {#hardware}

Die erste Frage lautet, ob die Modell-Gewichte in den verfügbaren Speicher passen. Auf einem Rechner mit separater Grafikkarte zählt vor allem deren Speicher, weil die Berechnung dort am schnellsten läuft.

Modelle lassen sich verkleinern, indem ihre Zahlenwerte mit geringerer numerischer Präzision gespeichert werden. Das nennt sich Quantisierung und senkt den Speicherbedarf für die Gewichte. Wie stark sich das auf die Ausgabe auswirkt, hängt vom Modell, von der Quantisierungsmethode und von der Aufgabe ab. Die Dokumentation von Hugging Face nennt dafür Richtwerte am Beispiel eines Modells mit 8 Milliarden Parametern – ausschliesslich für die Modell-Gewichte, nicht für den gesamten Laufzeitspeicher: [](source:quantization)

Tabelle: Ungefährer Speicherbedarf der Parameter eines Modells mit 8 Milliarden Parametern (Angaben: Hugging Face)

| Speicherformat | Speicherbedarf |
| --- | ---: |
| 16 Bit (bf16) | 16 GB |
| 8 Bit | 8 GB |
| 4 Bit | 4 bis 5 GB |

Zum Wert in der Tabelle kommt im Betrieb zusätzlicher Speicher hinzu: für den verarbeiteten Text (Kontext), für Zwischenergebnisse, für parallele Anfragen und für die Software. Lange Dokumente und viele gleichzeitige Anfragen erhöhen diesen Bedarf deutlich.

Reicht der Speicher nicht, hängt die Folge von Software und Konfiguration ab: Das System kann langsamer werden, Anfragen in eine Warteschlange stellen, Teile des Modells auf anderen Speicher auslagern oder Anfragen ablehnen. [](source:ollama-faq)

Ob mehrere Personen gleichzeitig arbeiten können, lässt sich nicht pauschal mit «eigenem Server» beantworten. Massgeblich sind unter anderem die Anzahl gleichzeitiger Anfragen, die Modellgrösse, die Kontextlänge, der verfügbare Speicher, die erwartete Antwortzeit und das tatsächliche Nutzungsprofil. Für einen ersten Versuch genügt oft ein vorhandener, gut ausgestatteter Arbeitsplatzrechner mit wenigen Nutzenden. Kaufen Sie zusätzliche Hardware erst, wenn ein Test mit Ihren eigenen Dokumenten gezeigt hat, welches Modell für die Aufgabe ausreicht und wie hoch die erwartete Parallelität ist.

## Was kostet der Betrieb? {#kosten}

Cloud-Dienste kosten pro Person oder nach Nutzung. Bei lokaler KI fallen die Ausgaben anders an: Investitionen in Hardware und Einrichtung, laufender Betrieb (Strom, Wartung, Administration) und Nutzungsgrad. Jede zusätzliche Anfrage verursacht einen marginalen Aufwand an Strom und Rechenzeit – meist klein im Vergleich zum Gesamtbetrieb, aber nicht null. Eine ungenutzte Maschine verursacht dagegen weiterhin Kosten, ohne Nutzen zu liefern.

Unterschätzt wird häufig die Arbeitszeit. Jemand muss

- Programme und Modelle aktualisieren,
- Zugriffsrechte vergeben und wieder entziehen,
- Sicherungen anlegen und deren Wiederherstellung testen,
- nach jedem Modellwechsel prüfen, ob die Ergebnisse noch stimmen.

Ob sich das rechnet, hängt von der Auslastung ab. Läuft eine Aufgabe täglich, verteilt sich der Aufwand auf viele Vorgänge. Für einige Anfragen pro Woche ist ein eigener Server aus Kostengründen oft schwer zu rechtfertigen – auch ohne dass mehrere Nutzende zwingend einen Server erfordern.

## Wo liegen die Grenzen? {#grenzen}

### Falsche Antworten {#falsche-antworten}

Sprachmodelle können Falsches überzeugend formulieren. Die US-Standardbehörde NIST führt das auf ihre Funktionsweise zurück: Sie sagen das statistisch naheliegende nächste Token voraus. Das ergibt oft korrekte, manchmal aber auch falsche oder widersprüchliche Aussagen. [](source:nist) Der Standort des Modells ändert daran nichts. Wo ein Fehler Folgen hat, gehört eine menschliche Prüfung in den Ablauf.

### Leistung {#leistung}

Die leistungsfähigsten Modelle sind für übliche Bürohardware zu gross. Bei mehrstufigen Analysen, seltenen Sprachen oder anspruchsvollem Programmieren kann ein kleineres lokales Modell spürbar schlechter abschneiden. Ob es für Ihre Aufgabe reicht, zeigt nur ein Test mit echten Beispielen.

### Sicherheit {#sicherheit}

Lokal heisst nicht automatisch sicher. Dokumente oder E-Mails können Anweisungen enthalten, die das Verhalten eines Modells manipulieren. OWASP bezeichnet das als indirekte Prompt Injection und empfiehlt unter anderem minimale Zugriffsrechte und eine menschliche Freigabe bei riskanten Aktionen. [](source:owasp) Ein Assistent, der Unterlagen liest, sollte deshalb nicht ohne Rückfrage Nachrichten verschicken oder Daten löschen dürfen.

### Datenschutz {#datenschutz}

Das Schweizer Datenschutzgesetz ist auf KI-gestützte Datenbearbeitungen direkt anwendbar, wie der EDÖB festhält. [](source:edoeb) Das gilt unabhängig davon, wo das Modell läuft. Auch auf dem eigenen Server braucht es angemessene technische und organisatorische Massnahmen für die Datensicherheit (Art. 8 DSG).

Lokale Verarbeitung kann einzelne Risiken und Abhängigkeiten von Drittanbietern reduzieren, erfüllt aber nicht automatisch alle gesetzlichen Pflichten. Übernimmt ein externer Anbieter die Bearbeitung von Personendaten, müssen Sie sich vergewissern, dass er die Datensicherheit gewährleisten kann (Art. 9 DSG). Gelangen die Daten ins Ausland, kommen weitere Voraussetzungen hinzu (Art. 16 DSG). [](source:dsg) Konkrete organisatorische Massnahmen – etwa Dokumentation, Zugriffskontrolle oder Löschkonzepte – sind in der Praxis oft ratsam, auch wenn sie je nach Kontext unterschiedlich ausfallen. Dieser Abschnitt gibt einen Überblick und ersetzt keine Rechtsberatung.

## Wann ist Cloud oder Hybrid die bessere Wahl? {#cloud-oder-hybrid}

Ein Cloud-Dienst passt meist besser, wenn

- Sie zuerst herausfinden möchten, ob KI bei einer Aufgabe überhaupt hilft,
- die Inhalte öffentlich oder unkritisch sind,
- der Bedarf stark schwankt,
- die Aufgabe ein besonders leistungsfähiges Modell verlangt,
- niemand den Betrieb einer eigenen Maschine übernehmen kann.

Eine hybride Lösung teilt die Arbeit auf. Ein Modell im Betrieb wertet zum Beispiel Kundendossiers aus, während ein Cloud-Dienst Texte für die Website überarbeitet. Das setzt eine schriftliche Regel voraus, welche Daten nach aussen dürfen. Ohne sie entscheidet jede Person im Alltag selbst.

## Welche Fragen sollten Sie vor dem Start klären? {#fragen-vor-dem-start}

1. **Welche Aufgabe soll besser werden?** Beschreiben Sie einen konkreten Arbeitsschritt und wie lange er heute dauert.
2. **Welche Daten sind betroffen?** Halten Sie fest, ob Personendaten, Geschäftsgeheimnisse oder vertraglich geschützte Unterlagen dabei sind.
3. **Woran erkennen Sie ein gutes Ergebnis?** Für einen ersten Versuch eignen sich oft zwanzig bis dreissig repräsentative Beispiele – als illustrative Startgrösse, nicht als universelle oder statistisch abgesicherte Testmenge. Verwenden Sie dafür berechtigte, anonymisierte oder synthetische Fälle, wo möglich. Zusätzliche, unabhängig zusammengestellte Beispiele helfen, Schlüsse belastbarer zu prüfen.
4. **Was passiert bei einem Fehler?** Legen Sie fest, wer prüft und wer entscheidet.
5. **Wie viele Personen arbeiten gleichzeitig damit?** Davon hängen Modellwahl, Parallelität und Speicherbedarf ab.
6. **Wer betreut das System in einem Jahr?** Nennen Sie eine Person oder einen Partner, bevor Sie etwas kaufen.

Wer die ersten drei Fragen beantworten kann, hat genug für einen kleinen Versuch. Fällt er mit den eigenen Beispielen gut aus, folgt die Entscheidung über Hardware und Betrieb. Fällt er schlecht aus, haben Sie wenig Zeit verloren und wissen, woran es lag.