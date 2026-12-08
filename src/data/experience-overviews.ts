type BilingualText = { de: string; en: string };
type Localisable = string | BilingualText;

type Contribution = {
  title: BilingualText;
  description: BilingualText[];
  skills?: Localisable[];
  teamSize?: number;
  relatedProjectIds?: string[];
};

export type Experience = {
  id: string;
  date: string;
  duration: BilingualText;
  employment: BilingualText;
  title: BilingualText;
  org: Localisable;
  desc: BilingualText;
  grade?: 'thesis' | 'internshipProject' | 'webInternship';
  project?: string;
  overview?: ExperienceOverview;
};

type ExperienceOverview = {
  title?: BilingualText;
  organisation?: BilingualText;
  location: BilingualText;
  department?: BilingualText;
  thesisTitle?: BilingualText;
  notice?: BilingualText;
  summary: BilingualText[];
  contributions?: Contribution[];
  skills?: Localisable[];
  achievements?: { label: BilingualText; grade: 'master' | 'thesis' | 'bachelor' | 'internshipProject' }[];
  relatedProjectIds?: string[];
};

export function relatedExperienceProjectIds({ project, overview }: Experience): string[] {
  return [...new Set([
    ...(project ? [project] : []),
    ...(overview?.relatedProjectIds ?? []),
    ...(overview?.contributions ?? []).flatMap((contribution) => contribution.relatedProjectIds ?? []),
  ])];
}

const T = (de: string, en: string): BilingualText => ({ de, en });
const muenster = T('Münster, Deutschland', 'Münster, Germany');
export const internshipProjectGrade = '1,0';

const machineLearning = T('Maschinelles Lernen', 'Machine Learning');
const timeSeries = T('Zeitreihenanalyse', 'Time-Series Analysis');
const dataAnalysis = T('Datenanalyse', 'Data Analysis');
const geospatialScience = T('Geodatenwissenschaft', 'Geospatial Data Science');
const dataVisualisation = T('Datenvisualisierung', 'Data Visualisation');
const digitalTwins = T('Digitale Zwillinge', 'Digital Twins');
const modelling = T('3D-Modellierung', '3D Modelling');
const printing = T('3D-Druck', '3D Printing');
const spatialInterpolation = T('Räumliche Interpolation', 'Spatial Interpolation');
const statistics = T('Statistik', 'Statistics');
const geostatistics = T('Geostatistik', 'Geostatistics');

