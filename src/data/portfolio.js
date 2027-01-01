import { academicGrades, education } from './education-overviews.ts';
import { experienceOverviews, internshipProjectGrade, relatedExperienceProjectIds } from './experience-overviews.ts';

// Owner-approved Version 10 content. Collection IDs and display order are stable.
export const githubBase = 'https://github.com/KSR2001/'
export const linkedInUrl = 'https://www.linkedin.com/in/kuldeep-singh-rajput/';

const T = (de, en) => ({ de, en });

export const profile = {grades:{...academicGrades,internshipProject:internshipProjectGrade},languages:[{name:T('Deutsch','German'),level:'B1',enrolment:T('Derzeit in einem B2-Kurs eingeschrieben','Currently enrolled in a B2 course')},{name:T('Englisch','English'),level:'C1'},{name:'Hindi',level:T('Muttersprache','Native')}]};

export const cats = [
  {
    id: 'cyber', icon: 'shield-check', title: T('Cybersicherheit', 'Cybersecurity'),
    desc: T('ICS-/OT-Sicherheit, IAM-Validierung, Cybersecurity-GRC, kritische Infrastrukturen, Bedrohungsanalyse und Cyberabwehr', 'ICS/OT security, IAM validation, cybersecurity GRC, critical infrastructure, threat analysis and cyber defence'),
    skills: ['ICS/OT', 'IAM / IGA', 'Keycloak', 'OIDC / PKCE', 'RBAC', 'DevSecOps',
      T('Autorisierungsvalidierung', 'Authorization validation'),
      'NIST CSF 2.0', 'MITRE ATT&CK', 'ISO 27001 / GRC',
      T('Risikoneubewertung & Audit-Trail', 'Risk reassessment & audit trail'),
      T('Bedrohungsintelligenz', 'Threat intelligence'),
      'AI Red Teaming', T('ML-basierte Anomalieerkennung', 'ML-based anomaly detection'),
      T('Angriffsklassifikation', 'Attack classification'), 'Linux', 'Networking',
      T('Web-Penetrationstests', 'Web penetration testing')],
    courseworkSkills: ['Python', 'SQL', 'SIEM', 'IDS', 'SOC', 'Splunk', 'Google SecOps (Chronicle)', 'Suricata',
      'Nmap', 'Wireshark', 'tcpdump', 'Windows PowerShell', 'Microsoft Defender', 'Microsoft Sentinel', 'Microsoft Entra ID',
      'IAM', 'MFA', 'SSO', 'RBAC', 'NIST CSF / RMF', 'OWASP', 'MITRE ATT&CK', 'SOAR',
      T('Bedrohungsmodellierung', 'Threat modelling'), T('Schwachstellenbewertung', 'Vulnerability assessment'),
      T('Sicherheitsrisikomanagement', 'Security risk management'), T('Sicherheitsaudits', 'Security auditing'),
      T('Netzwerksicherheit und Systemhärtung', 'Network security and system hardening'),
      T('Cloud- und Endgerätesicherheit', 'Cloud and endpoint security'), T('Kryptografie', 'Cryptography'),
      T('Vorfallsreaktion', 'Incident response'), T('Sicherheitsautomatisierung', 'Security automation'),
      T('Sicherheitsrichtlinien und Compliance', 'Security policies and compliance')],
  },
  {
    id: 'ai', icon: 'neural-network', title: T('Agentische KI & maschinelles Lernen', 'Agentic AI & Machine Learning'),
    desc: T('KI-Agenten, Deep Learning, Computer Vision und Zeitreihenanalyse', 'AI agents, deep learning, computer vision and time-series analysis'),
    skills: ['Python', 'PyTorch', 'TensorFlow', 'scikit-learn', 'Computer Vision', 'R',
      T('Zeitreihenanalyse', 'Time-series analysis'), T('Anomalieerkennung', 'Anomaly detection'),
      T('Semantische Segmentierung', 'Semantic segmentation'), 'Kalman Filter'],
    courseworkSkills: ['Agentic AI', 'Generative AI', 'Claude Code', 'Claude Cowork', 'Claude Design', 'Google Gemini',
      'Prompt Engineering', 'Few-shot prompting', 'Model Context Protocol (MCP)',
      T('Kontextverwaltung', 'Context management'), T('Agenten-Workflows und Plugins', 'Agent workflows and plugins'),
      T('Subagenten und Agententeams', 'Subagents and agent teams'), T('KI-gestützte Arbeitsabläufe', 'AI-assisted workflows'),
      T('Ergebnisbewertung und menschliche Kontrolle', 'Output evaluation and human oversight'),
      T('Verantwortungsvolle KI', 'Responsible AI'), 'NumPy', 'pandas', 'NLP', 'Transformer',
      T('Neuronale Netze und CNNs', 'Neural networks and CNNs'), T('Modellbewertung und -optimierung', 'Model evaluation and optimisation'),
      T('Lineare Algebra und Analysis', 'Linear algebra and calculus'), T('Wahrscheinlichkeitsrechnung und Statistik', 'Probability and statistics'),
      'PCA', 'MLOps', 'MLflow', 'DVC', 'Docker', 'Apache Airflow', 'BentoML', 'Hugging Face',
      T('Modellregistrierung', 'Model registry'), T('Modellüberwachung', 'Model monitoring')],
  },
  {
    id: 'space', icon: 'satellite', title: T('Luft- & Raumfahrt und Geodatenwissenschaft', 'Aerospace & Geospatial Data Science'),
    desc: T('Satellitensicherheit, Weltraumlage, GIS, Fernerkundung und räumliche Datenanalyse', 'Satellite security, space situational awareness, GIS, remote sensing and spatial data analysis'),
    skills: ['QGIS', 'ArcGIS', 'GeoPandas', 'PostGIS', 'PostgreSQL', 'NetworkX', 'OSMnx', 'Cesium',
      T('Fernerkundung', 'Remote sensing'), T('Veränderungserkennung', 'Change detection'),
      T('Räumliche Netzwerkanalyse', 'Spatial network analysis'), T('Geostatistik und räumliche Interpolation', 'Geostatistics and spatial interpolation'),
      T('Forschung zu Satellitentelemetrie', 'Satellite telemetry research'), T('Forschung zu HF-Sicherheit', 'RF security research'),
      T('Weltraumlage und Bahnbeobachtung', 'Space situational awareness and orbital observations'), T('LEO-Resilienz', 'LEO resilience')],
    courseworkSkills: ['Python', 'NumPy', 'pandas', 'scikit-learn', 'TensorFlow', 'PyTorch',
      T('Statistische Inferenz', 'Statistical inference'), T('Wahrscheinlichkeitsverteilungen', 'Probability distributions'),
      T('Vektor- und Matrixoperationen', 'Vector and matrix operations'), T('Dimensionsreduktion (PCA)', 'Dimensionality reduction (PCA)'),
      T('Neuronale Netze und CNNs', 'Neural networks and CNNs'), T('Modellauswahl und -bewertung', 'Model selection and evaluation')],
  },
  {
    id: 'cloud', icon: 'cloud-identity', title: T('IAM & Cloud', 'IAM & Cloud'),
    desc: T('Cloud-Architektur, sichere Cloud-Workloads, Automatisierung und Bereitstellung', 'Cloud architecture, secure workloads, automation and deployment'),
    skills: ['Git', 'Python', 'SQL'],
    courseworkSkills: ['AWS', 'Microsoft Azure', 'AWS Well-Architected Framework', 'AWS IAM', 'Amazon EC2', 'AWS Lambda',
      'Amazon ECS', 'Amazon S3', 'Amazon RDS', 'Amazon DynamoDB', 'AWS CLI', 'AWS CloudFormation',
      'AWS Systems Manager', 'AWS Config', 'Amazon CloudWatch', 'Amazon API Gateway', 'Amazon QuickSight',
      'Microsoft Entra ID', 'Microsoft Defender', 'Microsoft Sentinel', 'IAM', 'MFA / SSO', 'RBAC',
      'DevOps', 'Infrastructure as Code (IaC)', 'Docker', 'CI/CD', 'GitHub Actions', 'Amazon SageMaker',
      'Apache Airflow', 'ETL', 'Grafana', 'PostgreSQL',
      T('Cloud-Sicherheitsrichtlinien', 'Cloud security policies'), T('Cloud-Automatisierung', 'Cloud automation'),
      T('Cloud-Datenbanken', 'Cloud databases'), T('Workload-Support', 'Workload support'),
      T('Cloud-Architektur und Lösungsdesign', 'Cloud architecture and solution design'),
      T('Überwachung und Bereitstellung', 'Monitoring and deployment')],
  },
  {
    id: 'twin', icon: 'iot-sensor', title: T('Digitale Zwillinge & IoT', 'Digital Twins & IoT'),
    desc: T('3D-Simulation, Sensorintegration, räumliche Interpolation und virtuelle Umgebungen', '3D simulation, sensor integration, spatial interpolation and virtual environments'),
    skills: ['Unity', 'C#', 'ESP32', 'Arduino', 'senseBox', 'NavMesh', 'BIM', 'NVIDIA Omniverse',
      T('3D-Modellierung', '3D modelling'), T('Sensorintegration', 'Sensor integration'),
      T('Umweltmonitoring (CO₂ und Temperatur)', 'Environmental monitoring (CO₂ and temperature)'),
      'Inverse Distance Weighting (IDW)', T('Datenvisualisierung', 'Data visualisation'),
      T('Industrielle Prozesssimulation', 'Industrial process simulation')],
    courseworkSkills: [T('IoT-Grundlagen', 'IoT fundamentals'), T('Vernetzte Geräte', 'Connected devices'),
      T('Konzepte der Geräteprogrammierung', 'Device programming concepts'), T('Datenerfassung und -analyse', 'Data collection and analysis'),
      T('Automatisierung', 'Automation'), T('Bewusstsein für IoT-Sicherheit', 'IoT security awareness'),
      T('Digitale Transformation', 'Digital transformation')],
  },
  {
    id: 'dev', icon: 'git-branch', title: T('Softwareentwicklung & Projektmanagement', 'Software Engineering & Project Management'),
    desc: T('Forschungssoftware, Webentwicklung, APIs und agile Projektarbeit', 'Research software, web development, APIs and agile project delivery'),
    skills: ['Python', 'JavaScript', 'HTML', 'CSS', 'Flask', 'R Shiny', 'Git', 'Docker', 'SQL', 'Codex', 'Claude', 'Blockly',
      T('API-Entwicklung', 'API development'), T('Datenanalyse und Dashboards', 'Data analysis and dashboards')],
    courseworkSkills: [T('Projektinitiierung und Zieldefinition', 'Project initiation and goal definition'),
      T('Projektauftrag', 'Project charter'), 'RACI', 'SMART goals', T('Projektumfang', 'Project scope'),
      T('Projektplanung und Durchführung', 'Project planning and execution'), T('Terminplanung und Meilensteine', 'Scheduling and milestones'),
      T('Budgetplanung', 'Budget planning'), T('Stakeholder-Analyse und Kommunikation', 'Stakeholder analysis and communication'),
      T('Risikomanagement', 'Risk management'), T('Qualitätsmanagement', 'Quality management'),
      T('Änderungsmanagement', 'Change management'), T('Fortschrittskontrolle und Statusberichte', 'Progress tracking and status reporting'),
      T('Projektdokumentation', 'Project documentation'), 'Agile', 'Scrum', 'Waterfall', 'User Stories', 'Product Backlog', 'Sprint Planning',
      'Claude Code', 'Claude Cowork', 'CI/CD', 'GitHub Actions', 'Infrastructure as Code (IaC)',
      T('Anwendungsentwicklung auf AWS', 'Application development on AWS'), T('Produktentwicklung und Innovation', 'Product development and innovation')],
  },
];

