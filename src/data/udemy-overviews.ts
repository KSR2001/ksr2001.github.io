import type { BilingualText, CourseDetails } from './portfolio-documents.ts';

const t = (en: string, de: string): BilingualText => ({ en, de });

export const claudeDetails = {
  url: 'https://www.udemy.com/course/claude-aiagents-cowork-masterclass/',
  summary: t(
    'This masterclass introduces Claude as a workspace for software development, research and business tasks. Its Claude Code material covers working with a codebase from the terminal, planning changes, previewing applications, debugging and deployment. Claude Cowork exercises show how agents can work across documents, research sources and spreadsheets. The course also covers how prompts, project instructions, context, skills, plugins and connectors shape the work an agent can do. The public listing includes agent teams, Excel analysis, PowerPoint reporting and Claude Design, with examples spanning finance, marketing, legal document review and research.',
    'Der Masterclass-Kurs führt in Claude als Arbeitsumgebung für Softwareentwicklung, Recherche und betriebliche Aufgaben ein. Claude Code behandelt die Arbeit mit einer Codebasis im Terminal, die Planung von Änderungen, Anwendungsvorschauen, Fehlersuche und Bereitstellung. Übungen mit Claude Cowork zeigen, wie Agenten mit Dokumenten, Recherchequellen und Tabellen arbeiten können. Der Kurs behandelt außerdem, wie Prompts, Projektanweisungen, Kontext, Skills, Plugins und Konnektoren die Arbeit von Agenten beeinflussen. Die öffentliche Kursseite führt Agententeams, Excel-Analysen, Berichte mit PowerPoint und Claude Design auf und nennt Beispiele aus Finanzen, Marketing, juristischer Dokumentenprüfung und Recherche.',
  ),
  learningOutcomes: [
    { title: t('Software development and design', 'Softwareentwicklung und Design'), items: [
      t('Use the Claude Code terminal to scaffold, preview, debug and deploy full-stack websites and applications.', 'Mit Claude Code im Terminal das Grundgerüst für Full-Stack-Websites und Anwendungen erstellen, Vorschauen nutzen, Fehler beheben und Anwendungen bereitstellen.'),
      t('Structure prompts and manage context for code generation, creative work and problem solving.', 'Prompts strukturieren und Kontext für Codegenerierung, kreative Arbeit und Problemlösung verwalten.'),
      t('Explore Claude Design for design systems, slide decks, mobile app concepts and product concepts.', 'Claude Design für Designsysteme, Präsentationen, Konzepte für mobile Apps und Produktentwürfe erproben.'),
    ] },
    { title: t('Agent workflows and integrations', 'Agenten-Workflows und Integrationen'), items: [
      t('Use Claude Cowork agents to automate routine finance, legal, marketing, analysis and research tasks.', 'Mit Claude-Cowork-Agenten wiederkehrende Aufgaben in Finanzen, Recht, Marketing, Analyse und Recherche automatisieren.'),
      t('Extend agent capabilities with reusable skills and plugins.', 'Agenten mit wiederverwendbaren Skills und Plugins um zusätzliche Funktionen erweitern.'),
      t('Connect Claude with services such as Gmail, Slack and Salesforce through MCP for workflows that span tools.', 'Claude über MCP mit Diensten wie Gmail, Slack und Salesforce für werkzeugübergreifende Abläufe verbinden.'),
      t('Coordinate subagents and teams across multi-step projects, from initial research through distribution of results by email.', 'Subagenten und Agententeams über mehrstufige Projekte hinweg koordinieren, von der ersten Recherche bis zum Versand der Ergebnisse per E-Mail.'),
    ] },
    { title: t('Analysis and reporting', 'Analyse und Berichterstattung'), items: [
      t('Use specialist plugins to prepare data, run statistical analyses and produce dashboards and reports.', 'Mit spezialisierten Plugins Daten aufbereiten, statistische Analysen durchführen sowie Dashboards und Berichte erstellen.'),
      t('In Excel, clean data, address missing values, apply conditional formatting and present the results in charts and dashboards.', 'In Excel Daten bereinigen, fehlende Werte behandeln, bedingte Formatierung einsetzen und Ergebnisse in Diagrammen und Dashboards darstellen.'),
      t('Generate branded PowerPoint decks and executive summaries from raw data and research.', 'Aus Rohdaten und Rechercheergebnissen PowerPoint-Präsentationen im Corporate Design und Zusammenfassungen für Entscheidungsträger erstellen.'),
      t('Build financial models using Claude Cowork and Excel.', 'Finanzmodelle mit Claude Cowork und Excel erstellen.'),
    ] },
  ],
  skills: [
    { title: t('Claude and integrations', 'Claude und Integrationen'), tags: [
      'Claude Chat', 'Claude Code', 'Claude Cowork', 'Claude Design', 'Model Context Protocol (MCP)', 'Gmail', 'Slack', 'Salesforce', 'Google Drive',
    ] },
    { title: t('Development and automation', 'Entwicklung und Automatisierung'), tags: [
      'Prompt Engineering', t('Context management', 'Kontextverwaltung'), t('Skills and plugins', 'Skills und Plugins'),
      t('Subagents and agent teams', 'Subagenten und Agententeams'), t('Full-stack prototyping', 'Full-Stack-Prototyping'), 'VS Code', 'Playwright',
    ] },
    { title: t('Analysis and communication', 'Analyse und Kommunikation'), tags: [
      'Microsoft Excel', 'Microsoft PowerPoint', t('Financial modelling', 'Finanzmodellierung'), t('Data visualisation', 'Datenvisualisierung'),
    ] },
  ],
  curriculumHighlights: [
    { title: t('Claude Chat and Cowork', 'Claude Chat und Cowork'), text: t('The public lessons cover Claude Desktop, tokens and context windows, project workspaces, threads and artifacts, research synthesis, MCP connectors, and creating and testing skills.', 'Die öffentlich aufgeführten Lektionen behandeln Claude Desktop, Tokens und Kontextfenster, Projektbereiche, Threads und Artefakte, das Zusammenführen von Rechercheergebnissen, MCP-Konnektoren sowie das Erstellen und Testen von Skills.') },
    { title: t('Claude Code and example applications', 'Claude Code und Beispielanwendungen'), text: t('Examples include landing pages in VS Code, using Playwright for competitor research, and a nutrition-tracker case study with Next.js, TypeScript, SQLite and Gemini. The tracker illustrates plan mode, project instructions in CLAUDE.md and iterative refinement.', 'Zu den Beispielen gehören Landingpages in VS Code, der Einsatz von Playwright für Wettbewerbsrecherchen und eine Fallstudie zu einem Ernährungstracker mit Next.js, TypeScript, SQLite und Gemini. Der Tracker veranschaulicht Planungsmodus, Projektanweisungen in CLAUDE.md und schrittweise Verbesserungen.') },
    { title: t('Office and business examples', 'Office- und Geschäftsbeispiele'), text: t('Public examples include modelling property cash flows and valuation in Excel and turning research documents into editable PowerPoint presentations. The course also advertises workflow examples for legal review, marketing and coordinated agent work.', 'Öffentliche Beispiele behandeln die Modellierung von Immobilien-Cashflows und Bewertungen in Excel sowie die Erstellung bearbeitbarer PowerPoint-Präsentationen aus Rechercheunterlagen. Die Kursseite nennt außerdem Arbeitsabläufe für juristische Prüfungen, Marketing und koordinierte Agentenarbeit.') },
  ],
  professionalRelevance: t(
    'The material is relevant to AI-assisted software engineering, research synthesis and documentation for defensive cybersecurity research. The course exercises provide context for those interests. Project work and research results are presented separately in the portfolio.',
    'Die Inhalte sind für KI-gestützte Softwareentwicklung, die Zusammenführung von Rechercheergebnissen und die Dokumentation in der defensiven Cybersicherheitsforschung relevant. Die Kursübungen ergänzen diese Interessen. Projektarbeit und Forschungsergebnisse werden im Portfolio separat dargestellt.',
  ),
} satisfies CourseDetails;

