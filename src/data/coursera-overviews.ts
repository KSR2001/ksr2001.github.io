import type { BilingualText, CourseDetails } from './portfolio-documents.ts';

const t = (en: string, de: string): BilingualText => ({ en, de });

export const googleCybersecurityDetails = {
  url: 'https://www.coursera.org/professional-certificates/google-cybersecurity',
  modules: [
    t('Foundations of Cybersecurity', 'Grundlagen der Cybersicherheit'),
    t('Play It Safe: Manage Security Risks', 'Sicher handeln: Sicherheitsrisiken managen'),
    t('Connect and Protect: Networks and Network Security', 'Vernetzen und schützen: Netzwerke und Netzwerksicherheit'),
    t('Tools of the Trade: Linux and SQL', 'Werkzeuge der Praxis: Linux und SQL'),
    t('Assets, Threats, and Vulnerabilities', 'Assets, Bedrohungen und Schwachstellen'),
    t('Sound the Alarm: Detection and Response', 'Alarm auslösen: Erkennung und Reaktion'),
    t('Automate Cybersecurity Tasks with Python', 'Cybersicherheitsaufgaben mit Python automatisieren'),
    t('Put It to Work: Prepare for Cybersecurity Jobs', 'In die Praxis umsetzen: Vorbereitung auf Tätigkeiten in der Cybersicherheit'),
    t('Accelerate Your Job Search with AI', 'Die Stellensuche mit KI beschleunigen'),
  ],
  summary: t(
    'I developed a foundation in defensive cybersecurity through nine courses that connected risk management, network protection, technical analysis and incident response. I learned to evaluate threats in relation to business impact, choose appropriate safeguards and use Linux, SQL and Python for security investigations. The practice-based activities strengthened my ability to interpret security events, document findings and approach incidents systematically.',
    'In neun Kursen habe ich mir eine Grundlage in der defensiven Cybersicherheit erarbeitet, die Risikomanagement, Netzwerkschutz, technische Analyse und Vorfallsreaktion verbindet. Ich habe gelernt, Bedrohungen anhand ihrer geschäftlichen Auswirkungen zu bewerten, geeignete Schutzmaßnahmen auszuwählen und Linux, SQL und Python für Sicherheitsanalysen einzusetzen. Die praxisorientierten Aufgaben haben meine Fähigkeit gestärkt, Sicherheitsereignisse zu interpretieren, Ergebnisse zu dokumentieren und Vorfälle systematisch zu bearbeiten.',
  ),
  learningOutcomes: [
    { title: t('Risk and infrastructure protection', 'Risiko- und Infrastrukturschutz'), items: [
      t('I learned to assess threats and vulnerabilities and connect security controls with confidentiality, integrity and availability.', 'Ich habe gelernt, Bedrohungen und Schwachstellen zu bewerten und Sicherheitsmaßnahmen mit Vertraulichkeit, Integrität und Verfügbarkeit zu verknüpfen.'),
      t('I studied network architecture, TCP/IP, firewalls, VPNs and system hardening as layers of protection.', 'Ich habe Netzwerkarchitektur, TCP/IP, Firewalls, VPNs und Systemhärtung als Schutzebenen untersucht.'),
      t('I practised identifying security risks and organising the results of a security audit.', 'Ich habe geübt, Sicherheitsrisiken zu identifizieren und die Ergebnisse eines Sicherheitsaudits zu strukturieren.'),
    ] },
    { title: t('Security operations and automation', 'Sicherheitsbetrieb und Automatisierung'), items: [
      t('I used Linux command-line techniques and SQL queries to work with security-related files and data.', 'Ich habe Linux-Kommandozeilentechniken und SQL-Abfragen genutzt, um mit sicherheitsrelevanten Dateien und Daten zu arbeiten.'),
      t('I learned how SIEM and IDS support event correlation, alert investigation and incident response.', 'Ich habe gelernt, wie SIEM und IDS Ereigniskorrelation, Alarmuntersuchung und Vorfallsreaktion unterstützen.'),
      t('I practised Python scripting for repetitive security tasks and trained my ability to communicate technical findings.', 'Ich habe Python-Skripte für wiederkehrende Sicherheitsaufgaben geübt und meine Fähigkeit zur Kommunikation technischer Ergebnisse verbessert.'),
    ] },
  ],
  skills: [
    { title: t('Security analysis', 'Sicherheitsanalyse'), tags: ['SIEM', 'IDS', 'SOC', 'Splunk', 'Google SecOps (Chronicle)', 'Suricata', 'NIST CSF', 'NIST RMF', 'OWASP', t('Threat modelling', 'Bedrohungsmodellierung'), t('Vulnerability assessment', 'Schwachstellenbewertung'), t('Risk management', 'Risikomanagement'), t('Incident response', 'Vorfallsreaktion'), t('Security auditing', 'Sicherheitsaudits')] },
    { title: t('Systems and networking', 'Systeme und Netzwerke'), tags: ['Linux', 'SQL', 'Python', 'TCP/IP', 'VPN', 'Wireshark', 'tcpdump', t('Firewalls', 'Firewalls'), t('System hardening', 'Systemhärtung'), t('Network security', 'Netzwerksicherheit'), t('Security automation', 'Sicherheitsautomatisierung')] },
  ],
  curriculumHighlights: [
    { title: t('Security foundations and risk', 'Sicherheitsgrundlagen und Risiken'), text: t('I learned how security professionals protect organisational information, how the NIST frameworks and OWASP principles guide safeguards and how to prioritise weaknesses by their possible consequences.', 'Ich habe gelernt, wie Sicherheitsfachkräfte Unternehmensinformationen schützen, wie NIST-Frameworks und OWASP-Prinzipien Schutzmaßnahmen vorgeben und wie Schwachstellen nach ihren möglichen Folgen priorisiert werden.') },
    { title: t('Networking, Linux and SQL', 'Netzwerke, Linux und SQL'), text: t('I studied the movement of data across networks, common attack surfaces and hardening methods. I practised navigating Linux, managing files and permissions, and filtering and joining records in SQL.', 'Ich habe die Datenübertragung in Netzwerken, typische Angriffsflächen und Härtungsmethoden untersucht. Ich habe die Navigation in Linux, Datei- und Rechteverwaltung sowie das Filtern und Verknüpfen von SQL-Datensätzen geübt.') },
    { title: t('Detection, response and Python', 'Erkennung, Reaktion und Python'), text: t('I practised analysing network packets with Wireshark and tcpdump, explored Suricata signatures and SIEM searches with Splunk and Google SecOps (Chronicle), and studied incident triage, containment and recovery. I applied Python fundamentals to automate recurring analysis tasks and explored professional communication, escalation and AI-assisted career preparation.', 'Ich habe die Analyse von Netzwerkpaketen mit Wireshark und tcpdump geübt, Suricata-Signaturen und SIEM-Suchabfragen mit Splunk und Google SecOps (Chronicle) untersucht sowie Vorfallpriorisierung, Eindämmung und Wiederherstellung erarbeitet. Ich habe Python-Grundlagen zur Automatisierung wiederkehrender Analyseaufgaben eingesetzt und professionelle Kommunikation, Eskalation sowie KI-gestützte Berufsvorbereitung kennengelernt.') },
  ],
  professionalRelevance: t('I use this grounding in security operations to complement my ICS/OT cybersecurity research and my Hack The Box penetration testing preparation. It helps me connect technical observations with risk, defence and clear reporting.', 'Ich nutze diese Grundlagen des Sicherheitsbetriebs als Ergänzung zu meiner ICS-/OT-Cybersicherheitsforschung und meiner Hack-The-Box-Penetrationstestvorbereitung. Sie helfen mir, technische Beobachtungen mit Risikobewertung, Abwehr und verständlicher Berichterstattung zu verbinden.'),
} satisfies CourseDetails;