/** @typedef {{ en: string, de: string }} LocalizedText */
/**
 * @typedef {object} Project
 * @property {string} id
 * @property {LocalizedText} title
 * @property {LocalizedText} sub
 * @property {LocalizedText} desc
 * @property {LocalizedText} [detail]
 * @property {string[]} cat
 * @property {string[]} tags
 * @property {string} art
 * @property {string} [repo]
 * @property {string} [repo2]
 * @property {import('./project-repositories').ProjectRepository[]} [repositories]
 * @property {boolean} [restricted]
 * @property {import('../scripts/video').Video | null} [media]
 * @property {import('./project-thumbnails').ProjectThumbnail | null} [thumbnail]
 */
/** @type {Project[]} */
export const projects = [
// Confirm clearance for the BSI repositories, thumbnail and footage before pushing this record.
{id:'bhs',title:T('Flughafen-Gepäckfördersystem','Airport Baggage Handling System'),sub:T('Masterarbeit mit dem BSI','Master’s thesis with BSI'),desc:T('Simulationsgestützte ICS/OT-Anomalieerkennung und Unity-Digital-Twin-Visualisierung.','Simulation-driven ICS/OT anomaly detection and Unity digital-twin visualisation.'),detail:T(`Entwicklung einer kontrollierten Forschungspipeline: synthetisches Prozessverhalten, raumzeitliche Datenfenster, ML/DL-Anomalieerkennung und Angriffsklassifikation. Laufende Simulationsausgaben wurden mit einer Unity-Umgebung verbunden. Masterarbeitsnote: ${profile.grades.thesis}.`,`Developed a controlled research pipeline: synthetic process behaviour, spatiotemporal windows, ML/DL anomaly detection and attack classification. Live simulation output was integrated with a Unity environment. Thesis grade: ${profile.grades.thesis.replace(',', '.')}.`),cat:['cyber','ai','twin','space'],tags:['Python','Unity','ML/DL','ICS/OT'],art:'network',restricted:true,media:{type:'google-drive',fileId:'1iV6qbu4FeMz8gd3BeDgkF0C8kQvjsYWd'},thumbnail:{
  src:'/assets/projects/baggage-handling.webp',
  alt:T('Unity-Simulation einer Flughafengepäckförderanlage mit Personal und Gepäckstücken','Unity simulation of an airport baggage conveyor with workers and bags'),
  kind:'screenshot',
},repositories:[
  {label:T('GitHub (Teil 1)','GitHub (Part 1)'),url:'https://github.com/KSR2001/BSI_BHS_Thesis_Aviation'},
  {label:T('GitHub (Teil 2)','GitHub (Part 2)'),url:'https://github.com/KSR2001/BHS_THESIS_UNITY'},
]},
{id:'geofintrust',title:T('GeoFinTrust — Georäumliches Identitäts- & Betrugsanalyse-Framework','GeoFinTrust — Geospatial Identity & Fraud Investigation Framework'),sub:T('IAM, Geospatial Risk & Fraud Governance','IAM, Geospatial Risk & Fraud Governance'),desc:T('Offline-fähiges Forschungs- und Analyse-Framework für geospatiale Identitätsrisiken, Betrugsermittlung und IAM/GRC – mit realer Regionalgeografie, synthetischer Banksimulation, Point-in-Time-Replay und CPU-basierten Sequenzmodellen (Phasen 00–13 abgeschlossen, synthetische Forschung).','Offline-first geospatial identity-risk, fraud investigation, and IAM/GRC research framework combining real regional geography, synthetic banking simulation, point-in-time replay, and CPU-only sequence models (Phases 00–13 complete, synthetic research).'),detail:T('Lokal betreibbares Forschungs-Framework in Python 3.12 und PostGIS 3.7 (Phasen 00–13, 210/210 bestandene Tests) mit NRW-/OSM-Offline-Geodaten, Row-Level Security, Two-Cutoff-Analyseoberfläche (GF-017) und CPU-basierten PyTorch-Sequenzmodellen.','Self-hosted Python 3.12 and PostGIS 3.7 research framework (Phases 00–13, 210/210 passing tests) with offline NRW/OSM geography, Row-Level Security, two-cutoff analyst workstation (GF-017), and CPU-only PyTorch sequence models.'),cat:['cyber','cloud','ai','space','dev'],tags:['Python 3.12','PostGIS','IAM / RLS','FastAPI','PyTorch CPU','Geospatial GIS'],repo:'GeoFinTrust',art:'map',media:{type:'google-drive',fileId:'1i88Clf8lrava2XtodnyWBwjoQU4Ngzsp'},thumbnail:{
  src:'/assets/projects/geofintrust.webp',
  alt:T('GeoFinTrust-Offline-Untersuchungsworkstation (Phase 10) mit Karte des NRW-Korridors Münster–Dortmund, Singapur-VPN-Referenzeinsatz, Zeitachsen-Replay für Fall GF-017 und Kennzahlen zum 5-Modelle-CPU-Benchmark','GeoFinTrust Phase 10 offline investigation workstation showing the Münster–Dortmund NRW corridor map, Singapore VPN endpoint inset, timeline replay for case GF-017, and 5-model CPU benchmark metrics'),
  kind:'screenshot',
}},
{id:'accessproof',title:T('AccessProof — IAM-Sicherheitsvalidierungs-Framework','AccessProof — IAM Security Validation Framework'),sub:T('IAM-Sicherheit & DevSecOps','IAM Security & DevSecOps'),desc:T('Lokal betriebenes IAM-Validierungs-Framework zum unabhängigen Vergleich von Soll-Policy, Keycloak-Rollenvererbung und realer API-Autorisierung.','Local-first IAM validation framework comparing independent expected policy, Keycloak role inheritance, and real API authorization enforcement.'),detail:T('Validiert 48 Autorisierungsfälle über 5 synthetische Identitäten, 6 Geschäftsrollen und 8 geschützte API-Operationen mit echten OIDC-PKCE-Tokens, herkunftsbasierter Drift-Erkennung, bereinigten JSON/CSV-Exporten und 487 automatisierten Tests.','Validates 48 authorization cases across 5 synthetic identities, 6 business roles, and 8 protected API operations using real OIDC + PKCE tokens, provenance-aware drift tracking, sanitized JSON/CSV exports, and 487 automated tests.'),cat:['cyber','cloud','dev'],tags:['Python','FastAPI','Keycloak','OIDC / PKCE','RBAC','Docker'],repo:'AccessProof',art:'network',media:{type:'google-drive',fileId:'1mt8liGtNE1plYFBnXTYNyYeDOv_nAdyO'},thumbnail:{
  src:'/assets/projects/accessproof.webp',
  alt:T('AccessProof-Dashboard zur Erkennung von Permission Drift mit Snapshot-Vergleich und Rollenherkunft','AccessProof dashboard showing permission drift detection with snapshot comparison and role provenance'),
  kind:'screenshot',
}},
{id:'threat2risk',title:T('Threat2Risk — Lokale, nachweisbasierte Cybersecurity-GRC-Workbench','Threat2Risk — Local Evidence-Linked Cybersecurity GRC Workbench'),sub:T('Cybersecurity-GRC & Risikoneubewertung','Cybersecurity GRC & Risk Assessment'),desc:T('Bedrohungsintelligenz in nachvollziehbare, unternehmensspezifische Risikoneubewertungen und prüfbare Änderungen am Risikoregister übersetzen.','Turning threat intelligence into auditable, organization-specific risk reassessments and reviewable register changes.'),detail:T('Lokal ausführbare Python-3.12-GRC-Workbench mit SQLite-FTS5/BM25-Wissensbasis, deterministischer Risikoneubewertung, unveränderlicher Audit-Historie, 14-Blatt-Excel-/JSON-/Markdown-Reporting und 74 automatisierten Tests.','Locally runnable Python 3.12 GRC workbench with SQLite FTS5/BM25 provenance knowledge base, deterministic risk reassessment, immutable audit history, 14-sheet Excel/JSON/Markdown reporting, and 74 automated tests.'),cat:['cyber','dev'],tags:['Python','SQLite FTS5','Streamlit','NIST CSF 2.0','MITRE ATT&CK','GRC'],repo:'Threat2Risk',art:'chart',media:{type:'google-drive',fileId:'1DHWBpgCefbAG9emr-lSYT6RECHUDMFjp'},thumbnail:{
  src:'/assets/projects/threat2risk.webp',
  alt:T('Threat2Risk-Workbench mit Gegenüberstellung von Baseline- und Entwurfs-Risikoheatmaps für die synthetische Fallstudie WurstCase Robotics GmbH','Threat2Risk workbench comparing original baseline and scored active draft residual risk heatmaps for the synthetic WurstCase Robotics GmbH case study'),
  kind:'screenshot',
}},
{id:'satellite',title:T('Satellitenbildvorhersage','Satellite Image Prediction'),sub:T('Fernerkundung & KI','Remote sensing & AI'),desc:T('Deep-Learning-Workflow zur semantischen Segmentierung von Satellitenbildern.','Deep-learning workflow for semantic segmentation of satellite imagery.'),cat:['space','ai'],tags:['Deep Learning','Remote Sensing'],repo:'Deep_Learning__satellite_image_prediction_change_detection',art:'map',thumbnail:{
  src:'/assets/projects/satellite-image-prediction.webp',
  alt:T('Satellitenbildvorhersage mit einer Maske und einer farbigen Vorhersagekarte','Satellite image prediction showing a mask and a coloured prediction map'),
  kind:'screenshot',
}},
{id:'iot',title:T('IoT-Umweltmonitoring','IoT Environmental Monitoring'),sub:T('ESP32 & 3D-Digital-Twin','ESP32 & 3D digital twin'),desc:T('ESP32-basierte CO₂- und Temperaturmessung mit OLED-Anzeige und Datenübertragung.','ESP32-based CO₂ and temperature sensing with an OLED readout and data transmission.'),cat:['twin','ai'],tags:['ESP32','Unity','C#'],repo:'ESP32-Arduino-Co2Temp-Project',repo2:'3DInterpolation_DigitalTwin_SenseBox_Project',art:'cube',media:{type:'google-drive',fileId:'1_Iy7cdIYgsirKPrXe1gfZGrp3bcBgc2t'},thumbnail:{
  src:'/assets/projects/iot-monitoring.webp',
  alt:T('Prototypen zur Umgebungsüberwachung mit verkabelten Sensorplatinen in Gehäusen','Environmental monitoring prototypes with wired sensor boards in enclosures'),
  kind:'screenshot',
}},
{
  id:'sensebox-interpolation',
  title:T('Digitaler Zwilling mit räumlicher 3D-Interpolation','3D Spatial Interpolation Digital Twin'),
  sub:T('Räumliche Interpolation & IoT-Digital-Twin','Spatial interpolation & IoT digital twin'),
  desc:T('Interaktiver Unity-Zwilling mit SenseBox-Daten, inverser Distanzgewichtung (IDW) im 3D-Raum und 2D-Heatmaps für CO₂ und Temperatur.','Interactive Unity digital twin with SenseBox readings, 3D inverse distance weighting (IDW) and 2D heatmap slices for CO₂ and temperature.'),
  detail:T('Ergänzt das IoT-Umweltmonitoring um die räumliche Auswertung von CO₂- und Temperaturmesswerten mehrerer ESP32-SenseBoxen. Der interaktive digitale Zwilling des IfGI in Unity zeigt Messwerte direkt an den Sensorstandorten. Inverse Distanzgewichtung (IDW) nutzt 3D-Abstände zu Sensoren, um Werte auf einer gewählten Schnittebene zu schätzen. Die Oberfläche zeigt farbcodierte Rasterzellen für CO₂ oder Temperatur.','Extends the IoT monitoring work by visualising CO₂ and temperature measurements from multiple ESP32 SenseBox sensors in space. The interactive IfGI digital twin in Unity maps readings directly at sensor locations. Inverse distance weighting (IDW) uses 3D distances to estimate values on a selected slice. The interface renders colour-coded grid cells for CO₂ or temperature.'),
  cat:['twin','space'],
  tags:['Unity','ESP32','SenseBox','IDW','C#','IoT','3D Visualisation'],
  repo:'3DInterpolation_DigitalTwin_SenseBox_Project',
  art:'cube',
  thumbnail:{
    src:'/assets/projects/sensebox-3d-interpolation.webp',
    alt:T('Unity-Szene mit farbcodierter räumlicher CO₂-Interpolation und Auswahl der Schnittebene','Unity scene with colour-coded spatial CO₂ interpolation and a slice selector'),
    kind:'screenshot',
  },
},
{id:'tinysat',title:T('TinySat','TinySat'),sub:T('Miniaturmodell für Erdbeobachtung','Miniature Earth observation model'),desc:T('ESP32/IoT-Modell zur Untersuchung von Fernerkundung und Veränderungserkennung.','ESP32/IoT model exploring remote sensing and change detection.'),cat:['space','twin'],tags:['ESP32','IoT','Remote Sensing'],repo:'tinysat',art:'orbit',thumbnail:{
  src:'/assets/projects/tinysat.webp',
  alt:T('TinySat-Projektposter mit dem Erdbeobachtungsmodell und seinen Sensoren','TinySat project poster showing the Earth observation model and its sensors'),
  kind:'illustration',
}},
{id:'street',title:T('GeoGami Straßenmorphologie','GeoGami Street Morphology'),sub:T('Räumliche Netzwerkanalyse','Spatial network analysis'),desc:T('Reproduzierbare Analyse editierbarer Straßennetze, gewichteter Graphen und Straßenorientierung.','Reproducible analysis of editable street networks, weighted graphs and street orientation.'),cat:['space','dev'],tags:['QGIS','Python','NetworkX','OSMnx'],repo:'geogami-qgis-street-morphology',art:'map',thumbnail:{
  src:'/assets/projects/geogami-street-morphology.webp',
  alt:T('QGIS-Karte eines Straßennetzes mit farbigen Linien und Knoten','QGIS map showing a street network with coloured lines and nodes'),
  kind:'screenshot',
}},
{id:'zebra',title:T('Zebrafisch-Tracking','Zebrafish Tracking'),sub:T('Computer Vision','Computer vision'),desc:T('Tracking-API für Laborvideos mit Kalman-Filterung, Heatmaps und Trajektorien über die Zeit.','Tracking API for laboratory video with Kalman filtering, heatmaps and trajectory plots over time.'),cat:['ai','dev'],tags:['Computer Vision','Kalman Filter','Python'],repo:'Zebra_fish_tracking_ComVis',art:'track',media:{type:'google-drive',fileId:'1_abGGxXzNIGCLDlmrVaq-lDz9RnFBKnk'},thumbnail:{
  src:'/assets/projects/zebrafish-tracking.webp',
  alt:T('Zebrafischbecken mit farbigen Bewegungsbahnen','Zebrafish tank with colour-coded tracking paths'),
  kind:'screenshot',
}},
{id:'dashboard',title:T('GeoGami Analysedashboard','GeoGami Analytics Dashboard'),sub:T('Location Intelligence','Location intelligence'),desc:T('R-Shiny-Dashboard zur Analyse und Visualisierung von Forschungsdaten.','R Shiny dashboard for analysis and visualisation of research game data.'),cat:['space','dev'],tags:['R Shiny','R','JavaScript'],repo:'geogami-dashboard',art:'chart',media:{type:'google-drive',fileId:'1a-et_VlNdMAxyV3p8oF0WmsyyT9NPnSf'},thumbnail:{
  src:'/assets/projects/geogami-dashboard.webp',
  alt:T('GeoGami-Dashboard mit Karte, aufgezeichneten Routen und Filtern','GeoGami dashboard showing a map, route traces and filters'),
  kind:'screenshot',
}},
{id:'school',title:T('3D-Schulumgebung','3D School Environment'),sub:T('Fahrzeug- & Fußgängersimulation','Vehicle & pedestrian simulation'),desc:T('Unity-Simulation mit Bussen, Autos und Fußgängern auf konfigurierten Wegpunktrouten.','Unity simulation with buses, cars and pedestrians following configured waypoint routes.'),cat:['twin','dev'],tags:['Unity','C#','NavMesh'],repo:'SchoolEnv_Buses',art:'cube',media:{type:'google-drive',fileId:'1X-ad9a-K7ncpvi1dkJRIy8BV53-4Xl6t'},thumbnail:{
  src:'/assets/projects/school-environment.webp',
  alt:T('Fahrsimulation mit einem gelben Auto an einer Kreuzung im Schulumfeld','Driving simulation showing a yellow car at an intersection in the school environment'),
  kind:'screenshot',
}},
{id:'breeze',title:T('BreezePlan API','BreezePlan API'),sub:T('Webentwicklung','Web development'),desc:T('API zur Empfehlung von Outdoor-Aktivitäten.','API for recommending outdoor activities.'),cat:['dev'],tags:['Python','JavaScript','API'],repo:'Breezeplan-api',art:'network',thumbnail:{
  src:'/assets/projects/breezeplan.webp',
  alt:T('BreezePlan-Empfehlungsfenster für einen Fotospaziergang','BreezePlan recommendation window for a photography walk'),
  kind:'screenshot',
}},
{id:'spockly',title:T('SPOCKLY Python','SPOCKLY Python'),sub:T('Visuelle räumliche Programmierung','Visual spatial programming'),desc:T('Räumliche Datenwissenschaft mit Blockly und Python.','Spatial data science using Blockly and Python.'),cat:['space','dev'],tags:['Blockly','Python','JavaScript'],repo:'Spockly-Python',art:'map',media:{type:'google-drive',fileId:'1ckEVy2071F8LdBWTgsJb8zjqXl0YdKZx'},thumbnail:{
  src:'/assets/projects/spockly.webp',
  alt:T('SPOCKLY-Editor mit visuellen Codeblöcken und einer Kartenvorschau','SPOCKLY editor with visual code blocks and a map preview'),
  kind:'screenshot',
}},
{id:'racing',title:T('Car Racing PyGame','Car Racing PyGame'),sub:T('Interaktives Python-Spiel','Interactive Python game'),desc:T('Multiplayer-Rennspiel mit Fahrzeugsteuerung, Kollisionserkennung und Level-System.','Multiplayer racing game with vehicle controls, collision detection and a level system.'),cat:['dev'],tags:['Python','PyGame'],repo:'Car_Racing_Pygame_ITSP',art:'track',thumbnail:{
  src:'/assets/projects/car-racing.webp',
  alt:T('Autorennspiel mit Rennstrecke und Ergebnisanzeige','Car racing game showing a circuit and the results screen'),
  kind:'screenshot',
}}];