export const experienceOverviews = {
  bsiThesis: {
    title: T(
      'Masterand — ICS/OT-Cybersicherheit und maschinelles Lernen',
      'Master’s Thesis Researcher — ICS/OT Cybersecurity & Machine Learning',
    ),
    organisation: T(
      'Bundesamt für Sicherheit in der Informationstechnik (BSI)',
      'Federal Office for Information Security (BSI)',
    ),
    location: T('Bonn, Deutschland', 'Bonn, Germany'),
    department: T('Cybersicherheit in der Luftfahrt', 'Aviation Cybersecurity'),
    thesisTitle: T(
      'Digital-Twin- und Machine-Learning-basierte ICS/OT-Cybersicherheit und Anomalieerkennung in Gepäckfördersystemen von Flughäfen',
      'Digital Twin and Machine Learning Based ICS/OT Cybersecurity and Anomaly Detection in Airport Baggage Handling Systems',
    ),
    summary: [
      T(
        'Meine Masterarbeit wurde in Zusammenarbeit mit dem Bundesamt für Sicherheit in der Informationstechnik (BSI) im Bereich der Cybersicherheit in der Luftfahrt abgeschlossen. Der Forschungsschwerpunkt lag auf der Entwicklung einer kontrollierten, simulationsgestützten Forschungsumgebung zur Cybersicherheitsanalyse und Anomalieerkennung in Gepäckfördersystemen von Flughäfen (BHS).',
        'Completed my master’s thesis in collaboration with the Federal Office for Information Security (BSI), within the field of aviation cybersecurity. The research focused on developing a controlled, simulation-driven pipeline for cybersecurity analysis and anomaly detection in airport baggage handling systems (BHS).',
      ),
      T(
        'Die Forschung kombinierte die Simulation industrieller Steuerungssysteme, die Generierung synthetischer Prozessdaten, räumlich-zeitliche Datenverarbeitung, maschinelles Lernen, Deep Learning sowie die Visualisierung mithilfe eines Unity-basierten digitalen Zwillings.',
        'The research combined industrial control system simulation, synthetic process-data generation, spatio-temporal data processing, machine learning, deep learning and Unity-based digital-twin visualisation.',
      ),
      T(
        'Ziel war es, ungewöhnliches Verhalten industrieller Systeme zu untersuchen und ML-basierte Verfahren zur Anomalieerkennung und Angriffsklassifikation unter kontrollierten und reproduzierbaren Forschungsbedingungen zu evaluieren.',
        'The objective was to investigate abnormal industrial system behaviour and evaluate machine-learning-based anomaly detection and attack classification within a controlled and reproducible research environment.',
      ),
      T(
        'Im Rahmen der Forschung wurden ausschließlich synthetische Daten verwendet.',
        'Only synthetic data was utilised throughout the research.',
      ),
    ],
    notice: T(
      'Forschung ausschließlich mit synthetischen Daten durchgeführt.',
      'Research conducted exclusively using synthetic data.',
    ),
    contributions: [
      {
        title: T('Simulation industrieller Systeme', 'Industrial System Simulation'),
        description: [
          T(
            'Entwicklung einer kontrollierten, simulationsgestützten Forschungsumgebung zur Abbildung des Prozessverhaltens eines Gepäckfördersystems.',
            'Developed a controlled simulation-driven research pipeline representing process behaviour within an airport baggage handling system.',
          ),
          T(
            'Generierung synthetischer Systemverhaltensdaten und Prozessprotokolle für Cybersicherheitsexperimente.',
            'Generated synthetic system behaviour and process logs to support cybersecurity experimentation.',
          ),
        ],
      },
      {
        title: T('Räumlich-zeitliche Datenverarbeitung', 'Spatio-temporal Data Processing'),
        description: [T(
          'Umwandlung simulationsbasierter Prozessprotokolle in strukturierte räumlich-zeitliche Datenfenster für Machine-Learning- und Deep-Learning-Verfahren.',
          'Converted simulation-generated process logs into structured spatio-temporal windows suitable for machine learning and deep learning workflows.',
        )],
      },
      {
        title: T('Maschinelles Lernen und Anomalieerkennung', 'Machine Learning and Anomaly Detection'),
        description: [T(
          'Training und Evaluation von Modellen zur Anomalieerkennung und Angriffsklassifikation zur Untersuchung ungewöhnlichen ICS/OT-Systemverhaltens unter kontrollierten Versuchsbedingungen.',
          'Trained and evaluated anomaly-detection and attack-classification models to investigate abnormal ICS/OT system behaviour under controlled experimental conditions.',
        )],
      },
      {
        title: T('Integration des digitalen Zwillings in Unity', 'Unity Digital-Twin Integration'),
        description: [T(
          'Anbindung laufender Simulationsausgaben an eine Unity-basierte Digital-Twin-Umgebung mithilfe von Online-Inferenz-Proxys zur interaktiven Visualisierung und Durchführung von Experimenten.',
          'Connected live simulation output to a Unity-based digital-twin environment through online inference proxies for interactive visualisation and experimentation.',
        )],
      },
      {
        title: T('Reproduzierbare Forschung', 'Reproducible Research'),
        description: [T(
          'Anwendung von Machine-Learning- und Deep-Learning-Verfahren auf die ICS/OT-Cybersicherheit mit reproduzierbarer Evaluation ungewöhnlichen Systemverhaltens.',
          'Applied machine learning and deep learning methods to ICS/OT cybersecurity with reproducible evaluation of anomalous system behaviour.',
        )],
      },
    ],
    skills: [
      T('ICS/OT-Cybersicherheit', 'ICS/OT Cybersecurity'), T('Cybersicherheit in der Luftfahrt', 'Aviation Cybersecurity'),
      T('Industrielle Systeme', 'Industrial Systems'), 'Python', machineLearning, 'Deep Learning',
      T('Anomalieerkennung', 'Anomaly Detection'), T('Angriffsklassifikation', 'Attack Classification'),
      T('Räumlich-zeitliche Datenanalyse', 'Spatio-temporal Data Analysis'),
      T('Generierung synthetischer Daten', 'Synthetic Data Generation'), digitalTwins, 'Unity', 'Simulation',
      T('Online-Inferenz', 'Online Inference'), T('Forschungsmethodik', 'Research Methodology'),
    ],
    achievements: [
      { label: T('Note der Masterarbeit', 'Master’s Thesis Grade'), grade: 'thesis' },
      { label: T('M.Sc.-Gesamtnote', 'Overall M.Sc. Grade'), grade: 'master' },
    ],
  },
  studentResearch: {
    title: T(
      'Studentische Hilfskraft — IoT, Geodatenwissenschaft, digitale Zwillinge und Deep Learning',
      'Student Research Assistant — IoT, Geospatial Data Science, Digital Twins & Deep Learning',
    ),
    location: muenster,
    summary: [
      T(
        'Tätigkeit als studentische Hilfskraft am Spatial Intelligence Lab der Universität Münster mit Beiträgen zur interdisziplinären Forschung und Softwareentwicklung in den Bereichen Internet der Dinge, Geodatenwissenschaft, Deep Learning und digitale Zwillinge.',
        'Worked as a Student Research Assistant at the Spatial Intelligence Lab of the University of Münster, contributing to interdisciplinary research and software development across the Internet of Things, geospatial data science, deep learning and digital-twin technologies.',
      ),
      T(
        'Entwicklung von IoT- und Data-Science-Workflows unter Verwendung von ESP32-Sensoren und Deep-Learning-Verfahren zur Zeitreihenvorhersage von CO₂-Konzentrationen und Temperaturen. Entwicklung und Wartung eines R-Shiny-Analysedashboards für GeoGami, ein Forschungsspiel im Bereich Location Intelligence.',
        'Developed IoT and data-science workflows using ESP32 sensors and deep-learning approaches for CO₂ and temperature time-series prediction. Developed and maintained an R Shiny analytics dashboard for GeoGami, a location-intelligence research game.',
      ),
      T(
        'Mitwirkung an Unity-basierten 3D-Visualisierungen, Virtual-Reality-Anwendungen und der Entwicklung digitaler Zwillinge für geowissenschaftliche Forschungsumgebungen.',
        'Contributed to Unity-based 3D visualisation, virtual reality and digital-twin development within geospatial research environments.',
      ),
    ],
    contributions: [
      {
        title: T('Zeitreihenvorhersage von CO₂ und Temperatur', 'CO₂ and Temperature Time-Series Prediction'),
        description: [T(
          'Entwicklung von Data-Science-Workflows unter Verwendung von Deep-Learning-Algorithmen für Zeitreihen zur Untersuchung und Vorhersage von CO₂-Konzentrationen und Temperaturmesswerten aus Umgebungssensorsystemen.',
          'Developed data-science workflows using time-series deep learning algorithms to investigate and predict CO₂ concentrations and temperature measurements collected through environmental sensing systems.',
        )],
        skills: ['Deep Learning', machineLearning, timeSeries, T('Umweltdaten', 'Environmental Data'), dataAnalysis, T('Prognose', 'Forecasting')],
      },
      {
        title: T('Entwicklung des GeoGami-R-Shiny-Dashboards', 'GeoGami R Shiny Dashboard Development'),
        description: [T(
          'Entwicklung und Wartung eines interaktiven R-Shiny-Analysedashboards für GeoGami zur Exploration, Visualisierung und Analyse von Forschungsdaten, die mithilfe des Location-Intelligence-Spiels erhoben wurden.',
          'Developed and maintained an interactive R Shiny analytics dashboard for GeoGami, supporting the exploration, visualisation and analysis of research data collected through the location-intelligence game.',
        )],
        skills: ['R', 'R Shiny', 'JavaScript', dataVisualisation, T('Geodatenanalyse', 'Geospatial Analytics'), 'Location Intelligence'],
        relatedProjectIds: ['dashboard'],
      },
      {
        title: T('ESP32 SenseBox — Analyse von IoT-Umweltdaten', 'ESP32 SenseBox — IoT Environmental Data Analysis'),
        description: [T(
          'Arbeit mit SenseBoxMCU- und ESP32-basierten Umgebungssensorsystemen zur Erfassung, Verarbeitung und Analyse von CO₂- und Temperaturmesswerten für Forschungsanwendungen und digitale Zwillinge.',
          'Worked with SenseBoxMCU and ESP32-based environmental sensing systems to collect, process and analyse CO₂ and temperature measurements for research and digital-twin applications.',
        )],
        skills: ['ESP32', 'SenseBox', 'IoT', 'Arduino', T('Umweltmonitoring', 'Environmental Monitoring'), T('Sensordatenanalyse', 'Sensor Data Analysis')],
        relatedProjectIds: ['iot', 'sensebox-interpolation'],
      },
      {
        title: T('Entwicklung mit Unity, 3D, Virtual Reality und digitalen Zwillingen', 'Unity, 3D, Virtual Reality & Digital Twin Development'),
        description: [T(
          'Mitwirkung an Verbesserungen von Unity-basierten 3D-Umgebungen, Virtual-Reality-Anwendungen und Digital-Twin-Funktionalitäten für GeoGami zur Unterstützung geowissenschaftlicher Forschung und Location-Intelligence-Anwendungen.',
          'Contributed to improvements in Unity-based 3D environments, virtual reality and digital-twin functionality for GeoGami, supporting geospatial research and location-intelligence applications.',
        )],
        skills: ['Unity', 'C#', T('3D-Visualisierung', '3D Visualisation'), 'Virtual Reality', digitalTwins, T('Geodatenforschung', 'Geospatial Research')],
      },
    ],
    skills: [
      'R', 'R Shiny', 'Python', 'JavaScript', machineLearning, 'Deep Learning', timeSeries, 'IoT',
      'ESP32', 'SenseBox', dataAnalysis, geospatialScience, dataVisualisation, 'Unity', 'C#',
      'Virtual Reality', digitalTwins, 'Location Intelligence',
    ],
  },
  geospatialInternship: {
    title: T('Geodatenanalyst — Vollzeitpraktikum', 'Geospatial Data Analyst'),
    location: muenster,
    summary: [
      T(
        'Absolvierung eines sechsmonatigen Vollzeitpraktikums im Bereich der Geodatenanalyse am Spatial Intelligence Lab der Universität Münster.',
        'Completed a six-month full-time geospatial data analysis internship at the Spatial Intelligence Lab of the University of Münster.',
      ),
      T(
        'Mitarbeit an drei interdisziplinären Forschungs- und Softwareentwicklungsprojekten in den Bereichen digitale Zwillinge, Unity und C#, IoT-Sensorintegration, Geodatenanalyse, interaktive Dashboards und visuelle räumliche Programmierung.',
        'Worked across three interdisciplinary research and software-development projects involving digital twins, Unity and C#, IoT sensor integration, geospatial analytics, interactive dashboards and visual spatial programming.',
      ),
      T(
        'Einsatz von SenseBox-, ESP32- und Arduino-Technologien sowie R Shiny, JavaScript, Python, Geodatenverarbeitung und statistischer Analyse zur Entwicklung von Forschungsprototypen und Visualisierungsanwendungen.',
        'Applied SenseBox, ESP32 and Arduino technologies alongside R Shiny, JavaScript, Python, geospatial data processing and statistical analysis to contribute to research prototypes and visualisation applications.',
      ),
      T(
        `Das Praktikum wurde mit der Abschlussprojektnote ${internshipProjectGrade} nach dem deutschen Notensystem abgeschlossen.`,
        `The internship was completed with a final project grade of ${internshipProjectGrade.replace(',', '.')} in the German grading system.`,
      ),
    ],
    contributions: [
      {
        title: T('SenseBoxMCU ESP32 und IFGI Digital Twin', 'SenseBoxMCU ESP32 & IFGI Digital Twin'),
        description: [T(
          'Mitwirkung an der IoT-Sensorintegration und der Entwicklung digitaler Zwillinge unter Verwendung von SenseBoxMCU-, ESP32- und Arduino-Technologien. Einsatz von Unity und C# zur Visualisierung von Sensordaten, 3D-Modellierung, räumlichen Interpolation und Analyse von Umweltdaten innerhalb einer Digital-Twin-Forschungsumgebung.',
          'Contributed to IoT sensor integration and digital-twin development using SenseBoxMCU, ESP32 and Arduino technologies. Worked with Unity and C# to support sensor-data visualisation, 3D modelling, spatial interpolation and environmental data analysis within a digital-twin research environment.',
        )],
        teamSize: 2,
        skills: [T('Internet der Dinge', 'Internet of Things'), 'SenseBoxMCU', 'ESP32', T('Arduino-Programmierung', 'Arduino Programming'), 'Unity', 'C#', digitalTwins, printing, modelling, spatialInterpolation, dataAnalysis],
        relatedProjectIds: ['iot', 'sensebox-interpolation'],
      },
      {
        title: T('GeoGami — Individuell entwickeltes R-Shiny-Analysedashboard', 'GeoGami — Custom R Shiny Analytics Dashboard'),
        description: [
          T(
            'Entwicklung eines individuell angepassten R-Shiny-Dashboards für das Location-Intelligence-Spiel GeoGami zur Unterstützung von Geodatenvisualisierung, interaktiven Karten, statistischen Analysen und der Exploration von Forschungsdaten.',
            'Developed a customised R Shiny dashboard for the GeoGami location-intelligence game, supporting geospatial visualisation, interactive maps, statistical analysis and exploration of research data.',
          ),
          T(
            'Mitwirkung an der Benutzeroberfläche, Datenverarbeitung und visuellen Darstellung des Dashboards unter Verwendung von Webtechnologien und Geodatenformaten.',
            'Contributed to the dashboard’s interface, data-processing functionality and visual presentation using web technologies and geospatial data formats.',
          ),
        ],
        teamSize: 2,
        skills: ['R Shiny', 'R', T('Geodatenvisualisierung', 'Geospatial Visualisation'), 'Leaflet', 'HTML', 'CSS', 'JavaScript', 'GeoJSON', statistics, dataAnalysis],
        relatedProjectIds: ['dashboard'],
      },
      {
        title: T('SPOCKLY — Räumliche Blockly-Anwendung zur Geodatenanalyse', 'SPOCKLY — Spatial Blockly Application for Geospatial Data Analysis'),
        description: [
          T(
            'Mitwirkung an der Entwicklung von SPOCKLY, einer Blockly-basierten Anwendung, die Python und JavaScript zur Visualisierung und Analyse räumlicher Daten verwendet.',
            'Contributed to the development of SPOCKLY, a Blockly-based application using Python and JavaScript for spatial-data visualisation and analysis.',
          ),
          T(
            'Arbeit mit visuellen Programmierkonzepten, Geodatenverarbeitungs-Workflows und geostatistischen Methoden zur Unterstützung einer zugänglichen Exploration räumlicher Daten.',
            'Worked with visual programming concepts, geospatial data-processing workflows and geostatistical methods to support accessible spatial-data exploration.',
          ),
        ],
        teamSize: 3,
        skills: ['Blockly', 'JavaScript', 'Python', 'GeoPython', T('Geodatenanalyse', 'Geospatial Data Analysis'), geostatistics, T('Visuelle Programmierung', 'Visual Programming')],
        relatedProjectIds: ['spockly'],
      },
    ],
    skills: [
      geospatialScience, 'GIS', 'IoT', 'ESP32', 'SenseBox', 'Arduino', 'Unity', 'C#', digitalTwins, printing, modelling,
      spatialInterpolation, 'R', 'R Shiny', 'Python', 'JavaScript', 'HTML', 'CSS', 'Leaflet', 'GeoJSON', 'Blockly',
      T('Datenbanken', 'Databases'), statistics, geostatistics, dataVisualisation,
    ],
    achievements: [
      { label: T('Abschlussprojektnote des Praktikums', 'Final Internship Project Grade'), grade: 'internshipProject' },
    ],
  },
} satisfies Record<string, ExperienceOverview>;