export const microsoftCybersecurityDetails = {
  url: 'https://www.coursera.org/professional-certificates/microsoft-cybersecurity-analyst',
  modules: [
    t('Introduction to Computers and Operating Systems and Security', 'Einführung in Computer, Betriebssysteme und Sicherheit'),
    t('Introduction to Networking and Cloud Computing', 'Einführung in Netzwerke und Cloud Computing'),
    t('Cybersecurity Threat Vectors and Mitigation', 'Angriffsvektoren der Cybersicherheit und Gegenmaßnahmen'),
    t('Cybersecurity Identity and Access Solutions using Azure AD', 'Sicherheitslösungen für Identität und Zugriff mit Azure AD'),
    t('Cybersecurity Solutions and Microsoft Defender', 'Cybersicherheitslösungen und Microsoft Defender'),
    t('Cybersecurity Tools and Technologies', 'Werkzeuge und Technologien der Cybersicherheit'),
    t('Cybersecurity Management and Compliance', 'Cybersicherheitsmanagement und Compliance'),
    t('Advanced Cybersecurity Concepts and Capstone Project', 'Fortgeschrittene Cybersicherheitskonzepte und Abschlussprojekt'),
    t('Microsoft SC-900 Exam Preparation and Practice', 'Vorbereitung und Übungen zur Microsoft-SC-900-Prüfung'),
  ],
  summary: t(
    'I extended my cybersecurity foundations into enterprise and Microsoft cloud security through nine courses. I studied operating systems, network and cloud infrastructure, threat mitigation, identity and access management and security governance. I explored Azure Active Directory, Microsoft Defender and security monitoring, bringing these topics together in a capstone focused on protecting business infrastructure.',
    'In neun Kursen habe ich meine Cybersicherheitsgrundlagen auf Unternehmens- und Microsoft-Cloud-Sicherheit erweitert. Ich habe Betriebssysteme, Netzwerk- und Cloud-Infrastruktur, Bedrohungsabwehr, Identitäts- und Zugriffsmanagement sowie Security Governance untersucht. Dabei habe ich Azure Active Directory, Microsoft Defender und Sicherheitsüberwachung kennengelernt und diese Themen in einem Abschlussprojekt zum Schutz von Unternehmensinfrastruktur zusammengeführt.',
  ),
  learningOutcomes: [
    { title: t('Enterprise security and identity', 'Unternehmenssicherheit und Identität'), items: [
      t('I learned to analyse network and endpoint attack surfaces and select safeguards for malware, phishing and unauthorised access.', 'Ich habe gelernt, Angriffsflächen von Netzwerken und Endgeräten zu analysieren und Schutzmaßnahmen gegen Schadsoftware, Phishing und unbefugte Zugriffe auszuwählen.'),
      t('I studied authentication, authorisation, multifactor authentication, single sign-on and role-based permissions in Azure Active Directory.', 'Ich habe Authentifizierung, Autorisierung, Mehrfaktorauthentifizierung, Single Sign-On und rollenbasierte Berechtigungen in Azure Active Directory untersucht.'),
      t('I strengthened my understanding of encryption, patch management and security policy as complementary defensive controls.', 'Ich habe mein Verständnis von Verschlüsselung, Patch-Management und Sicherheitsrichtlinien als ergänzenden Schutzmaßnahmen vertieft.'),
    ] },
    { title: t('Detection, governance and response', 'Erkennung, Governance und Reaktion'), items: [
      t('I explored Microsoft Defender capabilities and approaches to monitoring events through SIEM and SOAR workflows.', 'Ich habe Funktionen von Microsoft Defender und Ansätze zur Ereignisüberwachung mit SIEM- und SOAR-Workflows kennengelernt.'),
      t('I learned to relate security controls to compliance, data governance and organisational risk.', 'Ich habe gelernt, Sicherheitsmaßnahmen mit Compliance, Data Governance und Unternehmensrisiken zu verknüpfen.'),
      t('I worked through a security proposal for business network protection and studied the topics required for SC-900 preparation.', 'Ich habe ein Sicherheitskonzept zum Schutz eines Unternehmensnetzwerks erarbeitet und die Themen zur SC-900-Prüfungsvorbereitung behandelt.'),
    ] },
  ],
  skills: [
    { title: t('Microsoft ecosystem', 'Microsoft-Ökosystem'), tags: ['Microsoft Azure', 'Azure Active Directory (Microsoft Entra ID)', 'Microsoft Defender', 'Microsoft Sentinel', 'Windows PowerShell', 'IAM', 'MFA', 'SSO', 'RBAC', 'SIEM', 'SOAR', 'MITRE ATT&CK'] },
    { title: t('Enterprise defence', 'Unternehmensschutz'), tags: [t('Network and cloud security', 'Netzwerk- und Cloud-Sicherheit'), t('Endpoint security', 'Endgerätesicherheit'), t('Threat mitigation', 'Bedrohungsabwehr'), t('Security and penetration testing', 'Sicherheits- und Penetrationstests'), t('Vulnerability scanning', 'Schwachstellen-Scanning'), t('Cryptography', 'Kryptografie'), t('Patch management', 'Patch-Management'), t('Incident response', 'Vorfallsreaktion'), t('Security governance and compliance', 'Security Governance und Compliance'), t('SC-900 preparation', 'SC-900-Vorbereitung')] },
  ],
  curriculumHighlights: [
    { title: t('Operating systems, networks and threats', 'Betriebssysteme, Netzwerke und Bedrohungen'), text: t('I studied how computers, networks and cloud services work together, how vulnerabilities affect their security and how controls such as access restrictions and network filtering reduce risk.', 'Ich habe untersucht, wie Computer, Netzwerke und Cloud-Dienste zusammenarbeiten, wie Schwachstellen ihre Sicherheit beeinträchtigen und wie Zugriffsbeschränkungen und Netzwerkfilter Risiken verringern.') },
    { title: t('Identity and Microsoft Defender', 'Identität und Microsoft Defender'), text: t('I explored directory-based identity management, access policies and identity governance, then studied how Defender and Microsoft Sentinel support monitoring and orchestration in Azure. I also explored cloud security testing, scan interpretation, MITRE ATT&CK and penetration test planning in course scenarios.', 'Ich habe verzeichnisbasierte Identitätsverwaltung, Zugriffsrichtlinien und Identity Governance kennengelernt und anschließend untersucht, wie Defender und Microsoft Sentinel Überwachung und Orchestrierung in Azure unterstützen. Außerdem habe ich Cloud-Sicherheitstests, die Interpretation von Scan-Ergebnissen, MITRE ATT&CK und Penetrationstest-Planung in Kursbeispielen kennengelernt.') },
    { title: t('Security management and capstone', 'Sicherheitsmanagement und Abschlussprojekt'), text: t('I learned to frame security measures in terms of risk and compliance and to design a proposal for a protected enterprise network. I also reviewed Microsoft security, compliance and identity concepts for the separate SC-900 exam.', 'Ich habe gelernt, Sicherheitsmaßnahmen unter Risiko- und Compliance-Aspekten zu betrachten und ein Konzept für ein geschütztes Unternehmensnetzwerk zu entwickeln. Außerdem habe ich Microsoft-Sicherheits-, Compliance- und Identitätskonzepte für die separate SC-900-Prüfung wiederholt.') },
  ],
  professionalRelevance: t('I see identity-aware security, cloud controls and incident analysis as important additions to my defensive cybersecurity and DevSecOps toolbox, especially when designing resilient infrastructure and managing access to technical systems.', 'Ich sehe identitätsbezogene Sicherheit, Cloud-Schutzmaßnahmen und Vorfallsanalyse als wichtige Ergänzungen für meine defensive Cybersicherheit und DevSecOps, insbesondere bei der Konzeption resilienter Infrastruktur und der Zugriffsverwaltung technischer Systeme.'),
} satisfies CourseDetails;