export const mlopsDetails = {
  url: 'https://www.udemy.com/course/complete-mlops-bootcamp-with-10-end-to-end-ml-projects/',
  summary: t(
    'The bootcamp covers the operational side of machine learning, from versioning code and datasets to tracking experiments, serving models and monitoring the resulting systems. It starts with Python and Git, then connects Docker containers, MLflow and DVC to reproducible project workflows. The course description extends that workflow to Apache Airflow on Astronomer, continuous integration and deployment, and delivery with Amazon SageMaker or Hugging Face tooling. The publicly visible projects show how different models can use the same tracking approach, from a simple classification example through housing-price regression and a neural network for wine-quality prediction.',
    'Das Bootcamp behandelt den Betrieb von Machine-Learning-Systemen, von der Versionierung von Code und Datensätzen über die Versuchsprotokollierung bis zur Bereitstellung und Überwachung von Modellen. Es beginnt mit Python und Git und verbindet Docker-Container, MLflow und DVC zu reproduzierbaren Projektabläufen. Die Kursbeschreibung erweitert diese Abläufe um Apache Airflow auf Astronomer, kontinuierliche Integration und Bereitstellung sowie den Einsatz von Amazon SageMaker oder Werkzeugen von Hugging Face. Die öffentlich sichtbaren Projekte zeigen, wie sich derselbe Ansatz zur Versuchsprotokollierung für verschiedene Modelle nutzen lässt, von einfacher Klassifikation über Immobilienpreisregression bis zu einem neuronalen Netz für die Weinqualitätsprognose.',
  ),
  learningOutcomes: [
    { title: t('Reproducible workflows', 'Reproduzierbare Arbeitsabläufe'), items: [
      t('Build scalable MLOps pipelines with Git-managed code, Docker containers and automated CI/CD.', 'Skalierbare MLOps-Pipelines mit Git-versioniertem Code, Docker-Containern und automatisierter CI/CD aufbauen.'),
      t('Track experiments and version datasets and models with MLflow and DVC.', 'Experimente mit MLflow und DVC nachvollziehbar protokollieren sowie Datensätze und Modelle versionieren.'),
      t('Automate extract, transform and load (ETL) and machine learning workflows with Apache Airflow and Astronomer’s Astro platform.', 'ETL-Prozesse zur Extraktion, Transformation und zum Laden von Daten sowie ML-Workflows mit Apache Airflow und der Astro-Plattform von Astronomer automatisieren.'),
    ] },
    { title: t('Deployment and operations', 'Bereitstellung und Betrieb'), items: [
      t('Deploy end-to-end machine learning and NLP examples with Amazon SageMaker and Hugging Face tools.', 'Durchgängige Beispiele für maschinelles Lernen und Sprachverarbeitung mit Amazon SageMaker und Werkzeugen von Hugging Face bereitstellen.'),
      t('Monitor model and pipeline performance with Grafana dashboards backed by PostgreSQL.', 'Die Leistung von Modellen und Pipelines mit Grafana-Dashboards auf Basis von PostgreSQL überwachen.'),
    ] },
  ],
  skills: [
    { title: t('Engineering and reproducibility', 'Entwicklung und Reproduzierbarkeit'), tags: ['Python', 'Git', 'GitHub', 'Docker', 'MLflow', 'DVC', 'DagsHub', t('Model registry', 'Modellregistrierung')] },
    { title: t('Orchestration and deployment', 'Orchestrierung und Bereitstellung'), tags: ['Apache Airflow', 'Astronomer Astro', 'ETL', 'CI/CD', 'GitHub Actions', 'Amazon SageMaker', 'Hugging Face'] },
    { title: t('Observability', 'Systembeobachtung'), tags: ['Grafana', 'PostgreSQL'] },
  ],
  curriculumHighlights: [
    { title: t('Python, Git and tracking', 'Python, Git und Versuchsprotokollierung'), text: t('The visible modules include Python prerequisites, branches and merge conflicts, MLflow tracking servers and a model registry. DVC and DagsHub examples connect dataset and model versions with shared experiment history.', 'Die sichtbaren Module behandeln Python-Grundlagen, Branches und Merge-Konflikte, MLflow-Tracking-Server und eine Modellregistrierung. Beispiele mit DVC und DagsHub verbinden Datensatz- und Modellversionen mit gemeinsam genutzten Versuchshistorien.') },
    { title: t('Project examples', 'Projektbeispiele'), text: t('Visible lectures log parameters, metrics and artifacts for Iris logistic regression, compare random-forest settings for California housing prices and track RMSE when training a neural network to predict wine quality.', 'Sichtbare Lektionen protokollieren Parameter, Metriken und Artefakte für logistische Regression am Iris-Datensatz, vergleichen Random-Forest-Einstellungen für kalifornische Immobilienpreise und erfassen den RMSE beim Training eines neuronalen Netzes zur Vorhersage der Weinqualität.') },
    { title: t('Workflow automation and delivery', 'Automatisierung und Bereitstellung'), text: t('The description lists GitHub Actions for testing and deployment, Airflow ETL, transformer-model delivery with Hugging Face, machine learning and generative AI deployment on AWS, and monitoring with Grafana and PostgreSQL.', 'Die Beschreibung nennt GitHub Actions für Tests und Bereitstellung, ETL mit Airflow, die Bereitstellung von Transformer-Modellen mit Hugging Face, die Bereitstellung von ML und generativer KI auf AWS sowie Monitoring mit Grafana und PostgreSQL.') },
  ],
  professionalRelevance: t(
    'Reproducible experiments, versioned data and production monitoring are relevant to the machine learning and anomaly detection methods used in my BSI master’s thesis on ICS/OT cybersecurity. The course provides a framework for thinking about how research software and intelligent systems are maintained after experimentation.',
    'Reproduzierbare Versuche, versionierte Daten und Monitoring im Betrieb sind für die in meiner BSI-Masterarbeit zur ICS/OT-Cybersicherheit eingesetzten Methoden des maschinellen Lernens und der Anomalieerkennung relevant. Der Kurs vermittelt einen Rahmen dafür, wie Forschungssoftware und intelligente Systeme nach der Experimentierphase gepflegt werden können.',
  ),
} satisfies CourseDetails;

