import type { BilingualText } from './portfolio-documents';

export type ResearchCategory = 'cyber' | 'space' | 'ai' | 'cloud' | 'twin' | 'dev';
export type ResearchKind = 'manuscript' | 'review' | 'proposal' | 'study' | 'technical' | 'internship' | 'presentation' | 'published';

export type ResearchOverview = {
  objective: BilingualText;
  methodology: BilingualText;
  contribution: BilingualText;
  relevance: BilingualText;
  tags: string[];
  sourceTitle?: string;
  projects?: string[];
  experiences?: string[];
};

export type AcademicResearch = ResearchOverview & {
  id: string;
  title: BilingualText;
  summary: BilingualText;
  kind: ResearchKind;
  level?: 'masters' | 'bachelors';
  status: 'coursework' | 'published';
  categories: ResearchCategory[];
  year?: number;
  authorship: BilingualText;
  publication?: {
    authors: string[];
    venue: string;
    year: number;
    peerReviewed?: boolean;
    doi?: string;
    publisherUrl?: string;
  };
};

const T = (de: string, en: string): BilingualText => ({ de, en });
const individual = T('Einzelarbeit von Kuldeep Singh', 'Individual coursework by Kuldeep Singh');
const group = T('Gruppenarbeit mit Kuldeep Singh', 'Group coursework with Kuldeep Singh as a contributor');
const teamReport = T('Bericht von Kuldeep Singh über ein Teamprojekt', 'Report by Kuldeep Singh on a team project');