export const awsCloudDetails = {
  url: 'https://www.coursera.org/professional-certificates/aws-cloud-technology-consultant',
  modules: [
    t('Introduction to Information Technology and AWS Cloud', 'Einführung in Informationstechnologie und die AWS Cloud'),
    t('AWS Cloud Technical Essentials', 'Technische Grundlagen der AWS Cloud'),
    t('Providing Technical Support for AWS Workloads', 'Technischer Support für AWS-Workloads'),
    t('Developing Applications in Python on AWS', 'Anwendungsentwicklung mit Python auf AWS'),
    t('Skills for Working as an AWS Cloud Consultant', 'Kompetenzen für die Tätigkeit als AWS-Cloud-Berater'),
    t('DevOps on AWS and Project Management', 'DevOps auf AWS und Projektmanagement'),
    t('Automation in the AWS Cloud', 'Automatisierung in der AWS Cloud'),
    t('Data Analytics and Databases on AWS', 'Datenanalyse und Datenbanken auf AWS'),
    t('Capstone: Following the AWS Well Architected Framework', 'Abschlussprojekt: Anwendung des AWS Well-Architected Framework'),
  ],
  summary: t(
    'I built a broad understanding of AWS cloud technology through nine courses spanning infrastructure, application development, workload support, data services, cloud automation and consulting. I learned to translate technical and business requirements into architecture decisions, to reason about service selection and security, and to understand the lifecycle of a cloud implementation from design to operation.',
    'In neun Kursen habe ich ein breites Verständnis von AWS-Cloud-Technologie aufgebaut, das Infrastruktur, Anwendungsentwicklung, Workload-Support, Datendienste, Cloud-Automatisierung und Beratung umfasst. Ich habe gelernt, technische und geschäftliche Anforderungen in Architekturentscheidungen zu übersetzen, die Auswahl und Sicherheit von Diensten zu bewerten und den Lebenszyklus einer Cloud-Implementierung von der Konzeption bis zum Betrieb zu verstehen.',
  ),
  learningOutcomes: [
    { title: t('Cloud infrastructure and applications', 'Cloud-Infrastruktur und Anwendungen'), items: [
      t('I compared compute, storage and database services such as EC2, Lambda, ECS, S3, RDS and DynamoDB.', 'Ich habe Compute-, Speicher- und Datenbankdienste wie EC2, Lambda, ECS, S3, RDS und DynamoDB verglichen.'),
      t('I practised using the AWS console and studied identity policies, roles and permissions through IAM.', 'Ich habe den Umgang mit der AWS-Konsole geübt und Identitätsrichtlinien, Rollen und Berechtigungen mit IAM untersucht.'),
      t('I learned the foundations of Python application development, cloud troubleshooting and technical customer support.', 'Ich habe Grundlagen der Python-Anwendungsentwicklung, der Cloud-Fehlersuche und des technischen Kundensupports erlernt.'),
    ] },
    { title: t('Automation, delivery and architecture', 'Automatisierung, Bereitstellung und Architektur'), items: [
      t('I explored AWS CLI, scripting, infrastructure as code with CloudFormation and automation with Systems Manager.', 'Ich habe AWS CLI, Skripting, Infrastructure as Code mit CloudFormation und Automatisierung mit Systems Manager kennengelernt.'),
      t('I studied software delivery and DevOps practices, compared agile and sequential project approaches, and explored cloud data pipelines and analytics.', 'Ich habe Softwarebereitstellung und DevOps-Praktiken untersucht, agile und sequenzielle Projektansätze verglichen und Cloud-Datenpipelines sowie Analysen kennengelernt.'),
      t('I applied the Well-Architected Framework to evaluate design trade-offs in a cloud architecture capstone.', 'Ich habe das Well-Architected Framework in einem Cloud-Architektur-Abschlussprojekt eingesetzt, um Entwurfsentscheidungen abzuwägen.'),
    ] },
  ],
  skills: [
    { title: t('AWS services', 'AWS-Dienste'), tags: ['AWS IAM', 'Amazon EC2', 'AWS Lambda', 'Amazon ECS', 'Amazon S3', 'Amazon RDS', 'Amazon DynamoDB', 'AWS CLI', 'AWS CloudFormation', 'AWS Systems Manager', 'AWS Config', 'Amazon CloudWatch', 'Amazon API Gateway', 'Amazon QuickSight'] },
    { title: t('Cloud engineering and consulting', 'Cloud-Engineering und Beratung'), tags: ['Python', 'Bash', 'DevOps', 'Infrastructure as Code (IaC)', 'ETL', 'AWS Well-Architected Framework', t('Cloud workload troubleshooting', 'Cloud-Workload-Fehlersuche'), t('Requirements analysis', 'Anforderungsanalyse'), t('Cloud architecture', 'Cloud-Architektur'), t('Project management', 'Projektmanagement')] },
  ],
  curriculumHighlights: [
    { title: t('Cloud infrastructure and development', 'Cloud-Infrastruktur und Entwicklung'), text: t('I learned to work with the AWS service ecosystem, including a static website example using S3, IAM permissions and Python application fundamentals. I studied how to troubleshoot problems and match cloud services to application requirements.', 'Ich habe das AWS-Dienstökosystem kennengelernt, einschließlich eines Beispiels für eine statische Website mit S3, IAM-Berechtigungen und Python-Anwendungsgrundlagen. Ich habe gelernt, Probleme zu untersuchen und Cloud-Dienste passend zu Anwendungsanforderungen auszuwählen.') },
    { title: t('DevOps, automation and data', 'DevOps, Automatisierung und Daten'), text: t('I practised command-line automation concepts, studied scripted provisioning and configuration with AWS tools, and explored ETL, database options, APIs and analytics. I also learned how consulting communication supports software delivery.', 'Ich habe Konzepte der Kommandozeilenautomatisierung geübt, skriptbasierte Bereitstellung und Konfiguration mit AWS-Werkzeugen untersucht sowie ETL, Datenbankoptionen, APIs und Datenanalyse kennengelernt. Außerdem habe ich gelernt, wie Beratungskommunikation die Softwarebereitstellung unterstützt.') },
    { title: t('Well-Architected design and capstone', 'Well-Architected Design und Abschlussprojekt'), text: t('I studied the six architecture pillars and how they balance operational effectiveness, security, reliability, performance, cost and sustainability. The capstone gave me a way to evaluate a proposed solution against these design goals.', 'Ich habe die sechs Architektursäulen untersucht und gelernt, wie sie betrieblichen Erfolg, Sicherheit, Zuverlässigkeit, Leistung, Kosten und Nachhaltigkeit ausbalancieren. Das Abschlussprojekt bot mir eine Möglichkeit, eine vorgeschlagene Lösung anhand dieser Entwurfsziele zu bewerten.') },
  ],
  professionalRelevance: t('I want to bring this cloud architecture and automation knowledge into secure software delivery, DevSecOps and scalable engineering systems. In particular, I value the way architectural choices connect technical reliability, security and business needs.', 'Ich möchte dieses Wissen zu Cloud-Architektur und Automatisierung in sichere Softwarebereitstellung, DevSecOps und skalierbare technische Systeme einbringen. Besonders wichtig ist mir, wie Architekturentscheidungen technische Zuverlässigkeit, Sicherheit und Geschäftsanforderungen miteinander verbinden.'),
} satisfies CourseDetails;