export const papers = [
  {n:'01',title:'AI-Driven Multimodal Anomaly Detection for Space Systems',code:'MSC-ADF',desc:T('Unsicherheitsbewusste Sensorfusion, Anomalieerkennung und Ursachendifferenzierung.','Uncertainty-aware multimodal fusion, anomaly detection and cause differentiation.'),focus:T('Satellitentelemetrie, Orbitdynamik und RF-Sicherheit','Satellite telemetry, orbital dynamics and radio-frequency security')},
  {n:'02',title:'AI-Enabled Space Situational Awareness',code:'UP-SAF',desc:T('Orbitvorhersage, heterogene Sensorik und Bewertung von Annäherungsrisiken.','Orbital prediction, heterogeneous sensing and proximity-risk assessment.'),focus:T('Weltraumlage, multisensorische Fusion und Annäherungsrisiken','Space situational awareness, multisensor fusion and proximity risk')},
  {n:'03',title:'Resilient Architectures for LEO Mega-Constellations',code:'IRA-LEO',desc:T('Temporale Netzwerke, fehlertolerantes Routing und Dienstresilienz.','Temporal networks, fault-tolerant routing and service resilience.'),focus:T('Dynamische Netztopologien und cybersicherheitsbewusste Konnektivität','Dynamic network topologies and cybersecurity-aware connectivity')},
];