export const germanDetails = {
  url: 'https://www.udemy.com/course/germanwithjohnberlin/',
  summary: t(
    'John Berlin’s course progresses from introductory German to intermediate content at A1, A2 and B1. The predominantly English instruction pairs grammar explanations with exercises in constructing sentences, applying case endings and changing word order. The public A1 modules start with pronunciation, articles, pronouns and common verbs. The A2 modules develop longer sentences through conjunctions, relative clauses, prepositions and passive constructions. The public B1 introduction describes more complex sentence structures for intermediate communication. The published learning objectives cover written German, speaking and listening alongside grammar. The Udemy document is a course completion certificate. Goethe-Zertifikat A1 is listed separately as my formal credential.',
    'John Berlins Kurs führt von den Grundlagen der deutschen Sprache über A1 und A2 bis zu Inhalten auf B1-Niveau. Der überwiegend englischsprachige Unterricht verbindet Grammatikerklärungen mit Übungen zum Satzbau, zu Kasusendungen und zur Wortstellung. Die öffentlich sichtbaren A1-Module beginnen mit Aussprache, Artikeln, Pronomen und häufigen Verben. Die A2-Module behandeln längere Sätze mit Konjunktionen, Relativsätzen, Präpositionen und Passivkonstruktionen. Die öffentliche B1-Einführung beschreibt komplexere Satzstrukturen für die Kommunikation auf mittlerem Niveau. Zu den veröffentlichten Lernzielen zählen neben Grammatik auch Schreiben, Sprechen und Hörverstehen. Das Udemy-Dokument bescheinigt den Kursabschluss. Das Goethe-Zertifikat A1 ist separat als formaler Nachweis aufgeführt.',
  ),
  learningOutcomes: [
    { title: t('Language development', 'Sprachentwicklung'), items: [
      t('Progress through German course content from A1 foundations to intermediate B1 material.', 'Deutsche Kursinhalte von den A1-Grundlagen bis zu B1-Inhalten auf mittlerem Niveau erarbeiten.'),
      t('Apply German grammar to phrases, simple sentences and more complex sentence structures.', 'Deutsche Grammatik in Wortgruppen, einfachen Sätzen und komplexeren Satzstrukturen anwenden.'),
      t('Develop written German through structured sentence practice.', 'Schriftliches Deutsch durch angeleitete Übungen zum Satzbau weiterentwickeln.'),
      t('Practise spoken German and develop listening comprehension.', 'Gesprochenes Deutsch üben und das Hörverstehen weiterentwickeln.'),
    ] },
  ],
  skills: [
    { title: t('Communication', 'Kommunikation'), tags: [t('Pronunciation', 'Aussprache'), t('Vocabulary', 'Wortschatz'), t('Writing', 'Schreiben'), t('Speaking', 'Sprechen'), t('Listening comprehension', 'Hörverstehen')] },
    { title: t('Grammar', 'Grammatik'), tags: [t('Sentence structure', 'Satzbau'), t('Articles and cases', 'Artikel und Kasus'), t('Verb conjugation and tenses', 'Verbkonjugation und Zeitformen'), t('Modal verbs', 'Modalverben'), t('Prepositions', 'Präpositionen'), t('Relative clauses and passive voice', 'Relativsätze und Passiv')] },
  ],
  curriculumHighlights: [
    { title: t('A1 · Language foundations', 'A1 · Sprachliche Grundlagen'), text: t('Letter sounds, introductions, verb conjugation, articles and pronouns, nominative, accusative, dative and genitive, and the construction of statements, questions and requests.', 'Lautbildung, Sich-Vorstellen, Verbkonjugation, Artikel und Pronomen, Nominativ, Akkusativ, Dativ und Genitiv sowie der Aufbau von Aussagen, Fragen und Aufforderungen.') },
    { title: t('A2 · Connected sentences', 'A2 · Zusammenhängende Sätze'), text: t('Conjunctions, relative clauses, reflexive pronouns, verb–preposition combinations and passive constructions, including examples with modal verbs.', 'Konjunktionen, Relativsätze, Reflexivpronomen, Kombinationen aus Verben und Präpositionen sowie Passivkonstruktionen, auch mit Modalverben.') },
    { title: t('B1 · Intermediate structures', 'B1 · Strukturen der Mittelstufe'), text: t('The public level introduction describes intermediate expression through more complex sentences and a wider range of conjunctions.', 'Die öffentliche Einführung zur Niveaustufe beschreibt die Ausdrucksfähigkeit auf mittlerem Niveau anhand komplexerer Sätze und einer größeren Auswahl an Konjunktionen.') },
  ],
  professionalRelevance: t(
    'The course supports everyday communication and my continued study of German in Münster. My portfolio lists German at B1 and current enrolment in a B2 course. The Udemy certificate documents coursework, while my formal Goethe credential is at A1.',
    'Der Kurs unterstützt die alltägliche Kommunikation und mein weiteres Deutschlernen in Münster. Im Portfolio sind Deutschkenntnisse auf B1-Niveau und die aktuelle Teilnahme an einem B2-Kurs angegeben. Die Udemy-Bescheinigung dokumentiert die Kursteilnahme. Mein formaler Goethe-Nachweis liegt auf A1-Niveau.',
  ),
} satisfies CourseDetails;