export const googleProjectDetails = {
  url: 'https://www.coursera.org/professional-certificates/google-project-management',
  modules: [
    t('Foundations of Project Management', 'Grundlagen des Projektmanagements'),
    t('Project Initiation: Starting a Successful Project', 'Projektinitiierung: Ein erfolgreiches Projekt starten'),
    t('Project Planning: Putting It All Together', 'Projektplanung: Alle Elemente zusammenführen'),
    t('Project Execution: Running the Project', 'Projektdurchführung: Das Projekt steuern'),
    t('Agile Project Management', 'Agiles Projektmanagement'),
    t('Capstone: Applying Project Management in the Real World', 'Abschlussprojekt: Projektmanagement in der Praxis anwenden'),
    t('Accelerate Your Job Search with AI', 'Die Stellensuche mit KI beschleunigen'),
  ],
  summary: t(
    'I learned how to structure and coordinate projects throughout their lifecycle, from clarifying objectives and stakeholder expectations to planning, execution and closing. The seven courses developed my understanding of traditional and agile delivery, documentation, risk, budgeting, quality and effective communication. A capstone allowed me to consolidate the techniques in a realistic project scenario.',
    'Ich habe gelernt, Projekte über ihren gesamten Lebenszyklus zu strukturieren und zu koordinieren, von der Klärung der Ziele und Stakeholder-Erwartungen über Planung und Durchführung bis zum Abschluss. Die sieben Kurse haben mein Verständnis von klassischen und agilen Vorgehensweisen, Dokumentation, Risiken, Budgetierung, Qualität und wirksamer Kommunikation erweitert. In einem Abschlussprojekt konnte ich die Methoden in einem realistischen Projektszenario zusammenführen.',
  ),
  learningOutcomes: [
    { title: t('Planning and coordination', 'Planung und Koordination'), items: [
      t('I learned to define scope, measurable goals, success criteria and stakeholder responsibilities using a project charter and RACI matrix.', 'Ich habe gelernt, Projektumfang, messbare Ziele, Erfolgskriterien und Stakeholder-Verantwortlichkeiten mithilfe eines Projektauftrags und einer RACI-Matrix zu definieren.'),
      t('I studied scheduling, milestones, estimates, budgets, dependencies and risk planning as inputs for a realistic delivery plan.', 'Ich habe Terminplanung, Meilensteine, Schätzungen, Budgets, Abhängigkeiten und Risikoplanung als Grundlagen eines realistischen Projektplans untersucht.'),
      t('I practised communicating project status, managing changes and using documentation to keep decisions traceable.', 'Ich habe geübt, den Projektstatus zu kommunizieren, Änderungen zu steuern und Entscheidungen durch Dokumentation nachvollziehbar zu machen.'),
    ] },
    { title: t('Agile delivery and quality', 'Agile Durchführung und Qualität'), items: [
      t('I learned how Scrum roles, artifacts, ceremonies and team collaboration support iterative delivery.', 'Ich habe gelernt, wie Scrum-Rollen, Artefakte, Ereignisse und Teamzusammenarbeit eine iterative Umsetzung unterstützen.'),
      t('I practised thinking in terms of product backlogs, user stories, sprint planning and value-driven prioritisation.', 'Ich habe geübt, in Produkt-Backlogs, User Stories, Sprintplanung und wertorientierter Priorisierung zu denken.'),
      t('I studied quality management, progress measurement, issue resolution and project closure, and applied the methods in a capstone.', 'Ich habe Qualitätsmanagement, Fortschrittsmessung, Problemlösung und Projektabschluss untersucht und die Methoden in einem Abschlussprojekt angewendet.'),
    ] },
  ],
  skills: [
    { title: t('Project lifecycle', 'Projektlebenszyklus'), tags: [t('Project charter', 'Projektauftrag'), 'RACI', 'SMART goals', t('Stakeholder analysis', 'Stakeholder-Analyse'), t('Scope management', 'Umfangsmanagement'), t('Scheduling and milestones', 'Terminplanung und Meilensteine'), t('Budget planning', 'Budgetplanung'), t('Risk management', 'Risikomanagement'), t('Quality management', 'Qualitätsmanagement'), t('Status reporting', 'Statusberichte')] },
    { title: t('Agile and collaboration', 'Agilität und Zusammenarbeit'), tags: ['Agile', 'Scrum', 'Waterfall', 'User Stories', 'Product Backlog', 'Sprint Planning', t('Change management', 'Änderungsmanagement'), t('Team communication', 'Teamkommunikation'), t('Project documentation', 'Projektdokumentation')] },
  ],
  curriculumHighlights: [
    { title: t('Initiation and planning', 'Initiierung und Planung'), text: t('I studied the project manager’s role, organisational structures, stakeholder needs and project objectives, and practised preparing documentation and plans that define expectations before implementation.', 'Ich habe die Rolle des Projektmanagements, Organisationsstrukturen, Stakeholder-Bedürfnisse und Projektziele untersucht und geübt, Dokumente und Pläne zu erstellen, die Erwartungen vor der Umsetzung definieren.') },
    { title: t('Execution and agile project management', 'Durchführung und agiles Projektmanagement'), text: t('I learned to monitor delivery, manage risks and issues, share progress and support team alignment. I explored how Scrum teams organise iterative work, refine priorities and learn from feedback.', 'Ich habe gelernt, die Umsetzung zu überwachen, Risiken und Probleme zu steuern, Fortschritte zu kommunizieren und gemeinsame Teamziele zu unterstützen. Ich habe untersucht, wie Scrum-Teams iterative Arbeit organisieren, Prioritäten verfeinern und aus Feedback lernen.') },
    { title: t('Applied project management', 'Angewandtes Projektmanagement'), text: t('I practised combining planning, communication, quality and stakeholder management in a capstone. I learned to organise the evidence of project decisions, communicate project achievements and explore AI-assisted career preparation.', 'Ich habe in einem Abschlussprojekt geübt, Planung, Kommunikation, Qualität und Stakeholder-Management zu verbinden. Ich habe gelernt, Projektentscheidungen zu dokumentieren, erreichte Ergebnisse zu kommunizieren und KI-gestützte Berufsvorbereitung kennengelernt.') },
  ],
  professionalRelevance: t('I apply this perspective to planning technical work, coordinating research and software development, and connecting engineering decisions with milestones, risks and stakeholder needs.', 'Ich nutze diese Perspektive für die Planung technischer Arbeit, die Koordination von Forschung und Softwareentwicklung sowie die Verknüpfung technischer Entscheidungen mit Meilensteinen, Risiken und Stakeholder-Bedürfnissen.'),
} satisfies CourseDetails;

