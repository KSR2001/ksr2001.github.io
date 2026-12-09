import type { BilingualText } from './portfolio-documents';

type EventOverview = {
  edition?: string;
  venue?: BilingualText;
  type?: BilingualText;
  conferencePeriod?: BilingualText;
  period: BilingualText;
  organiser: string;
  programme: string;
  resourceLabel?: BilingualText;
  overview: BilingualText[];
  themes: BilingualText[];
  relevance: BilingualText;
};

const T = (de: string, en: string): BilingualText => ({ de, en });

export const eventOverviews: Record<string, EventOverview> = {
  cysat: {
    edition: 'CYSAT Europe 2026',
    period: T('20.–21. Mai 2026', '20–21 May 2026'),
    organiser: 'CYSEC',
    programme: 'https://wordpress.cysat.eu/program/',
    overview: [
      T('CYSAT Europe 2026 fand im STATION F in Paris statt. CYSEC brachte Fachleute aus Raumfahrt, Cybersicherheit, Forschung und öffentlichen Institutionen zusammen, um technische Risiken und den Schutz ziviler Weltraumsysteme aus mehreren Perspektiven zu betrachten. Das Programm verband Beiträge zur Sicherheit einzelner Missionen mit Diskussionen über Regulierung und die Verantwortung von Betreibern.',
        'CYSAT Europe 2026 took place at STATION F in Paris. CYSEC brought together space operators, cybersecurity practitioners, researchers and public institutions to consider technical risk and the protection of civilian space systems. Its published programme placed mission-level security work alongside discussions of regulation and operator responsibilities.'),
      T('Die Ausgabe behandelte unter anderem Risikomanagement für kleine Satellitenkonstellationen, sichere Satellitenkommunikation und die Resilienz terrestrischer und nicht-terrestrischer Netze. Die Beiträge zeigen, dass der Schutz einer Mission sowohl vom Verhalten im Orbit als auch von Bodenbetrieb, Kommunikationsverbindungen und organisatorischen Entscheidungen abhängt.',
        'The edition covered risk management for small satellite constellations, secure satellite communications and the resilience of terrestrial and non-terrestrial networks. These topics put the focus on the full mission chain: the spacecraft, its communications and ground operations all shape whether a service can keep working when conditions change.'),
    ],
    themes: [
      T('Cybersicherheit von Satelliten und Raumfahrtmissionen', 'Satellite and mission cybersecurity'),
      T('Sichere Satellitenkommunikation', 'Secure satellite communications'),
      T('Resilienz nicht-terrestrischer Netze', 'Non-terrestrial network resilience'),
      T('KI-gestützte Cyberresilienz', 'AI-enabled cyber resilience'),
      T('Regulierung und Zusammenarbeit im Raumfahrtsektor', 'Space-sector regulation and cooperation'),
    ],
    relevance: T('Für mein Forschungsinteresse an Anomalieerkennung und resilienten Weltraumsystemen ist diese Verbindung wichtig: Telemetrie kann auf Abweichungen hinweisen, doch die Bewertung erfordert Kenntnisse über Kommunikation, Mission und Betrieb. Die Themen bilden einen fachlichen Bezugspunkt für meine Literaturarbeiten zu multisensorischer Anomalieerkennung und robusten Satellitennetzen.',
      'This systems perspective connects directly to my interests in anomaly detection and space resilience. Telemetry can flag a departure from expected behaviour, but interpreting it requires mission, communications and operational context. The programme provides context for my literature work on multimodal detection and resilient satellite networks.'),
  },
  afcea: {
    edition: '39. AFCEA Fachausstellung',
    period: T('12.–13. Mai 2026', '12–13 May 2026'),
    organiser: 'AFCEA Bonn e.V.',
    programme: 'https://www.afcea.de/fachausstellung/39-fachausstellung-1205-13052026/programm.html',
    overview: [
      T('Die 39. AFCEA Fachausstellung im World Conference Center Bonn war eine Fachmesse für Informationstechnologie in Verteidigung und öffentlicher Sicherheit. Das offizielle Programm kombinierte eine Ausstellung mit einem Symposium und einer Digital Defence Debate. Der Veranstalter ordnete die Ausgabe in die Digitalisierung und die Zusammenarbeit zwischen Staat, Bundeswehr, Wissenschaft und Industrie ein.',
        'The 39th AFCEA trade exhibition at the World Conference Center Bonn focused on information technology in defence and public security. The official programme combined an exhibition with a symposium and a Digital Defence Debate. The organiser framed the edition around digital transformation and cooperation between government, armed forces, academia and industry.'),
      T('Für die Einordnung technischer Lösungen war die Frage nach dem Übergang von Innovation in den Betrieb besonders relevant. Die Veranstaltung stellte dafür technische Systeme neben institutionelle Anforderungen, digitale Souveränität und die Zusammenarbeit zwischen Organisationen. Diese Perspektive unterscheidet den Nutzen eines Prototyps von den Anforderungen an eine dauerhaft betriebene Infrastruktur.',
        'A recurring programme question was how technical innovation moves into practical use. The event put systems in the context of institutional requirements, digital sovereignty and cooperation across organisations. Those issues matter when deciding whether a prototype can support reliable infrastructure over time.'),
    ],
    themes: [
      T('Informationssysteme für Verteidigung und öffentliche Sicherheit', 'Information systems for defence and public security'),
      T('Digitalisierung und technologische Souveränität', 'Digital transformation and technological sovereignty'),
      T('Überführung technischer Innovation in die Praxis', 'Transfer of technical innovation into practice'),
      T('Zusammenarbeit zwischen Forschung, Verwaltung und Industrie', 'Cooperation among research, government and industry'),
    ],
    relevance: T('Die Themen knüpfen an meine Arbeit mit Simulation, eingebetteten Systemen und digitalen Zwillingen an. Sie geben einen Rahmen für Fragen zur Integration von Sensorik, Software und sicherem Betrieb, etwa wie ein digitaler Zwilling bei der Prüfung von Systemzuständen helfen kann und welche Grenzen ein Modell im praktischen Einsatz hat.',
      'The themes connect with my work on simulation, embedded systems and digital twins. They provide context for questions about safe integration of sensors and software, including how a digital twin might support inspection of system states and what limits a model has in operational use.'),
  },
  'security-meetup': {
    period: T('Mai 2026', 'May 2026'),
    organiser: 'Security Meetup',
    programme: 'https://www.securitymeetup.de/archiv/bonn/',
    resourceLabel: T('Bonner Veranstaltungsarchiv', 'Bonn event archive'),
    overview: [
      T('Die Bonner Ausgabe im Mai 2026 war ein lokaler Netzwerkabend zu IT-Sicherheit und angrenzenden Fachgebieten. Die Veranstaltungsseite des Security Meetup bestätigt die Ausgabe und beschreibt den Austausch in der Community. Ein verlässliches öffentliches Vortragsprogramm für diese Ausgabe war bei der Prüfung nicht verfügbar.',
        'The May 2026 Bonn edition was a local networking evening for IT security and adjacent fields. The Security Meetup listing confirms the edition and describes its community exchange format. A reliable public talk agenda for this particular edition was unavailable during review.'),
    ],
    themes: [
      T('IT-Sicherheit und angrenzende Fachgebiete', 'IT security and adjacent fields'),
      T('Fachlicher Austausch in der lokalen Sicherheitscommunity', 'Technical exchange in the local security community'),
      T('Vernetzung von Menschen mit Interesse an Informationssicherheit', 'Networking around information security'),
    ],
    relevance: T('Das lokale Format passt zu meinem Interesse an praktischer Informationssicherheit und am Austausch darüber, wie Fragestellungen aus Forschung und technischer Praxis verbunden werden können.',
      'The local format is relevant to my interests in practical information security and in how problems from research and engineering practice can inform one another.'),
  },
  'defense-tech': {
    edition: 'European Defense Tech Festival',
    period: T('20.–23. August 2026', '20–23 August 2026'),
    organiser: 'European Defense Tech Hub · HANGAR',
    programme: 'https://events.eurodefense.tech/european-defense-tech-festival-berlin',
    overview: [
      T('Das zur August-Angabe passende Veranstaltungsangebot war das erste European Defense Tech Festival im Berliner Umland. European Defense Tech Hub und HANGAR verbanden Vorführungen und Felderprobung mit Gesprächen zwischen technischen Teams, Anwendern, Industrie und weiteren Beteiligten. Der Veranstalter veröffentlichte einen Rückblick auf diese Ausgabe.',
        'The organiser’s August listing matches the first European Defense Tech Festival in the Berlin area. European Defense Tech Hub and HANGAR combined demonstrations and field testing with discussions among engineering teams, operators, industry and other participants. The organiser also published a recap of this edition.'),
      T('Das Programm befasste sich mit dem Übergang von Prototypen zur Erprobung unter realistischeren Bedingungen. Zu den öffentlich genannten Themen gehörten autonome Systeme, Kommunikation und Sensorik. Der Rahmen machte deutlich, warum Demonstrationen, Rückmeldungen von Anwendern und die Bewertung technischer Grenzen zu einer verantwortungsvollen Entwicklungsarbeit gehören.',
        'The programme addressed how prototypes move into testing under more realistic conditions. Publicly listed themes included autonomous systems, communications and sensors. The event format illustrates the role of demonstrations, operator feedback and evaluation of technical limitations in the development process.'),
    ],
    themes: [
      T('Europäische Verteidigungstechnologie', 'European defence technology'),
      T('Prototypenerprobung und technische Demonstrationen', 'Prototype evaluation and technical demonstrations'),
      T('Autonome Systeme, Sensorik und Kommunikation', 'Autonomous systems, sensing and communications'),
      T('Austausch zwischen Entwicklung, Anwendern und Industrie', 'Exchange among engineering teams, operators and industry'),
    ],
    relevance: T('Für meine Interessen an eingebetteten Systemen und resilienter Infrastruktur ist die Verbindung von Sensorik, Kommunikation und nachvollziehbarer Erprobung relevant. Digitale Zwillinge und Simulation können solche Schritte ergänzen, indem sie Annahmen vor Untersuchungen in physischen Umgebungen sichtbar machen.',
      'The connection between sensing, communications and observable testing is relevant to my interests in embedded systems and resilient infrastructure. Digital twins and simulation can complement those stages by making assumptions visible before evaluation in physical environments.'),
  },
  'berlin-security': {
    edition: '25th Berlin Security Conference',
    period: T('3.–4. November 2026', '3–4 November 2026'),
    organiser: 'Behörden Spiegel',
    programme: 'https://www.euro-defence.eu/wp-content/uploads/2026/09/bsc26_pre_magazin.pdf',
    overview: [
      T('Die 25. Berlin Security Conference war ein Forum für europäische und transatlantische Sicherheits- und Verteidigungspolitik. Das offizielle Konferenzmagazin nennt Litauen als Partnerland der Ausgabe und beschreibt die Zusammenarbeit zwischen EU, NATO, Behörden, Forschung und Industrie als Teil des Konferenzrahmens.',
        'The 25th Berlin Security Conference was a forum for European and transatlantic security and defence policy. Its official conference magazine identifies Lithuania as the partner nation and describes cooperation among the EU, NATO, public institutions, research and industry as part of the conference context.'),
      T('Die Ausgabe setzte Schwerpunkte auf gesellschaftliche und strategische Resilienz, kollektive Sicherheit und zivil-militärische Zusammenarbeit im Cyber- und Informationsraum. Das Konferenzformat verbindet politische Entscheidungen und institutionelle Zusammenarbeit mit der Entwicklung technischer Fähigkeiten.',
        'The edition emphasised societal and strategic resilience, collective security, and civil–military cooperation in the cyber and information domain. Its format places technical capabilities alongside policy decisions and institutional cooperation, helping explain how engineering work fits into wider security planning.'),
    ],
    themes: [
      T('Europäische und transatlantische Sicherheits- und Verteidigungspolitik', 'European and transatlantic security and defence policy'),
      T('Zusammenarbeit zwischen EU und NATO', 'EU and NATO cooperation'),
      T('Gesellschaftliche und strategische Resilienz', 'Societal and strategic resilience'),
      T('Zivil-militärische Zusammenarbeit im Cyber- und Informationsraum', 'Civil–military cooperation in the cyber and information domain'),
    ],
    relevance: T('Die Themen sind für meine Interessen an Cybersicherheit und Raumfahrtsystemen relevant, weil technische Resilienz auch von Zuständigkeiten und organisationsübergreifender Zusammenarbeit abhängt. Die Konferenz bietet einen politischen und organisatorischen Kontext für diese Forschungsfragen.',
      'The themes are relevant to my interests in cybersecurity and aerospace systems because technical resilience also depends on responsibilities and cooperation across organisations. The conference provides a policy and institutional context for those research questions.'),
  },
  fossgis: {
    venue: T('Institut für Geoinformatik (ifgi), Universität Münster', 'Institute for Geoinformatics (ifgi), University of Münster'),
    type: T('Konferenzbegleitender Open-Source-Geoinformatik-Hackathon', 'Conference-associated open-source geospatial hackathon'),
    period: T('24.–25. März 2025', '24–25 March 2025'),
    conferencePeriod: T('26.–29. März 2025', '26–29 March 2025'),
    organiser: 'FOSSGIS e.V. / ifgi',
    programme: 'https://fossgis-konferenz.de/2025/socialevents/ifgiHACK.php',
    resourceLabel: T('Offizielle Informationen zum Hackathon', 'Official hackathon information'),
    overview: [
      T('Ich nahm am #ifgiHACK25 teil, einem Open-Source-Geoinformatik-Hackathon im Vorfeld der FOSSGIS-Konferenz 2025. Die Veranstaltung am Institut für Geoinformatik brachte die Geodaten-Community zusammen, um in Arbeitsgruppen an offenen Software- und Datenaufgaben zu arbeiten.',
        'I attended #ifgiHACK25, an open-source geospatial hackathon held ahead of the FOSSGIS 2025 conference. The event at the Institute for Geoinformatics invited the community to work in groups on open software and data challenges.'),
      T('Durch Projekte und Forschungsposter anderer Teilnehmender lernte ich Anwendungen in der Geodatenwissenschaft, der Umweltsensorik und im Internet der Dinge kennen. Die Beiträge gaben mir Einblicke in Geodaten-Workflows und kollaborative, forschungsorientierte Prototypen.',
        'Exploring projects and research posters by other participants gave me a closer look at applications in geospatial data science, environmental sensing and the Internet of Things. Their work offered insight into spatial-data workflows and collaborative, research-oriented prototyping.'),
    ],
    themes: [
      T('Quelloffene Geoinformationssoftware und offene Geodaten', 'Open-source geospatial software and open geospatial data'),
      T('Kollaborative Entwicklung und Geodaten-Workflows', 'Collaborative development and spatial-data workflows'),
      T('Persönlicher Lernschwerpunkt: IoT und Umweltsensorik', 'Personal learning focus: IoT and environmental sensing'),
    ],
    relevance: T('Die Veranstaltung ergänzte mein Studium der Geoinformatik und meine Arbeit mit IoT-Sensoren, räumlicher Datenanalyse und digitalen Zwillingen. Sie gab mir einen Einblick, wie die Open-Source-Geodaten-Community praktische räumliche Fragestellungen bearbeitet.',
      'The hackathon complemented my studies in geoinformatics and my work with IoT sensors, spatial analysis and digital twins. It showed me how the open-source geospatial community approaches practical spatial problems.'),
  },
};