export const mathematicsDetails = {
  url: 'https://www.udemy.com/course/mathematics-basics-to-advanced-for-data-science-and-ml/',
  summary: t(
    'This course connects the mathematics behind data science to decisions about how to represent data, handle uncertainty and optimise models. The linear algebra material moves from scalars, vectors and matrices to transformations, eigenvalues and principal component analysis. The course description presents calculus as a way to reason about how quantities change and how model objectives can be improved. Probability and statistics provide methods for describing distributions, designing samples and drawing conclusions about populations. The visible curriculum includes Python-based statistical analysis and examples that connect these ideas to regression, neural networks and dimensionality reduction.',
    'Der Kurs verknüpft die Mathematik hinter Data Science mit Entscheidungen zur Darstellung von Daten, zum Umgang mit Unsicherheit und zur Optimierung von Modellen. Die lineare Algebra führt von Skalaren, Vektoren und Matrizen über Transformationen und Eigenwerte bis zur Hauptkomponentenanalyse. Die Kursbeschreibung stellt die Analysis als Werkzeug vor, um Änderungen von Größen und Verbesserungen von Modellzielfunktionen zu verstehen. Wahrscheinlichkeitsrechnung und Statistik liefern Methoden zur Beschreibung von Verteilungen, zur Stichprobenplanung und für Schlussfolgerungen über Grundgesamtheiten. Der sichtbare Lehrplan umfasst statistische Analysen mit Python und Beispiele mit Bezug zu Regression, neuronalen Netzen und Dimensionsreduktion.',
  ),
  learningOutcomes: [
    { title: t('Model representation and optimisation', 'Modelldarstellung und Optimierung'), items: [
      t('Use derivatives and integrals to reason about change and optimisation in machine learning and data analysis.', 'Ableitungen und Integrale einsetzen, um Änderungen und Optimierung in maschinellem Lernen und Datenanalyse zu verstehen.'),
      t('Work with vectors, matrices and eigenvalues to represent data and understand model structure.', 'Mit Vektoren, Matrizen und Eigenwerten Daten darstellen und Modellstrukturen verstehen.'),
    ] },
    { title: t('Uncertainty and evidence', 'Unsicherheit und Datengrundlage'), items: [
      t('Apply probability to predictions and uncertainty in data.', 'Wahrscheinlichkeitsrechnung auf Vorhersagen und Unsicherheit in Daten anwenden.'),
      t('Use statistics to analyse data, interpret results and support decisions.', 'Daten statistisch analysieren, Ergebnisse interpretieren und Entscheidungen fundieren.'),
    ] },
  ],
  skills: [
    { title: t('Model mathematics', 'Mathematische Modellgrundlagen'), tags: [
      t('Linear algebra', 'Lineare Algebra'), t('Vectors and matrices', 'Vektoren und Matrizen'), t('Eigenvalues', 'Eigenwerte'),
      t('Principal component analysis (PCA)', 'Hauptkomponentenanalyse (PCA)'), t('Differential and integral calculus', 'Differential- und Integralrechnung'), t('Optimisation', 'Optimierung'),
    ] },
    { title: t('Probability and statistics', 'Wahrscheinlichkeitsrechnung und Statistik'), tags: [
      t('Probability distributions', 'Wahrscheinlichkeitsverteilungen'), t('Descriptive and inferential statistics', 'Deskriptive und schließende Statistik'),
      t('Sampling', 'Stichprobenverfahren'), t('Confidence intervals', 'Konfidenzintervalle'), t('Hypothesis testing', 'Hypothesentests'), 'Python',
    ] },
  ],
  curriculumHighlights: [
    { title: t('Linear algebra for data representation', 'Lineare Algebra zur Datendarstellung'), text: t('Public lessons cover vector and matrix operations, transformations and eigenvalues, with examples involving regression, embeddings, image processing and PCA.', 'Öffentliche Lektionen behandeln Vektor- und Matrixoperationen, Transformationen und Eigenwerte mit Beispielen zu Regression, Embeddings, Bildverarbeitung und PCA.') },
    { title: t('Calculus for model objectives', 'Analysis für Modellzielfunktionen'), text: t('The course description connects limits, derivatives and integrals to changes in model objectives and optimisation in data science.', 'Die Kursbeschreibung verbindet Grenzwerte, Ableitungen und Integrale mit Änderungen von Modellzielfunktionen und Optimierung in Data Science.') },
    { title: t('Distributions and statistical inference', 'Verteilungen und statistische Inferenz'), text: t('Visible lectures cover sampling, measures of centre and spread, probability distributions, Q–Q plots, the central limit theorem, estimates, confidence intervals and hypothesis tests.', 'Sichtbare Lektionen behandeln Stichprobenverfahren, Lage- und Streuungsmaße, Wahrscheinlichkeitsverteilungen, Q–Q-Diagramme, den zentralen Grenzwertsatz, Schätzer, Konfidenzintervalle und Hypothesentests.') },
  ],
  professionalRelevance: t(
    'These foundations support my work with machine learning, anomaly scores and computer vision. Linear algebra helps explain feature and image representations. Probability, inference and optimisation help interpret model results and evaluate design choices in AI research.',
    'Diese Grundlagen unterstützen meine Arbeit mit maschinellem Lernen, Anomaliewerten und Computer Vision. Lineare Algebra hilft, Merkmals- und Bilddarstellungen zu verstehen. Wahrscheinlichkeitsrechnung, Inferenz und Optimierung unterstützen die Interpretation von Modellergebnissen und die Bewertung von Entwurfsentscheidungen in der KI-Forschung.',
  ),
} satisfies CourseDetails;