export const googleAiDetails = {
  url: 'https://www.coursera.org/specializations/ai-essentials-google',
  modules: [
    t('Introduction to AI', 'Einführung in KI'),
    t('Maximize Productivity With AI Tools', 'Produktivität mit KI-Werkzeugen steigern'),
    t('Discover the Art of Prompting', 'Die Kunst des Promptings entdecken'),
    t('Use AI Responsibly', 'KI verantwortungsvoll einsetzen'),
    t('Stay Ahead of the AI Curve', 'Mit der KI-Entwicklung Schritt halten'),
  ],
  summary: t(
    'I developed practical AI literacy across five courses, from understanding how AI systems learn from data to using generative tools for everyday tasks. I practised directing AI with structured prompts, refining its output and evaluating where AI can support a workflow. I also strengthened my awareness of privacy, bias, security and the importance of human judgement.',
    'In fünf Kursen habe ich praktische KI-Kompetenz aufgebaut, vom Verständnis des Lernens von KI-Systemen aus Daten bis zum Einsatz generativer Werkzeuge für alltägliche Aufgaben. Ich habe geübt, KI durch strukturierte Prompts anzuleiten, Ergebnisse zu verbessern und zu bewerten, wo KI einen Arbeitsablauf unterstützen kann. Außerdem habe ich mein Bewusstsein für Datenschutz, Verzerrungen, Sicherheit und die Bedeutung menschlichen Urteilsvermögens vertieft.',
  ),
  learningOutcomes: [
    { title: t('AI literacy and productivity', 'KI-Kompetenz und Produktivität'), items: [
      t('I learned to explain basic AI concepts and recognise the strengths and limitations of generative systems.', 'Ich habe gelernt, grundlegende KI-Konzepte zu erklären und die Stärken und Grenzen generativer Systeme zu erkennen.'),
      t('I practised using AI for brainstorming, summarisation, content creation and organising work more efficiently.', 'Ich habe den KI-Einsatz für Ideenfindung, Zusammenfassungen, Inhaltserstellung und effizientere Arbeitsorganisation geübt.'),
      t('I learned to give AI clear context, instructions and desired output formats, and to iterate when results need improvement.', 'Ich habe gelernt, KI klaren Kontext, Anweisungen und gewünschte Ausgabeformate zu geben und Ergebnisse bei Bedarf schrittweise zu verbessern.'),
    ] },
    { title: t('Responsible and adaptable AI use', 'Verantwortungsvoller und anpassungsfähiger KI-Einsatz'), items: [
      t('I explored prompting with examples and critically checked generated responses for usefulness and reliability.', 'Ich habe Prompting mit Beispielen erprobt und generierte Antworten kritisch auf Nutzen und Verlässlichkeit geprüft.'),
      t('I studied AI risks such as biased results, information exposure and overreliance, and learned to retain human oversight.', 'Ich habe KI-Risiken wie verzerrte Ergebnisse, Informationspreisgabe und übermäßiges Vertrauen untersucht und gelernt, menschliche Kontrolle beizubehalten.'),
      t('I developed an approach to evaluating new AI tools and keeping my knowledge current.', 'Ich habe einen Ansatz entwickelt, neue KI-Werkzeuge zu bewerten und mein Wissen aktuell zu halten.'),
    ] },
  ],
  skills: [
    { title: t('Generative AI and workflows', 'Generative KI und Arbeitsabläufe'), tags: ['Generative AI', 'Google Gemini', 'Prompt Engineering', 'Few-shot prompting', t('Context and instruction design', 'Kontext- und Anweisungsgestaltung'), t('Prompt refinement', 'Prompt-Optimierung'), t('AI-assisted productivity', 'KI-gestützte Produktivität'), t('Content generation', 'Inhaltserstellung')] },
    { title: t('Critical and responsible use', 'Kritischer und verantwortungsvoller Einsatz'), tags: [t('AI literacy', 'KI-Kompetenz'), t('Output evaluation', 'Ergebnisbewertung'), t('Bias awareness', 'Bewusstsein für Verzerrungen'), t('Data privacy', 'Datenschutz'), t('AI security', 'KI-Sicherheit'), t('Human oversight', 'Menschliche Kontrolle'), t('Responsible AI', 'Verantwortungsvolle KI')] },
  ],
  curriculumHighlights: [
    { title: t('AI foundations and productivity', 'KI-Grundlagen und Produktivität'), text: t('I studied how AI systems use data and how generative AI can help with ideas, content and workplace tasks. I practised identifying suitable use cases and evaluating AI-generated material.', 'Ich habe untersucht, wie KI-Systeme Daten nutzen und wie generative KI bei Ideen, Inhalten und beruflichen Aufgaben helfen kann. Ich habe geübt, geeignete Anwendungsfälle zu erkennen und KI-generierte Inhalte zu bewerten.') },
    { title: t('Prompting and iteration', 'Prompting und Iteration'), text: t('I learned to improve results by defining the task, adding context and examples, specifying the expected form and refining the prompt based on the response.', 'Ich habe gelernt, Ergebnisse zu verbessern, indem ich die Aufgabe definiere, Kontext und Beispiele ergänze, die erwartete Form angebe und den Prompt anhand der Antwort verfeinere.') },
    { title: t('Responsible AI and continuous learning', 'Verantwortungsvolle KI und kontinuierliches Lernen'), text: t('I studied the effects of bias, privacy and security risks and the need to review generated information. I developed strategies for experimenting responsibly with AI tools and following developments in the field.', 'Ich habe die Auswirkungen von Verzerrungen, Datenschutz- und Sicherheitsrisiken sowie die Notwendigkeit der Prüfung generierter Informationen untersucht. Ich habe Strategien entwickelt, KI-Werkzeuge verantwortungsvoll auszuprobieren und Entwicklungen im Fachgebiet zu verfolgen.') },
  ],
  professionalRelevance: t('I combine these practical prompting and evaluation skills with my technical interests in agentic AI, software engineering and research workflows. Responsible AI use is especially relevant to my interests in security and reliable intelligent systems.', 'Ich verbinde diese praktischen Prompting- und Bewertungskompetenzen mit meinen technischen Interessen an agentischer KI, Softwareentwicklung und Forschungsworkflows. Verantwortungsvolle KI-Nutzung ist besonders relevant für meine Interessen an Sicherheit und zuverlässigen intelligenten Systemen.'),
} satisfies CourseDetails;
