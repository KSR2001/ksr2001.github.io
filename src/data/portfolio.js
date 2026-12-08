import { academicGrades, education } from './education-overviews.ts';
import { experienceOverviews, internshipProjectGrade, relatedExperienceProjectIds } from './experience-overviews.ts';

// Owner-approved Version 10 content. Collection IDs and display order are stable.
export const githubBase = 'https://github.com/KSR2001/'
export const linkedInUrl = 'https://www.linkedin.com/in/kuldeep-singh-rajput/';

const T = (de, en) => ({ de, en });

export const profile = {grades:{...academicGrades,internshipProject:internshipProjectGrade},languages:[{name:T('Deutsch','German'),level:'B1',enrolment:T('Derzeit in einem B2-Kurs eingeschrieben','Currently enrolled in a B2 course')},{name:T('Englisch','English'),level:'C1'},{name:'Hindi',level:T('Muttersprache','Native')}]};

export const cats = [
  {id:'cyber',icon:'⌘',title:T('Cybersicherheit','Cybersecurity'),desc:T('ICS/OT, KI-Sicherheit und kritische Infrastrukturen','ICS/OT, AI security and critical infrastructure'),skills:['ICS/OT','AI Red Teaming','ML anomaly detection','Linux','Networking','Web penetration testing','ISO 27001 / GRC']},
  {id:'space',icon:'◎',title:T('Luft- & Raumfahrt','Aerospace & Space'),desc:T('Satellitensicherheit, Weltraumlage und resiliente Netze','Satellite security, space situational awareness and resilient networks'),skills:['Satellite telemetry research','RF security research','Orbital observations','LEO resilience','Remote sensing']},
  {id:'ai',icon:'✳',title:T('KI & Machine Learning','AI & Machine Learning'),desc:T('Deep Learning, Computer Vision und Zeitreihen','Deep learning, computer vision and time series'),skills:['Python','PyTorch','TensorFlow','scikit-learn','Computer Vision','R','Agentic AI']},
  {id:'gis',icon:'◈',title:T('Geodatenwissenschaft','Geospatial Data Science'),desc:T('GIS, Fernerkundung und räumliche Netzwerkanalyse','GIS, remote sensing and spatial network analysis'),skills:['QGIS','ArcGIS','GeoPandas','PostGIS','PostgreSQL','NetworkX','OSMnx','Cesium']},
  {id:'twin',icon:'◇',title:T('Digitale Zwillinge & IoT','Digital Twins & IoT'),desc:T('3D-Simulation, Sensorintegration und virtuelle Umgebungen','3D simulation, sensor integration and virtual environments'),skills:['Unity','C#','ESP32','Arduino','senseBox','NavMesh','BIM','NVIDIA Omniverse']},
  {id:'dev',icon:'⟨/⟩',title:T('Softwareentwicklung','Software Engineering'),desc:T('Forschungssoftware, Webentwicklung und APIs','Research software, web development and APIs'),skills:['Python','JavaScript','HTML','CSS','Flask','R Shiny','Git','Docker','SQL','Codex','Claude']},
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
{id:'satellite',title:T('Satellitenbildvorhersage','Satellite Image Prediction'),sub:T('Fernerkundung & KI','Remote sensing & AI'),desc:T('Deep-Learning-Workflow zur semantischen Segmentierung von Satellitenbildern.','Deep-learning workflow for semantic segmentation of satellite imagery.'),cat:['space','ai','gis'],tags:['Deep Learning','Remote Sensing'],repo:'Deep_Learning__satellite_image_prediction_change_detection',art:'map',thumbnail:{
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
  cat:['twin','gis'],
  tags:['Unity','ESP32','SenseBox','IDW','C#','IoT','3D Visualisation'],
  repo:'3DInterpolation_DigitalTwin_SenseBox_Project',
  art:'cube',
  thumbnail:{
    src:'/assets/projects/sensebox-3d-interpolation.webp',
    alt:T('Unity-Szene mit farbcodierter räumlicher CO₂-Interpolation und Auswahl der Schnittebene','Unity scene with colour-coded spatial CO₂ interpolation and a slice selector'),
    kind:'screenshot',
  },
},
{id:'tinysat',title:T('TinySat','TinySat'),sub:T('Miniaturmodell für Erdbeobachtung','Miniature Earth observation model'),desc:T('ESP32/IoT-Modell zur Untersuchung von Fernerkundung und Veränderungserkennung.','ESP32/IoT model exploring remote sensing and change detection.'),cat:['space','gis','twin'],tags:['ESP32','IoT','Remote Sensing'],repo:'tinysat',art:'orbit',thumbnail:{
  src:'/assets/projects/tinysat.webp',
  alt:T('TinySat-Projektposter mit dem Erdbeobachtungsmodell und seinen Sensoren','TinySat project poster showing the Earth observation model and its sensors'),
  kind:'illustration',
}},
{id:'street',title:T('GeoGami Straßenmorphologie','GeoGami Street Morphology'),sub:T('Räumliche Netzwerkanalyse','Spatial network analysis'),desc:T('Reproduzierbare Analyse editierbarer Straßennetze, gewichteter Graphen und Straßenorientierung.','Reproducible analysis of editable street networks, weighted graphs and street orientation.'),cat:['gis','dev'],tags:['QGIS','Python','NetworkX','OSMnx'],repo:'geogami-qgis-street-morphology',art:'map',thumbnail:{
  src:'/assets/projects/geogami-street-morphology.webp',
  alt:T('QGIS-Karte eines Straßennetzes mit farbigen Linien und Knoten','QGIS map showing a street network with coloured lines and nodes'),
  kind:'screenshot',
}},
{id:'zebra',title:T('Zebrafisch-Tracking','Zebrafish Tracking'),sub:T('Computer Vision','Computer vision'),desc:T('Tracking-API für Laborvideos mit Kalman-Filterung, Heatmaps und Trajektorien über die Zeit.','Tracking API for laboratory video with Kalman filtering, heatmaps and trajectory plots over time.'),cat:['ai','dev'],tags:['Computer Vision','Kalman Filter','Python'],repo:'Zebra_fish_tracking_ComVis',art:'track',thumbnail:{
  src:'/assets/projects/zebrafish-tracking.webp',
  alt:T('Zebrafischbecken mit farbigen Bewegungsbahnen','Zebrafish tank with colour-coded tracking paths'),
  kind:'screenshot',
}},
{id:'dashboard',title:T('GeoGami Analysedashboard','GeoGami Analytics Dashboard'),sub:T('Location Intelligence','Location intelligence'),desc:T('R-Shiny-Dashboard zur Analyse und Visualisierung von Forschungsdaten.','R Shiny dashboard for analysis and visualisation of research game data.'),cat:['gis','dev'],tags:['R Shiny','R','JavaScript'],repo:'geogami-dashboard',art:'chart',media:{type:'google-drive',fileId:'1a-et_VlNdMAxyV3p8oF0WmsyyT9NPnSf'},thumbnail:{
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
{id:'spockly',title:T('SPOCKLY Python','SPOCKLY Python'),sub:T('Visuelle räumliche Programmierung','Visual spatial programming'),desc:T('Räumliche Datenwissenschaft mit Blockly und Python.','Spatial data science using Blockly and Python.'),cat:['gis','dev'],tags:['Blockly','Python','JavaScript'],repo:'Spockly-Python',art:'map',media:{type:'google-drive',fileId:'1ckEVy2071F8LdBWTgsJb8zjqXl0YdKZx'},thumbnail:{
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
  {n:'01',title:'AI-Driven Multimodal Anomaly Detection for Space Systems',code:'MSC-ADF',desc:T('Unsicherheitsbewusste Sensorfusion, Anomalieerkennung und Ursachendifferenzierung.','Uncertainty-aware multimodal fusion, anomaly detection and cause differentiation.'),focus:T('Satellitentelemetrie, Orbitdynamik und RF-Sicherheit','Satellite telemetry, orbital dynamics and radio-frequency security'),
    publication: { directory: '01-Space-Cybersecurity', pdfFilename: 'Paper_01_Space_Cybersecurity.pdf' }},
  {n:'02',title:'AI-Enabled Space Situational Awareness',code:'UP-SAF',desc:T('Orbitvorhersage, heterogene Sensorik und Bewertung von Annäherungsrisiken.','Orbital prediction, heterogeneous sensing and proximity-risk assessment.'),focus:T('Weltraumlage, multisensorische Fusion und Annäherungsrisiken','Space situational awareness, multisensor fusion and proximity risk'),
    publication: { directory: '02-Space-Situational-Awareness', pdfFilename: 'Paper_02_Space_Situational_Awareness.pdf' }},
  {n:'03',title:'Resilient Architectures for LEO Mega-Constellations',code:'IRA-LEO',desc:T('Temporale Netzwerke, fehlertolerantes Routing und Dienstresilienz.','Temporal networks, fault-tolerant routing and service resilience.'),focus:T('Dynamische Netztopologien und cybersicherheitsbewusste Konnektivität','Dynamic network topologies and cybersecurity-aware connectivity'),
    publication: { directory: '03-Space-Network-Resilience', pdfFilename: 'Paper_03_Space_Network_Resilience.pdf' }},
];

/** @type {import('./portfolio-documents').TrainingRecord[]} */
export const training = [
  {
    title: 'Hack The Box — CPTS',
    status: 'in-progress',
    description: T('Penetration-Tester-Lernpfad', 'Penetration tester learning path'),
    progress: {
      label: 'CPTS',
      percentage: 40,
      updated: T('05.12.2026', '5 Dec 2026'),
      note: T('Vorbereitung, keine erworbene CPTS-Zertifizierung', 'Preparation, not an earned CPTS certification'),
    },
    document: {
      type: 'progress-report',
      path: '/assets/certifications/HTB Academy Student Transcript - Kuldeep.pdf',
      date: T('23.06.2026', '23 Jun 2026'),
    },
  },
  {
    title: 'Cisco Networking Academy',
    status: 'completed',
    description: 'Introduction to Cyber Security & IoT · 01/2021',
  },
  {
    title: 'Goethe-Zertifikat A1: Start Deutsch 1',
    status: 'certified',
    description: T(
      'Deutsch-Sprachzertifikat auf dem GER-Niveau A1, ausgestellt vom Goethe-Institut.',
      'German language certification at CEFR level A1, issued by the Goethe-Institut.',
    ),
  },
];

/** @type {import('./experience-overviews').Experience[]} */
export const jobs = [
  {id:'bsi-thesis',grade:'thesis',date:'01/2026 – 07/2026',duration:T('6 Monate','6 Months'),employment:T('Masterarbeit | Vollzeit','Thesis | Full-Time'),title:T('Masterand – ICS/OT-Cybersicherheit & ML','Master’s Thesis Researcher – ICS/OT Cybersecurity & ML'),org:'BSI · Bonn',desc:T(`Kontrollierte BHS-Simulation, Anomalieerkennung und digitaler Zwilling. Note: ${profile.grades.thesis}.`,`Controlled BHS simulation, anomaly detection and digital twin. Grade: ${profile.grades.thesis.replace(',', '.')}.`),project:'bhs',overview:experienceOverviews.bsiThesis},
  {id:'student-research',date:'10/2025 – 09/2026',duration:T('1 Jahr','1 Year'),employment:T('Teilzeit','Part-Time'),title:T('Studentische Hilfskraft – Forschung','Student Research Assistant'),org:T('Spatial Intelligence Lab · Universität Münster','Spatial Intelligence Lab · University of Münster'),desc:T('IoT-Sensorik, CO₂- und Temperaturvorhersage, R-Shiny-Analysen und Unity/3D/VR.','IoT sensing, CO₂ and temperature forecasting, R Shiny analytics and Unity/3D/VR.'),overview:experienceOverviews.studentResearch},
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
  {name:'CYSAT',city:T('Paris, Frankreich','Paris, France'),date:'05/2026',url:'https://cysat.eu/cysat-paris',attendance:'onsite'},
  {name:'AFCEA',city:T('Bonn, Deutschland','Bonn, Germany'),date:'05/2026',url:'https://www.afcea.de',attendance:'onsite'},
  {name:'Security Meetup',city:T('Bonn, Deutschland','Bonn, Germany'),date:'05/2026',url:'https://www.securitymeetup.de/',attendance:'onsite'},
  {name:'European Defense Tech Hub',city:T('Berlin, Deutschland','Berlin, Germany'),date:'08/2026',url:'https://eurodefense.tech/',attendance:'onsite'},
  {name:'Berlin Security Conference',city:T('Berlin, Deutschland','Berlin, Germany'),date:'11/2026',url:'https://www.euro-defence.eu/',attendance:'onsite'},
];