export const independentOverviews: Record<string, ResearchOverview & { categories: ResearchCategory[] }> = {
  '01': {
    sourceTitle: 'AI-Driven Multimodal Anomaly Detection for Space Systems: A Literature Review of Satellite Telemetry, Orbital Dynamics and Radio-Frequency Security',
    categories: ['space', 'cyber', 'ai'],
    objective: T('Die Arbeit fragt, welchen zusätzlichen Nutzen eine zum Entscheidungszeitpunkt verfügbare Beobachtung hat. Sie trennt das Erkennen einer Abweichung von der Frage nach ihrer Ursache. Eine auffällige Messung allein unterscheidet beispielsweise weder eine betriebliche Änderung noch einen Sensorfehler oder eine Sicherheitsstörung.',
      'The paper asks what an additional observation contributes when it is available at decision time. It separates detecting a departure from establishing its cause. An unusual reading alone cannot distinguish an operational change, a sensor fault and a security incident.'),
    methodology: T('Die strukturierte Literaturübersicht vergleicht statistische, physikalische und lernende Verfahren anhand ihrer Eingaben, Referenzannahmen, Auswertungseinheiten und Rechenanforderungen. Telemetrie, Bahndaten, Hochfrequenzmessungen und Betriebskontext werden als Beobachtungen betrachtet, deren Abdeckung und Verfügbarkeit unterschiedlich sein können.',
      'The structured review compares statistical, physics-based and learned detectors by the inputs they use, reference assumptions, evaluation units and computational constraints. It treats spacecraft telemetry, orbital and tracking products, radio-frequency measurements and operational context as observations with different availability and coverage.'),
    contribution: T('Die Literatur zeigt, dass sich Rangfolgen von Detektoren verschieben können, wenn Eingabekanäle und Modellkapazität zugleich verändert werden. Ein Vergleich sollte deshalb Fehlalarmbelastung, Abdeckung und Informationsstand berücksichtigen. MSC-ADF ist ein konzeptioneller Rahmen für solche Vergleiche. Eine vollständige Validierung mit realen Missionsdaten wird nicht berichtet.',
      'The literature shows that detector rankings can shift when input channels and model capacity change together. Comparisons therefore need to account for false-alert burden, coverage and available information. MSC-ADF is a conceptual framework for structuring that comparison. The manuscript does not report full validation on operational mission data.'),
    relevance: T('Für die zivile Satellitenüberwachung ist wichtig, wie ein Modell Unsicherheit vermittelt und wie ein Befund durch weitere Beobachtungen geprüft werden kann. Der Rahmen legt einen Schwerpunkt auf die Nachvollziehbarkeit der Beweiskette für menschliche Entscheidungen.',
      'For civilian spacecraft monitoring, the value of a detector depends on how it communicates uncertainty and how its signals can be checked against other observations. The framework puts the evidence an analyst can trace at the centre of the decision.'),
    tags: ['Satellite Telemetry', 'Anomaly Detection', 'Sensor Fusion', 'RF Security'],
  },
  '02': {
    sourceTitle: 'AI-Enabled Space Situational Awareness: A Literature Review of Orbital Prediction, Multisensor Data Fusion and Satellite Proximity Threat Detection',
    categories: ['space', 'ai'],
    objective: T('Die Arbeit untersucht, wie Vorhersagen des relativen Zustands zweier Raumobjekte zur zivilen Bewertung von Annäherungen beitragen. Eine belastbare Einschätzung hängt davon ab, welche Beobachtungen vor der Entscheidung verfügbar sind und welche Unsicherheit mit ihnen verbunden ist.',
      'This review examines how forecasts of the relative state of two space objects inform civilian proximity assessment. A sound assessment depends on which observations are available before a decision and what uncertainty they carry.'),
    methodology: T('Die Übersicht vergleicht Bahnfortschreibung, datenbasierte Korrektur, heterogene Sensorik und Zustandsschätzung für einzelne Annäherungen. Sie ordnet die Studien nach Informationsstand, Beobachtungsgeometrie, Prognosehorizont, Unsicherheitsmodell und Validierungsziel. Diese Kriterien helfen bei der Beurteilung, welche Aussagen sich über Studien hinweg vergleichen lassen.',
      'The review compares orbit propagation, learned correction, heterogeneous sensing and state estimation for individual encounters. It groups studies by information cutoff, observation geometry, forecast horizon, uncertainty model and validation endpoint. Those criteria establish which findings are comparable across studies.'),
    contribution: T('Zusätzliche Beobachtungen können die Schätzung verbessern, wenn ihre Geometrie und Unsicherheit bekannt sind. Ein niedriger Wahrscheinlichkeitswert kann jedoch mit schwacher Beweislage einhergehen. UP-SAF führt Prognose, Beobachtung und Unsicherheit als konzeptionelle Bestandteile der Annäherungsbewertung zusammen. Die Arbeit enthält keine Validierung eines operativen Warnsystems.',
      'Additional observations can improve estimates when their geometry and uncertainty are understood. A low estimated probability can still accompany weak evidence. UP-SAF brings prediction, observation and uncertainty together as conceptual components of encounter assessment. The paper does not validate an operational alerting system.'),
    relevance: T('Die Arbeit verbindet Orbitdynamik und Sensorfusion mit der Frage, welche Schlussfolgerung eine Entscheidung tatsächlich tragen kann. Das ist besonders wichtig, wenn Beobachtungen unregelmäßig eintreffen oder Prognosen über unterschiedliche Zeithorizonte verglichen werden.',
      'The work connects orbital dynamics and sensor fusion to the conclusion that the evidence can support. This matters when observations arrive irregularly or forecasts made for different time horizons are compared.'),
    tags: ['Orbital Prediction', 'State Estimation', 'Multisensor Fusion', 'Uncertainty'],
  },
  '03': {
    sourceTitle: 'Resilient Architectures for LEO Mega-Constellations: A Literature Review of Dynamic Network Topologies, Fault-Tolerant Routing and Cybersecurity-Aware Connectivity',
    categories: ['space', 'cyber'],
    objective: T('Die Arbeit fragt, unter welchen Bedingungen eine Konstellation ihre Kommunikationsaufgabe bei zeitlich wechselnden Verbindungen und Störungen erfüllen kann. Eine mögliche physische Verbindung bildet nur einen Teil der Dienstleistung ab. Auch Routenverfügbarkeit, Zeitpunkt und Nachfrage sind entscheidend.',
      'This paper asks under what conditions a constellation can deliver a communications service as links change over time or become unavailable. Physical link visibility is only one part of that service. Route availability, timing and demand also matter.'),
    methodology: T('Die strukturierte Übersicht vergleicht Konstellationsentwürfe, temporale Topologien, Störungsmodelle und Wiederherstellungsmethoden. Sie unterscheidet statische Konnektivität, zeitlich realisierbare Pfade und gemessene Dienstqualität. Ein Vergleich hält getrennt fest, wann ein Verfahren Informationen erhält und welche Annahmen es über die Nachfrage trifft.',
      'The structured review compares constellation designs, temporal topologies, disruption models and recovery methods. It distinguishes static connectivity, time-respecting routes and measured service quality. It records when methods obtain information and what they assume about demand.'),
    contribution: T('Die Literatur zeigt, warum ein zusammengefasster Graph allein keine verfügbare Route zu einem bestimmten Zeitpunkt belegt. IRA-LEO ist ein noch nicht experimentell validierter Rahmen, der Dienstpflicht, Informationslage und Störungsverlauf in die Resilienzbewertung einbezieht. Uneinheitliche Versuchsanordnungen begrenzen direkte Rangfolgen von Routingverfahren.',
      'The literature illustrates why an aggregated graph cannot establish route availability at a particular time. IRA-LEO is a conceptual framework, pending experimental validation, that incorporates the service obligation, available information and disruption timeline. Differences in evaluation setups limit direct rankings of routing approaches.'),
    relevance: T('Diese Kriterien sind für die technische Bewertung robuster Konstellationen nützlich, weil sie Netzverhalten am Zeitpunkt des tatsächlichen Kommunikationsbedarfs messen wollen.',
      'These criteria are useful for assessing resilient constellations because they frame network behaviour around the time at which a communications service is needed.'),
    tags: ['LEO Networks', 'Temporal Graphs', 'Routing', 'Service Resilience'],
  },
};

