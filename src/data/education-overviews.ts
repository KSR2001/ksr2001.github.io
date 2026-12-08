type Text = { de: string; en: string };

type Semester = {
  number: number;
  credits?: number;
  modules?: Text[];
  projectId?: string;
  placement?: { experienceId: string; projectId?: string; title: Text; description: Text; location?: Text };
};

type Degree = {
  id: 'master' | 'bachelor';
  degree: string;
  cardTitle: string;
  date: string;
  institution: Text;
  institute: Text;
  location: Text;
  mode?: Text;
  intake?: Text;
  programmeUrl: string;
  summary: Text[];
  achievements: { label: Text; value: string | Text }[];
  semesters: Semester[];
  credits?: number;
};

const T = (de: string, en: string): Text => ({ de, en });
const germanGrade = (value: string) => T(value, value.replace(',', '.'));

export const academicGrades = { master: '1,7', thesis: '1,5', bachelor: '1,6', webInternship: '1,0' };
export const masterCredits = 120;
export const bachelorCgpa = T('8,97/10', '8.97/10');
export const bachelorDistinction = T('Silbermedaille', 'Silver Medal');
export const bachelorRank = T('2. Platz', '2nd');

export const education: Degree[] = [
  {
    id: 'master',
    degree: 'Master of Science (M.Sc.)',
    cardTitle: 'M.Sc. Geoinformatics and Spatial Data Science',
    date: '04/2024 – 07/2026',
    institution: T('Universität Münster', 'University of Münster'),
    institute: T('Institut für Geoinformatik (ifgi)', 'Institute for Geoinformatics (ifgi)'),
    location: T('Münster, Deutschland', 'Münster, Germany'),
    mode: T('Vollzeit | Reguläres Studium', 'Full-Time | Regular Degree'),
    intake: T('Sommersemester 2024', 'Summer Semester 2024'),
    programmeUrl: 'https://master-geoinformatics.com/',
    credits: masterCredits,
    achievements: [
      { label: T('M.Sc.-Gesamtnote', 'Final M.Sc. Grade'), value: germanGrade(academicGrades.master) },
      { label: T('Note der Masterarbeit', 'Master’s Thesis Grade'), value: germanGrade(academicGrades.thesis) },
      { label: T('Leistungspunkte', 'Total Credits'), value: masterCredits + ' ECTS' },
    ],
    summary: [
      T("Abgeschlossenes Vollzeitstudium im Masterstudiengang Geoinformatics and Spatial Data Science am Institut für Geoinformatik (ifgi) der Universität Münster mit Studienbeginn im Sommersemester 2024.", "Completed a full-time Master of Science in Geoinformatics and Spatial Data Science at the Institute for Geoinformatics (ifgi), University of Münster, Germany, beginning in the summer semester of 2024."),
      T(`Der Studiengang mit insgesamt ${masterCredits} ECTS kombinierte Geodatenwissenschaft, maschinelles Lernen, räumliche Informationssysteme, Computer Vision, IoT, Forschungsmethoden und praxisorientierte Forschungssoftwareentwicklung.`, `The ${masterCredits}-ECTS programme combined geospatial data science, machine learning, spatial information systems, computer vision, IoT, research methodology and practical research-oriented software development.`),
      T("Das Studium umfasste zwei Semester mit Lehrveranstaltungen, ein sechsmonatiges Praktikum im Bereich Geodatenanalyse am Spatial Intelligence Lab sowie eine Masterarbeit in Zusammenarbeit mit dem Bundesamt für Sicherheit in der Informationstechnik (BSI) mit Schwerpunkten in ICS/OT-Cybersicherheit, maschinellem Lernen, Anomalieerkennung und digitalen Zwillingen für Flughafensysteme.", "The degree included two coursework semesters, a six-month geospatial data analysis internship at the Spatial Intelligence Lab, and a master's thesis completed in collaboration with the Federal Office for Information Security (BSI), focusing on ICS/OT cybersecurity, machine learning, anomaly detection and airport digital twins."),
      T(`M.Sc.-Gesamtnote: ${academicGrades.master} nach dem deutschen Notensystem.`,
        `Final M.Sc. grade: ${germanGrade(academicGrades.master).en} on the German grading scale.`),
    ],
    semesters: [
      { number: 1, credits: 29, modules: [
          T("Räumliche Datenwissenschaft mit R", "Spatial Data Science with R"),
          T("Maschinelles Lernen für visuelle und räumlich-zeitliche Daten", "Machine Learning for Visual-Spatio Temporal Data"),
          T("Standortbezogene Dienste", "Location Based Services"),
          T("Referenzsysteme", "Reference Systems"),
          T("Kernthemen geografischer Informationssysteme", "Core Topics in GIS"),
          T("Fortgeschrittene Forschungsmethoden und Kompetenzen", "Advanced Research Methods and Skills"),
          T("Geoinformatik-Forum", "Geoinformatics Forum")
        ] },
      { number: 2, credits: 31, projectId: 'zebra', modules: [
          T("Physical Computing und IoT-Sensoren", "Physical Computing and IoT Sensors"),
          T("Studienprojekt — Zebrafisch-Tracking (Computer Vision)", "Study Project — Zebrafish Tracking (Computer Vision)"),
          T("Geodateninfrastrukturen", "Spatial Information Infrastructures"),
          T("Wegfindung und Navigation", "Wayfinding and Navigation"),
          T("Geoinformation in der Gesellschaft", "Geoinformation in Society"),
          T("Einführung in die Softwareprogrammierung", "Introduction to Software Programming"),
          T("Geoinformatik-Forum", "Geoinformatics Forum")
        ] },
      { number: 3, credits: 30, placement: {
        experienceId: 'geospatial-internship',
        title: T("Berufspraktikum — Geodatenanalyse", "Professional Internship — Geospatial Data Analysis"),
        description: T("Sechsmonatiges Vollzeitpraktikum mit Schwerpunkten in Geodatenanalyse, IoT-Sensorintegration, digitalen Zwillingen, Unity-Entwicklung, interaktiven R-Shiny-Dashboards und räumlichen Programmieranwendungen.", "Six-month full-time internship focusing on geospatial data analysis, IoT sensor integration, digital twins, Unity development, interactive R Shiny dashboards and spatial programming applications."),
      } },
      { number: 4, credits: 30, placement: {
        experienceId: 'bsi-thesis', projectId: 'bhs', location: T('Deutschland', 'Germany'),
        title: T("Masterarbeit — Cybersicherheit in der Luftfahrt", "Master's Thesis — Airport Cybersecurity"),
        description: T("Abschluss eines simulationsgestützten Forschungsprojekts zur Untersuchung ML-basierter Anomalieerkennung und Angriffsklassifikation in Gepäckfördersystemen von Flughäfen, unterstützt durch Unity-basierte Digital-Twin-Visualisierung und reproduzierbare Experimente unter ausschließlicher Verwendung synthetischer Daten.", "Completed a simulation-driven research project investigating machine-learning-based anomaly detection and attack classification in airport baggage handling systems, supported by Unity digital-twin visualisation and reproducible experimentation using exclusively synthetic data."),
      } },
    ],
  },
  {
    id: 'bachelor',
    degree: 'Bachelor of Computer Applications (BCA)',
    cardTitle: 'Bachelor of Computer Applications',
    date: '07/2020 – 07/2023',
    institution: T('Amity University Noida', 'Amity University Noida'),
    institute: T('Amity Institute of Information Technology (AIIT)', 'Amity Institute of Information Technology (AIIT)'),
    location: T('Noida, Uttar Pradesh, Indien', 'Noida, Uttar Pradesh, India'),
    programmeUrl: 'https://amity.edu/course-details.aspx?fd=FzNymoX3dH0=&cfn=Y1M51iIztTU=&CD=Y1M51iIztTU=',
    achievements: [
      { label: T('Abschluss-CGPA', 'Final CGPA'), value: bachelorCgpa },
      { label: T('Deutsche Vergleichsnote', 'German Grade Equivalent'), value: germanGrade(academicGrades.bachelor) },
      { label: T('Akademische Auszeichnung', 'Academic Distinction'), value: bachelorDistinction },
      { label: T('Akademische Platzierung', 'Academic Ranking'), value: bachelorRank },
      { label: T('Studentisches Engagement', 'Student Leadership'), value: T('Klassensprecher (Class Representative)', 'Class Representative (CR)') },
    ],
    summary: [
      T("Abgeschlossenes Bachelorstudium im Studiengang Bachelor of Computer Applications (BCA) am Amity Institute of Information Technology (AIIT) der Amity University Noida, Indien.", "Completed a Bachelor of Computer Applications (BCA) at the Amity Institute of Information Technology (AIIT), Amity University Noida, India."),
      T("Das sechssemestrige Studium vermittelte interdisziplinäre Grundlagen in Informatik, Programmierung, Softwareentwicklung, Cybersicherheit, Netzwerktechnologien, Datenbanken, künstlicher Intelligenz, maschinellem Lernen, Cloud Computing und Internet-of-Things-Technologien.", "The six-semester programme provided a multidisciplinary foundation in computer science, programming, software engineering, cybersecurity, networking, databases, artificial intelligence, machine learning, cloud computing and Internet of Things technologies."),
      T(`Das Studium wurde mit einem CGPA von ${bachelorCgpa.de.replace("/", " von ")} abgeschlossen, entsprechend einer deutschen Vergleichsnote von ${academicGrades.bachelor}.`, `Graduated with a CGPA of ${bachelorCgpa.en}, corresponding to a German grade equivalent of ${germanGrade(academicGrades.bachelor).en}.`),
      T("Auszeichnung mit der Silbermedaille für den zweiten Platz in der akademischen Leistung sowie Tätigkeit als Klassensprecher beziehungsweise Class Representative während des Studiums.", "Received a Silver Medal for ranking second in academic performance and served as Class Representative during the degree programme."),
      T("Das Studium umfasste praxisorientierte Projekte, Praktikumserfahrungen und eine abschließende praktische Ausbildungsphase im Bereich Webentwicklung.", "The programme included practical projects, internship experience and a final apprenticeship in web development."),
    ],
    semesters: [
      { number: 1, modules: [
          T("Programmierung in C", "Programming in C"),
          T("Digitale Logik und Schaltungsentwurf", "Digital Logic and Circuit Design"),
          T("Computer- und Informationstechnologie", "Computer and Information Technology"),
          T("Umweltwissenschaften", "Environmental Studies"),
          T("Mathematik I", "Mathematics I"),
          T("Deutsche Sprache", "German Language"),
          T("Kommunikationskompetenzen I", "Communication Skills I")
        ] },
      { number: 2, modules: [
          T("Cyber- und Informationssicherheit", "Cyber and Information Security"),
          T("Datenstrukturen und Algorithmen mit C", "Data Structures and Algorithms Using C"),
          T("Rechnerarchitektur und Assemblersprache", "Computer Architecture and Assembly Language"),
          T("Software Engineering", "Software Engineering"),
          T("Betriebssysteme", "Operating Systems"),
          T("Deutsche Grammatik I", "German Grammar I"),
          T("Kommunikationskompetenzen II", "Communication Skills II"),
          T("Personal Branding", "Personal Branding")
        ] },
      { number: 3, modules: [
          T("Grundlagen der Netzwerktechnik", "Network Basics"),
          T("Einführung in Datenbankmanagementsysteme (DBMS)", "Introduction to Database Management Systems (DBMS)"),
          T("Computergestützte Statistik", "Computational Statistics"),
          T("Objektorientierte Programmierung mit Java", "Object-Oriented Programming Using Java"),
          T("Studienarbeit — VTS mit IoT", "Term Paper — VTS Using IoT"),
          T("Schriftliches Deutsch I", "Written German I"),
          T("HVCO", "HVCO"),
          T("Individuelle Exzellenz", "Individual Excellence")
        ] },
      { number: 4, modules: [
          T("Statistische Methoden und Optimierungsverfahren", "Statistical and Optimisation Methods"),
          T("Diskrete Mathematik für Informationstechnologie", "Discrete Mathematics for Information Technology"),
          T("Routing-Protokolle", "Routing Protocols"),
          T("Python-Programmierung", "Python Programming"),
          T("Cloud Computing", "Cloud Computing"),
          T("Kommunikatives Deutsch I", "Communicative German I"),
          T("Digitales Marketing", "Digital Marketing"),
          T("Kreativität für exzellente Teamarbeit", "Creativity for Team Excellence")
        ] },
      { number: 5, modules: [
          T("Internet der Dinge (IoT)", "Internet of Things (IoT)"),
          T("ERP-Software", "ERP Software"),
          T("E-Commerce", "E-Commerce"),
          T("Einführung in künstliche Intelligenz", "Introduction to Artificial Intelligence"),
          T("Sommerpraktikum", "Summer Internship"),
          T("Entwicklung mobiler Anwendungen", "Mobile Application Development"),
          T("Maschinelles Lernen mit Python", "Machine Learning with Python"),
          T("Berufsethik und soziale Verantwortung", "Professional Ethics and Social Responsibility")
        ] },
      { number: 6, placement: {
        experienceId: 'web-developer', location: T("Delhi, Indien", "Delhi, India"),
        title: T("Berufspraktische Ausbildungsphase — Webentwicklung", "Professional Apprenticeship — Web Development"),
        description: T("Absolvierung eines sechsmonatigen Praktikums im Bereich Webentwicklung mit Schwerpunkt auf der Anwendungsentwicklung unter Verwendung von Python und Flask.", "Completed a six-month web development internship involving Python and Flask application development."),
      } },
    ],
  },
];

for (const degree of education) {
  if (degree.semesters.some((semester, index) => semester.number !== index + 1)) {
    throw new Error('Degree semesters must be consecutive: ' + degree.id);
  }
  if (degree.credits !== undefined && degree.semesters.reduce((total, semester) => total + (semester.credits ?? 0), 0) !== degree.credits) {
    throw new Error('Semester credits do not match the degree total: ' + degree.id);
  }
}