/** @type {import('./experience-overviews').Experience[]} */
export const jobs = [
  {id:'bsi-thesis',grade:'thesis',date:'01/2026 – 07/2026',duration:T('6 Monate','6 Months'),employment:T('Masterarbeit | Vollzeit','Thesis | Full-Time'),title:T('Masterand – ICS/OT-Cybersicherheit & ML','Master’s Thesis Researcher – ICS/OT Cybersecurity & ML'),org:'BSI · Bonn',desc:T(`Kontrollierte BHS-Simulation, Anomalieerkennung und digitaler Zwilling. Note: ${profile.grades.thesis}.`,`Controlled BHS simulation, anomaly detection and digital twin. Grade: ${profile.grades.thesis.replace(',', '.')}.`),project:'bhs',overview:experienceOverviews.bsiThesis},
  {id:'student-research',date:'10/2025 – 09/2026',duration:T('1 Jahr','1 Year'),employment:T('Teilzeit','Part-Time'),title:T('Studentische Hilfskraft (Geodatenwissenschaft)','Student Research Assistant (Geospatial Data Science)'),org:T('Spatial Intelligence Lab · Universität Münster','Spatial Intelligence Lab · University of Münster'),desc:T('IoT-Sensorik, CO₂- und Temperaturvorhersage, R-Shiny-Analysen und Unity/3D/VR.','IoT sensing, CO₂ and temperature forecasting, R Shiny analytics and Unity/3D/VR.'),overview:experienceOverviews.studentResearch},
  {id:'geospatial-internship',grade:'internshipProject',date:'04/2025 – 09/2025',duration:T('6 Monate','6 Months'),employment:T('Praktikum | Vollzeit','Internship | Full-Time'),title:T('Geospatial Data Analyst','Geospatial Data Analyst'),org:T('Spatial Intelligence Lab · Universität Münster','Spatial Intelligence Lab · University of Münster'),desc:T(`Sensorintegration, digitale Zwillinge und Geodatenanalyse. Projektnote: ${profile.grades.internshipProject}.`,`Sensor integration, digital twins and geospatial analytics. Project grade: ${profile.grades.internshipProject.replace(',', '.')}.`),overview:experienceOverviews.geospatialInternship},
  {id:'programming-tutor',date:'04/2023 – 03/2024',duration:T('1 Jahr','1 Year'),employment:T('Teilzeit','Part-Time'),title:T('Programmier-Tutor','Programming Tutor'),org:'ZugZwang Academy',desc:T('Unterricht von Schulkindern in Programmierkonzepten.','Taught programming concepts to schoolchildren.')},
  {id:'web-developer',grade:'webInternship',date:'01/2023 – 07/2023',duration:T('6 Monate','6 Months'),employment:T('Praktikum | Vollzeit','Internship | Full-Time'),title:T('Webentwickler','Web Developer'),org:'Bhawani Bhog Private Limited',desc:T(`Python/Flask-Webanwendung. Projektnote: ${academicGrades.webInternship}.`,`Python/Flask web application. Project grade: ${academicGrades.webInternship.replace(',', '.')}.`)},
  {id:'seo-marketing',date:'05/2022 – 01/2024',duration:T('1 Jahr 8 Monate','1 Year 8 Months'),employment:T('Praktikum & Freelancing | Teilzeit','Internship & Freelancing | Part-Time'),title:T('SEO - Digital Marketing Specialist','SEO - Digital Marketing Specialist'),org:'Educart',desc:T('Digitales Buchmarketing über soziale Medien.','Digital book marketing via social media.')},
];