export const academicResearch: AcademicResearch[] = [
  {
    id: 'fish', title: T('Zebrafisch-Tracking im Labor mit klassischer Computer Vision', 'Animal Welfare: Tracking Zebrafish in the Laboratory'),
    sourceTitle: 'Animal Welfare - Tracking Zebrafish in Laboratory (Classical Computer Vision)',
    level: 'masters', kind: 'study', status: 'coursework', year: 2025, categories: ['ai', 'dev'], authorship: group, projects: ['zebra'],
    summary: T('Studienprojektbericht zur videobasierten Verfolgung von Zebrafischen unter Laborbedingungen.', 'Study project report on video-based tracking of zebrafish under laboratory conditions.'),
    objective: T('Die Gruppe untersuchte, wie sich mehrere Tiere in Videoaufnahmen verfolgen und die gewonnenen Positionen für die Sichtprüfung darstellen lassen.', 'The group investigated how to track several fish in video recordings and present the estimated positions for visual review.'),
    methodology: T('Eine KNN-Hintergrundsubtraktion isoliert den Vordergrund. Konturen liefern Kandidatenpositionen, die zwischen Bildern über das ungarische Zuordnungsverfahren verknüpft werden. Die erweiterte Variante ergänzt Kalman-Filter zur Bewegungsschätzung. Die Gruppe überprüfte die Ergebnisse an Laboraufnahmen aus unterschiedlichen Versuchssituationen.',
      'KNN background subtraction isolates the foreground. Contours supply candidate positions that are matched across frames using Hungarian assignment. The extended path adds Kalman filters for motion estimation. The group examined outputs on laboratory recordings from different experimental conditions.'),
    contribution: T('Der Bericht dokumentiert eine einfache und eine erweiterte Verarbeitung, Diagnosevideos, Heatmaps und Trajektoriengrafiken. Er beschreibt Schwierigkeiten bei Schatten und überlappenden Tieren. Die dritte Achse der Trajektoriengrafik ist die Beobachtungsfolge, keine räumliche Tiefe.',
      'The report documents basic and extended processing, diagnostic videos, heatmaps and trajectory plots. It discusses difficulties caused by shadows and overlapping fish. The third plot axis represents observation order, without measuring physical depth.'),
    relevance: T('Die Verarbeitung macht Positions- und Bewegungsmuster für die Laboranalyse sichtbarer. Die dargestellten Ergebnisse begründen keine biologische Aussage oder übertragbare Genauigkeitsgarantie.',
      'The workflow makes position and motion patterns easier to inspect in a laboratory setting. Its outputs do not establish a biological result or a general accuracy guarantee.'),
    tags: ['OpenCV', 'Kalman Filter', 'Computer Vision', 'FastAPI'],
  },
  {
    id: 'racing-report', title: T('Car Racing PyGame: technischer Projektbericht', 'Car Racing PyGame: Technical Project Report'),
    sourceTitle: 'CAR RACING PYGAME', level: 'masters', kind: 'technical', status: 'coursework', year: 2025,
    categories: ['dev'], authorship: group, projects: ['racing'],
    summary: T('Kursbericht über ein lokales Zwei-Spieler-Rennspiel in Python.', 'Course report on a local two-player racing game in Python.'),
    objective: T('Das Projekt sollte Fahrzeugbewegung, getrennte Eingaben und eine vollständige Abfolge von Rennleveln in einem kleinen Spiel verbinden.', 'The project set out to combine car movement, separate player inputs and a full sequence of racing levels in a small game.'),
    methodology: T('Der Bericht trennt Fahrzeugklassen, mathematische Bewegungsfunktionen und den Spielzustand. Die Pygame-Schleife verarbeitet Tastatureingaben, führt Bewegungen und Kollisionstests aus und zeichnet den aktualisierten Zustand.',
      'The report separates vehicle classes, movement functions and game state. The Pygame loop processes keyboard inputs, updates movement and collision checks, and draws the new state.'),
    contribution: T('Zwei Spieler steuern ihre Fahrzeuge auf derselben Tastatur. Der Bericht hält Randkollisionen, die Wertung über drei Level und die Bestimmung des Siegers fest. Die Darstellung bezieht sich auf ein lokales Spiel.',
      'Two players control their cars on the same keyboard. The report documents track-boundary collisions, scoring across three levels and the end-of-game winner. Its scope is local play.'),
    relevance: T('Das Projekt eignet sich als Beispiel für ereignisgesteuerte Software, Zustandsverwaltung und die Trennung von Logik und Darstellung.', 'The project illustrates event-driven software, state management and the separation of game rules from graphics.'),
    tags: ['Python', 'Pygame', 'Game State'],
  },
  {
    id: 'breeze-gis', title: T('BreezePlan: Webanwendung für Freizeitaktivitäten', 'BreezePlan Web Application'),
    sourceTitle: '‘BreezePlan’ Web Application', level: 'masters', kind: 'technical', status: 'coursework', year: 2025,
    categories: ['space', 'dev'], authorship: teamReport, projects: ['breeze'],
    summary: T('Bericht aus Geoinformation in der Gesellschaft über die Konzeption einer wetterbezogenen Anwendung.', 'Geoinformation in Society report on a weather-aware outdoor activity application.'),
    objective: T('Der Bericht untersucht, wie eine Anwendung Angebote für Freizeitaktivitäten in Münster mit Wetter und individuellen Rahmenbedingungen verbinden kann.', 'The report examines how an application could bring outdoor activity options in Münster together with weather and individual constraints.'),
    methodology: T('Die Gruppe übersetzte Anforderungen an Zeit, Fitness und Wetter in Eingaben für einen Vorschlagsworkflow. Der Bericht stellt geplante Funktionen dem erreichten Stand gegenüber und erläutert Entscheidungen zu Oberfläche, Datenaufbereitung und Tests des Prototyps.',
      'The team translated requirements about time, fitness and weather into inputs for a suggestion workflow. The report compares planned features with the implemented scope and describes decisions about the interface, data preparation and prototype testing.'),
    contribution: T('Meine dokumentierten Beiträge waren die Aufbereitung von Aktivitätsdaten und die Koordination der Projektarbeit. Die Schnittstelle und die Nutzeroberfläche waren Bestandteile der gemeinsamen Anwendung.',
      'My documented contributions were preparing activity data and coordinating the project work. The interface and user-facing application were part of the collaborative effort.'),
    relevance: T('Der Bericht veranschaulicht, wie Anforderungen und Datenmodell die Gestaltung einer ortsbezogenen Anwendung beeinflussen. Eine Messung von Nutzung oder Wirkung ist nicht Gegenstand der Darstellung.',
      'The report illustrates how requirements and data design influence a location-aware application. It does not measure uptake or impact.'),
    tags: ['Location Intelligence', 'Data Preparation', 'Web Applications'],
  },
  {
    id: 'remote-detection', title: T('Objekterkennung in der Fernerkundung', 'Object Detection in Remote Sensing'),
    sourceTitle: '06 Object Detection in Remote Sensing', level: 'masters', kind: 'review', status: 'coursework', year: 2024,
    categories: ['ai', 'space'], authorship: individual, projects: ['satellite'],
    summary: T('Literaturbasierte Seminararbeit über Objekterkennung in Luft- und Satellitenbildern.', 'Seminar literature review on object detection in aerial and satellite imagery.'),
    objective: T('Die Seminararbeit untersucht, warum Objektgröße, wechselnde Ausrichtung und hohe Dichte die Erkennung in Fernerkundungsbildern erschweren.', 'The seminar paper examines why object scale, orientation and density complicate detection in remote-sensing images.'),
    methodology: T('Sie vergleicht merkmalsbasierte Verfahren mit Deep-Learning-Architekturen und fasst veröffentlichte Studien zu gerichteten Begrenzungsrahmen, YOLO-Varianten und mehrskaligen Merkmalen zusammen. Die Arbeit erläutert außerdem, wie Überlappungs- und Präzisionsmaße in diesen Studien verwendet werden.',
      'It compares hand-crafted feature methods with deep-learning architectures and synthesises published work on oriented bounding boxes, YOLO variants and multi-scale features. It also explains how overlap and precision measures are used in those studies.'),
    contribution: T('Die Arbeit ordnet die berichteten Stärken und Grenzen mehrerer Modellansätze ein. Die angeführten Kennzahlen und Experimente stammen aus der besprochenen Literatur und stellen keine eigenen Messungen dieser Seminararbeit dar.',
      'The paper organises the reported strengths and limitations of several model families. The cited metrics and experiments come from the reviewed literature rather than the seminar author’s own measurements.'),
    relevance: T('Die Gegenüberstellung hilft, Modell- und Bewertungsentscheidungen bei räumlichen Bilddaten einzuordnen. Das verknüpfte Portfolioprojekt bearbeitet mit der Segmentierung eine verwandte, aber andere Bildanalyseaufgabe.',
      'The comparison helps contextualise modelling and evaluation choices for spatial imagery. The related portfolio project addresses semantic segmentation, a separate task within image analysis.'),
    tags: ['Remote Sensing', 'Object Detection', 'YOLO', 'IoU'],
  },
  {
    id: 'lbs', title: T('Persuasive Technologien für nachhaltige urbane Mobilität', 'The Role of Persuasive Technologies in Sustainable Urban Mobility'),
    sourceTitle: 'A Review - The Role of Persuasive Technologies in Sustainable Urban Mobility',
    level: 'masters', kind: 'review', status: 'coursework', year: 2024, categories: ['space'], authorship: individual,
    summary: T('Literaturübersicht zu digitalen Ansätzen, die nachhaltige Verkehrsmittelwahl unterstützen sollen.', 'Literature review of digital interventions intended to encourage sustainable travel choices.'),
    objective: T('Die Arbeit fragt, welche digitalen Strategien nachhaltige Verkehrsmittelwahl unterstützen sollen und wie die Wirksamkeit dieser Strategien untersucht wurde.',
      'The review asks which digital strategies aim to encourage sustainable travel choices and how researchers have evaluated them.'),
    methodology: T('Dreizehn Arbeiten werden anhand ihrer Systeme, eingesetzten Strategien und Untersuchungsdesigns verglichen. Dazu gehören Prototypen und Feldstudien mit Rückmeldung, sozialem Vergleich, Zielsetzung, spielerischen Elementen und Selbstbeobachtung. Die Übersicht unterscheidet Verhaltensprotokolle, Befragungen und ergänzende Interviews.',
      'It examines thirteen studies by their system design, persuasive strategies and methods. They include prototypes and field studies using feedback, social comparison, goals, gamification and self-monitoring. The review distinguishes behavioural logs, surveys and supplementary interviews.'),
    contribution: T('Die Übersicht zeigt, dass unterschiedliche Stichproben, Kontexte und kurze Versuchszeiträume direkte Vergleiche erschweren. Sie schlägt längerfristige und stärker kontextbezogene Untersuchungen vor. Die Arbeit erhebt selbst keine Mobilitätsdaten.',
      'The review finds that differences in samples, contexts and short study durations make direct comparison difficult. It recommends longer and more context-sensitive evaluations. The paper does not collect original mobility data.'),
    relevance: T('Für standortbezogene Dienste ist die Verbindung aus räumlichem Kontext, Nutzerinteraktion und nachvollziehbaren Erfolgskriterien wesentlich. Die Übersicht legt dar, warum kurzfristige Rückmeldung allein kein Nachweis für eine dauerhafte Verhaltensänderung ist.',
      'For location-based services, the review links spatial context, interaction design and measurable outcomes. It clarifies why short-term feedback alone cannot establish lasting behaviour change.'),
    tags: ['Location-Based Services', 'Urban Mobility', 'Literature Review'],
  },
  {
    id: 'internship-report', title: T('Praxissemester am Spatial Intelligence Lab', 'Spatial Intelligence Lab: External Semester Report'),
    sourceTitle: 'External Semester Report', level: 'masters', kind: 'internship', status: 'coursework', year: 2025,
    categories: ['space', 'twin', 'dev'], authorship: teamReport, projects: ['dashboard','spockly','iot','sensebox-interpolation'], experiences: ['geospatial-internship'],
    summary: T('Praktikumsbericht zu Geodatenanalyse, visueller Programmierung und Umweltmessung.', 'Internship report on geospatial analysis, visual programming and environmental monitoring.'),
    objective: T('Der Bericht erläutert Aufgaben aus dem sechsmonatigen Praxissemester am Spatial Intelligence Lab. Drei Arbeitsstränge verbinden Geodaten, Softwareentwicklung und die technische Darstellung von Messwerten.',
      'The report describes work from the six-month placement at the Spatial Intelligence Lab. Three workstreams connect spatial data, software development and visualisation of measurements.'),
    methodology: T('GeoGami-Spieldaten werden in einem R-Shiny-Dashboard über Aufgaben, Karten und Vergleiche untersucht. Die visuelle Programmierung in SPOCKLY strukturiert Schritte für räumliche Analysen. Im Umweltmonitoring wurden SenseBox-Messwerte mit der Visualisierung von CO₂ und Temperatur im IfGI-Zwilling verbunden.',
      'GeoGami session data is examined through tasks, maps and comparisons in an R Shiny dashboard. SPOCKLY expresses steps for spatial analysis as visual programming blocks. The environmental work connected SenseBox measurements to CO₂ and temperature views in the IfGI digital twin.'),
    contribution: T('Die Darstellung ordnet meine Beiträge zu interaktiven Auswertungen, räumlichen Blöcken und der Sensorintegration ein. Sie beschreibt mehrere Forschungsvorhaben des Labors und grenzt die Beiträge im Team ein.',
      'The report describes my contributions to interactive analysis, spatial blocks and sensor integration. It situates those contributions within multiple collaborative lab projects.'),
    relevance: T('Die drei Arbeitsstränge zeigen unterschiedliche Formen derselben Herausforderung: räumliche Daten so aufzubereiten und darzustellen, dass Ergebnisse nachvollziehbar und weiter verwendbar werden.',
      'The workstreams illustrate a common challenge in different forms: organising and displaying spatial data so that people can trace and reuse the result.'),
    tags: ['R Shiny', 'Blockly', 'SenseBox', 'Unity', 'GIS'],
  },
  {
    id: 'armas', title: T('ARMAS: Mehrzweckroboter für landwirtschaftliche Flächen', 'ARMAS: Multipurpose Agricultural Robot for Animal Control'),
    sourceTitle: 'Multipurpose Agricultural Robot for Animal Control in the Farm Field',
    level: 'masters', kind: 'proposal', status: 'coursework', year: 2024,
    categories: ['twin', 'ai'], authorship: individual,
    summary: T('Forschungsexposé zur sensorgestützten Feldbeobachtung und nichttödlichen Tierabschreckung.', 'Research proposal for sensor-based field monitoring and non-lethal animal deterrence.'),
    objective: T('Das Exposé fragt, ob eine mobile Plattform landwirtschaftliche Flächen überwachen und auf Tiere reagieren könnte. Es verbindet diese Frage mit dem Ziel, weitere Aufgaben auf derselben Plattform zu untersuchen.',
      'The proposal asks whether a mobile platform could monitor agricultural fields and respond to animals. It combines that question with the goal of investigating additional tasks on the same platform.'),
    methodology: T('Vorgeschlagen werden die Kombination mehrerer Sensortypen, eine modulare Plattform sowie ein stufenweiser Versuchsplan. Die Machbarkeit soll zunächst unter kontrollierten Bedingungen und anschließend in ausgewählten Feldsituationen beurteilt werden.',
      'The proposal outlines multiple sensor types, a modular platform and a staged study plan. It calls for an initial evaluation in controlled conditions, followed by selected field scenarios.'),
    contribution: T('Als erwartetes Ergebnis beschreibt das Exposé ein Konzept und einen Bewertungsplan für Erkennung, Reaktion und Betriebszuverlässigkeit. Der Bericht dokumentiert weder einen fertiggestellten Roboter noch durchgeführte Versuche.',
      'The expected contribution is a design and evaluation plan for detection, response and operating reliability. The proposal reports neither a completed robot nor experiments already conducted.'),
    relevance: T('Der Entwurf zeigt, wie eingebettete Sensorik und eine geplante Evaluation in einem angewandten Forschungsprojekt zusammen gedacht werden können.',
      'The design illustrates how embedded sensing and a planned evaluation can be specified together in an applied research proposal.'),
    tags: ['Research Design', 'Robotics', 'Sensor Fusion'],
  },
  {
    id: 'routes', title: T('Ein heuristisches Modell begrenzter Routenwahl im Stadtraum', 'A Heuristic Model of Bounded Route Choice in Urban Areas'),
    sourceTitle: 'A heuristic model of bounded route choice in urban areas (Manley 2015)',
    level: 'masters', kind: 'presentation', status: 'coursework', year: 2024, categories: ['space'], authorship: individual,
    summary: T('Kurspräsentation zu einer veröffentlichten Studie über räumliche Entscheidungsfindung.', 'Course presentation on a published study of spatial decision-making.'),
    objective: T('Die Präsentation erläutert, wie Menschen Routen unter begrenzter Ortskenntnis planen können.', 'The presentation explains how people may plan routes with incomplete knowledge of a city.'),
    methodology: T('Sie fasst Manleys Modell mit Regionen, Entscheidungsknoten und Straßen zusammen. Zunächst werden ungeeignete Regionen ausgeschlossen. Anschließend wird unter den verbliebenen Möglichkeiten anhand priorisierter Hinweise eine Route gewählt.',
      'It summarises Manley’s model of regions, decision points and roads. Unsuitable regions are filtered first, then prioritised cues guide selection among the remaining alternatives.'),
    contribution: T('Die Folien veranschaulichen die Unterscheidung zwischen grober Planung und späterer Verfeinerung. Das Modell und seine Untersuchung stammen aus der vorgestellten Publikation.',
      'The slides illustrate the distinction between coarse planning and later refinement. The model and study come from the publication being presented.'),
    relevance: T('Das Thema verbindet räumliche Kognition mit GIS und der Gestaltung von Navigationsdiensten.', 'The topic connects spatial cognition with GIS and the design of navigation services.'),
    tags: ['Wayfinding', 'Spatial Cognition', 'Route Choice'],
  },
  {
    id: 'sii', title: T('Datenintegration für ein System zur Empfehlung von Freizeitaktivitäten', 'Data Integration to Outdoor Activity Suggestion System'),
    sourceTitle: 'Data Integration to Outdoor Activity Suggestion System',
    level: 'masters', kind: 'technical', status: 'coursework', year: 2025, categories: ['space', 'dev'], authorship: teamReport, projects: ['breeze'],
    summary: T('Technischer Kursbericht zur Integration von Wetter-, Standort- und Aktivitätsdaten.', 'Technical coursework report on integrating weather, location and activity data.'),
    objective: T('Der Bericht untersucht die Datenintegration hinter einer ortsbezogenen Aktivitätsempfehlung. Das System soll verfügbare Aktivitäten mit Wetter, Standort und Zeitbudget verknüpfen.',
      'The report examines the data integration behind a location-aware activity recommendation. It aims to combine an activity catalogue with weather, location and time constraints.'),
    methodology: T('Die Projektarchitektur kombiniert Python-APIs, eine React-Oberfläche und MongoDB. Der Bericht beschreibt die Übernahme externer Wetter- und Standortinformationen, die Organisation von Aktivitätsdaten sowie den Umgang mit Anfragen und Validierungsfehlern.',
      'The project architecture combines Python APIs, a React interface and MongoDB. The report describes integration of external weather and location information, organisation of activity records, and request validation and error handling.'),
    contribution: T('Der Text dokumentiert die Zusammenarbeit eines dreiköpfigen Teams und die Schnittstellen zwischen Datenspeicherung, Anwendungslogik und Darstellung. Die dargestellte Architektur ist ein Kursprototyp ohne ausgewiesene unabhängige Wirkungsprüfung.',
      'The text documents a three-person team and the interfaces among data storage, application logic and presentation. The architecture is a coursework prototype without a reported independent evaluation of recommendation outcomes.'),
    relevance: T('Der Bericht ergänzt den BreezePlan-Anwendungsbericht durch einen Schwerpunkt auf Datenmodell, Dienstintegration und Fehlertoleranz an den Schnittstellen.',
      'This report complements the BreezePlan application report by focusing on the data model, service integration and error handling at interfaces.'),
    tags: ['Spatial Information Infrastructure', 'API Integration', 'MongoDB', 'Python'],
  },
  {
    id: 'vts', title: T('Fahrzeugortung mit IoT', 'Vehicle Tracking System Using IoT'),
    level: 'bachelors', kind: 'technical', status: 'coursework', categories: ['twin', 'dev'], authorship: individual,
    summary: T('Bachelor-Projektbericht zu einem eingebetteten Prototyp für Fahrzeugpositionen.', 'Bachelor’s project report on an embedded vehicle-positioning prototype.'),
    objective: T('Die Arbeit untersucht, wie Positionsdaten für ein Fahrzeug erfasst und einem berechtigten Nutzer in verständlicher Form zur Verfügung gestellt werden können.',
      'The report examines how a vehicle position could be acquired and presented in usable form to an authorised user.'),
    methodology: T('Der Entwurf verbindet ein Arduino-basiertes eingebettetes System mit Satellitenpositionierung, Mobilfunk und einer Kartenansicht. Der Bericht beschreibt die Rollen von Datenerfassung, Übertragung und Darstellung und betrachtet den Einsatz für ein solarunterstütztes Fahrzeug als Fallbeispiel.',
      'The design combines an Arduino-based embedded system with satellite positioning, cellular communication and a map view. The report describes the responsibilities of capture, transmission and presentation and considers a solar-assisted vehicle as the application context.'),
    contribution: T('Der Bericht dokumentiert den prototypischen Datenfluss und nennt begrenzte Sicht zum Himmel sowie Mehrwegeffekte als Einschränkungen der Positionsbestimmung. Er liefert keine nachgewiesene Leistungszusage für einen Flottenbetrieb.',
      'The report documents the prototype data flow and names limited sky visibility and multipath as positioning constraints. It does not establish performance for operational fleet use.'),
    relevance: T('Das Beispiel verdeutlicht frühe Erfahrungen mit eingebetteten Schnittstellen, IoT-Datenverarbeitung und Kartenintegration.',
      'The project illustrates early work with embedded interfaces, IoT data handling and map integration.'),
    tags: ['Arduino', 'IoT', 'GNSS', 'Embedded Systems'],
  },
  {
    id: 'seo', title: T('Praktikumsbericht zu SEO-Content-Writing', 'Search Engine Optimization (SEO) Content Writing'),
    sourceTitle: 'Summer Internship Report on Search Engine Optimization (SEO) Content Writing',
    level: 'bachelors', kind: 'internship', status: 'coursework', categories: [], authorship: individual, experiences: ['seo-marketing'],
    summary: T('Bachelor-Praktikumsbericht zu redaktioneller Arbeit und digitalem Marketing.', 'Bachelor’s internship report on editorial work and digital marketing.'),
    objective: T('Der Bericht erläutert, wie redaktionelle Inhalte zur Auffindbarkeit und Verständlichkeit von Informationen für eine Zielgruppe beitragen sollen.',
      'The report explains how editorial content can make information easier for an intended audience to find and understand.'),
    methodology: T('Er behandelt Suchintention, Themen- und Keyword-Recherche, die Strukturierung von Inhalten und die Grundlagen der On-Page-Optimierung im Kontext eines Praktikums.',
      'It discusses search intent, topic and keyword research, content structure and on-page optimisation as part of an internship.'),
    contribution: T('Die Arbeit dokumentiert die redaktionellen Aufgaben und reflektiert deren Bedeutung für die digitale Kommunikation. Sie belegt keine spezifische Ranking- oder Reichweitensteigerung.',
      'The report documents editorial responsibilities and reflects on their role in digital communication. It establishes no specific ranking or reach increase.'),
    relevance: T('Die Arbeit ist im Bereich redaktionelle Kommunikation und digitales Marketing eingeordnet.', 'The work belongs to editorial communication and digital marketing.'),
    tags: ['SEO', 'Content Writing', 'Digital Marketing'],
  },
];