export const dataScienceDetails = {
  url: 'https://www.udemy.com/course/complete-machine-learning-nlp-bootcamp-mlops-deployment/',
  summary: t(
    'The bootcamp connects Python programming and the mathematics behind data science with machine learning, deep learning and natural language processing. The publicly visible opening lessons cover setting up reproducible Python workspaces, built-in data structures, functions, file handling and exceptions. The description includes the principles behind machine learning algorithms, model selection and evaluation, and more advanced topics such as neural networks and transformers. The course also presents end-to-end exercises that connect model building with deployment and machine learning operations. Its listed tools include scikit-learn, TensorFlow, PyTorch, MLflow, DVC and BentoML.',
    'Das Bootcamp verbindet Python-Programmierung und die mathematischen Grundlagen von Data Science mit maschinellem Lernen, Deep Learning und der Verarbeitung natürlicher Sprache. Die öffentlich sichtbaren Einstiegslektionen behandeln reproduzierbare Python-Arbeitsumgebungen, eingebaute Datenstrukturen, Funktionen, Dateiverarbeitung und Ausnahmebehandlung. Die Beschreibung nennt die Grundlagen von ML-Algorithmen, Modellauswahl und -bewertung sowie weiterführende Themen wie neuronale Netze und Transformer. Der Kurs stellt außerdem durchgängige Übungen vor, die Modellentwicklung mit Bereitstellung und MLOps verbinden. Zu den aufgeführten Werkzeugen gehören scikit-learn, TensorFlow, PyTorch, MLflow, DVC und BentoML.',
  ),
  learningOutcomes: [
    { title: t('Foundations and model development', 'Grundlagen und Modellentwicklung'), items: [
      t('Explain and apply introductory and advanced machine learning and natural language processing concepts.', 'Grundlegende und weiterführende Konzepte des maschinellen Lernens und der Sprachverarbeitung erklären und anwenden.'),
      t('Implement machine learning algorithms using their mathematical principles.', 'ML-Algorithmen auf Grundlage ihrer mathematischen Prinzipien implementieren.'),
      t('Develop and improve models with established tools, using model selection, evaluation and hyperparameter tuning.', 'Mit etablierten Werkzeugen Modelle entwickeln und durch Modellauswahl, Bewertung und Hyperparameteroptimierung verbessern.'),
      t('Explain how optimisers, loss functions, neural networks and convolutional networks contribute to deep learning.', 'Den Beitrag von Optimierungsverfahren, Verlustfunktionen, neuronalen Netzen und Faltungsnetzen zum Deep Learning erklären.'),
    ] },
    { title: t('Applied workflows', 'Angewandte Arbeitsabläufe'), items: [
      t('Apply machine learning, NLP and MLOps concepts together in end-to-end course projects and case studies.', 'Maschinelles Lernen, Sprachverarbeitung und MLOps gemeinsam in durchgängigen Kursprojekten und Fallstudien anwenden.'),
    ] },
  ],
  skills: [
    { title: t('Programming and data handling', 'Programmierung und Datenverarbeitung'), tags: ['Python', 'NumPy', 'pandas', 'Jupyter Notebook', 'Conda', 'VS Code'] },
    { title: t('Learning methods and evaluation', 'Lernverfahren und Bewertung'), tags: [
      'scikit-learn', 'TensorFlow', 'PyTorch', t('Linear algebra and calculus', 'Lineare Algebra und Analysis'),
      t('Probability and statistics', 'Wahrscheinlichkeitsrechnung und Statistik'), t('Model selection and evaluation', 'Modellauswahl und -bewertung'),
      t('Hyperparameter tuning', 'Hyperparameteroptimierung'), t('Neural networks and CNNs', 'Neuronale Netze und CNNs'),
      t('Loss functions and optimisers', 'Verlustfunktionen und Optimierungsverfahren'), t('Reinforcement learning', 'Bestärkendes Lernen'),
      t('Natural language processing', 'Verarbeitung natürlicher Sprache'), 'Transformer',
    ] },
    { title: t('Delivery and reproducibility', 'Bereitstellung und Reproduzierbarkeit'), tags: ['MLOps', 'MLflow', 'DVC', 'BentoML'] },
  ],
  curriculumHighlights: [
    { title: t('Python workspace and programming', 'Python-Arbeitsumgebung und Programmierung'), text: t('The visible opening modules cover environments, notebook and script workflows, collections, functions, imports, file operations and error handling.', 'Die sichtbaren Einstiegsmodule behandeln Arbeitsumgebungen, Abläufe mit Notebooks und Skripten, Datenstrukturen, Funktionen, Importe, Dateioperationen und Fehlerbehandlung.') },
    { title: t('Machine learning, deep learning and NLP', 'Maschinelles Lernen, Deep Learning und NLP'), text: t('The published description connects linear algebra, calculus and probability with algorithm design and model tuning. It names neural networks, convolutional networks, reinforcement learning and transformer models as advanced topics.', 'Die veröffentlichte Beschreibung verbindet lineare Algebra, Analysis und Wahrscheinlichkeitsrechnung mit dem Entwurf von Algorithmen und der Modelloptimierung. Sie nennt neuronale Netze, Faltungsnetze, bestärkendes Lernen und Transformer-Modelle als weiterführende Themen.') },
    { title: t('Projects and operational workflows', 'Projekte und Betriebsabläufe'), text: t('The introductory listing describes projects that combine machine learning and NLP with deployment, using tools such as MLflow, DVC and BentoML. The description cites case-study domains including healthcare, finance and e-commerce.', 'Der öffentlich beschriebene Einstieg nennt Projekte, die maschinelles Lernen und Sprachverarbeitung mit der Bereitstellung verbinden und Werkzeuge wie MLflow, DVC und BentoML nutzen. Die Beschreibung nennt Gesundheitswesen, Finanzen und E-Commerce als Bereiche für Fallstudien.') },
  ],
  professionalRelevance: t(
    'Model evaluation and deep learning relate to my BSI master’s thesis on ML-based anomaly detection and to portfolio work in geospatial data science, computer vision and time-series analysis. The coursework provides background for those applications. The thesis and project entries describe my own implementations.',
    'Modellbewertung und Deep Learning stehen in Bezug zu meiner BSI-Masterarbeit über ML-basierte Anomalieerkennung und zu Portfolioarbeiten in Geodatenwissenschaft, Computer Vision und Zeitreihenanalyse. Der Kurs vermittelt Grundlagen für diese Anwendungen. Die Masterarbeit und die Projekte beschreiben meine eigenen Implementierungen.',
  ),
} satisfies CourseDetails;