const jobIds = new Set();
for (const job of jobs) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(job.id) || jobIds.has(job.id)) {
    throw new Error('Experience IDs must be unique lowercase URL slugs: ' + job.id);
  }
  jobIds.add(job.id);
  for (const id of relatedExperienceProjectIds(job)) {
    if (!projects.some((project) => project.id === id)) {
      throw new Error('Unknown related project for experience ' + job.id + ': ' + id);
    }
  }
  for (const { teamSize } of job.overview?.contributions ?? []) {
    if (teamSize !== undefined && (!Number.isSafeInteger(teamSize) || teamSize < 1)) {
      throw new Error('Experience team size must be a positive integer: ' + job.id);
    }
  }
}

for (const degree of education) {
  for (const { placement, projectId } of degree.semesters) {
    if (placement && !jobIds.has(placement.experienceId)) {
      throw new Error('Unknown academic placement experience: ' + placement.experienceId);
    }
    for (const id of [projectId, placement?.projectId]) {
      if (id && !projects.some((project) => project.id === id)) {
        throw new Error('Unknown academic related project: ' + id);
      }
    }
  }
}

export const events = [
  {id:'cysat',name:'CYSAT',categories:['cyber', 'space'],city:T('Paris, Frankreich','Paris, France'),date:'05/2026',url:'https://cysat.eu/cysat-paris',attendance:'onsite'},
  {id:'afcea',name:'AFCEA',categories:['cyber', 'defence', 'emerging'],city:T('Bonn, Deutschland','Bonn, Germany'),date:'05/2026',url:'https://www.afcea.de',attendance:'onsite'},
  {id:'security-meetup',name:'Security Meetup',categories:['cyber'],city:T('Bonn, Deutschland','Bonn, Germany'),date:'05/2026',url:'https://www.securitymeetup.de/',attendance:'onsite'},
  {id:'defense-tech',name:'European Defense Tech Hub',categories:['defence', 'emerging'],city:T('Berlin, Deutschland','Berlin, Germany'),date:'08/2026',url:'https://eurodefense.tech/',attendance:'onsite'},
  {id:'berlin-security',name:'Berlin Security Conference',categories:['defence', 'cyber'],city:T('Berlin, Deutschland','Berlin, Germany'),date:'11/2026',url:'https://www.euro-defence.eu/',attendance:'onsite'},
  {id:'fossgis',name:'FOSSGIS 2025 — #ifgiHACK25',categories:['space','twin','open-source'],city:T('Münster, Deutschland','Münster, Germany'),url:'https://www.fossgis-konferenz.de/2025/',attendance:'onsite'},
];
