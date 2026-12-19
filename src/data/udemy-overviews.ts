import type { BilingualText, CourseDetails } from './portfolio-documents.ts';

const t = (en: string, de: string): BilingualText => ({ en, de });

export const claudeDetails = {
  url: 'https://www.udemy.com/course/claude-aiagents-cowork-masterclass/',
  summary: t("I developed practical skills in agentic AI by learning how to work with Claude for software development, research and business automation. I explored Claude Code in the terminal, Claude Cowork for multi-step tasks, and Claude Design for prototyping. I learned to define project instructions, manage context, create reusable skills, integrate external tools through MCP and coordinate specialised agents. I also explored AI-assisted data analysis, reporting and office workflows.", "Ich habe praktische Kompetenzen in agentischer KI entwickelt, indem ich den Einsatz von Claude für Softwareentwicklung, Forschung und Geschäftsautomatisierung erlernt habe. Ich habe Claude Code im Terminal, Claude Cowork für mehrstufige Aufgaben und Claude Design für Prototyping erprobt. Ich habe gelernt, Projektanweisungen zu definieren, Kontext zu verwalten, wiederverwendbare Skills zu erstellen, externe Werkzeuge über MCP zu integrieren und spezialisierte Agenten zu koordinieren. Außerdem habe ich KI-gestützte Datenanalyse, Berichterstattung und Office-Arbeitsabläufe kennengelernt."),
  learningOutcomes: [
    { title: t("Software development and design", "Softwareentwicklung und Design"), items: [
      t("I learned to plan, scaffold, debug and prepare full-stack applications for deployment with Claude Code.", "Ich habe gelernt, Full-Stack-Anwendungen mit Claude Code zu planen, aufzubauen, zu debuggen und für die Bereitstellung vorzubereiten."),
      t("I practised giving precise instructions and supplying project context for code and creative tasks.", "Ich habe geübt, präzise Anweisungen zu geben und Projektkontext für Code und kreative Aufgaben bereitzustellen."),
      t("I explored Claude Design for product concepts, interface design and presentations.", "Ich habe Claude Design für Produktkonzepte, Oberflächenentwurf und Präsentationen erprobt."),
    ] },
    { title: t("Agent workflows and integrations", "Agenten-Workflows und Integrationen"), items: [
      t("I learned how Cowork can structure and automate research, analysis and routine business activities.", "Ich habe gelernt, wie Cowork Recherche, Analyse und wiederkehrende Geschäftsaktivitäten strukturieren und automatisieren kann."),
      t("I studied reusable skills and plugins as ways to extend agent capabilities.", "Ich habe wiederverwendbare Skills und Plugins zur Erweiterung von Agentenfähigkeiten untersucht."),
      t("I explored MCP integrations across services such as Gmail, Slack and Salesforce.", "Ich habe MCP-Integrationen mit Diensten wie Gmail, Slack und Salesforce kennengelernt."),
      t("I practised breaking complex tasks into coordinated subagent and team workflows.", "Ich habe geübt, komplexe Aufgaben in koordinierte Abläufe für Subagenten und Agententeams aufzuteilen."),
    ] },
    { title: t("Analysis and reporting", "Analyse und Berichterstattung"), items: [
      t("I learned to use specialised tools for data preparation, statistical analysis and dashboards.", "Ich habe gelernt, spezialisierte Werkzeuge für Datenaufbereitung, statistische Analysen und Dashboards einzusetzen."),
      t("I explored Excel workflows for handling missing data, visualisation and conditional formatting.", "Ich habe Excel-Arbeitsabläufe für fehlende Daten, Visualisierung und bedingte Formatierung erprobt."),
      t("I practised turning research and data into structured presentations and concise reports.", "Ich habe geübt, Recherche und Daten in strukturierte Präsentationen und prägnante Berichte zu übertragen."),
      t("I examined AI-assisted financial modelling with Cowork and Excel.", "Ich habe KI-gestützte Finanzmodellierung mit Cowork und Excel untersucht."),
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
    { title: t("Claude Chat and Cowork", "Claude Chat und Cowork"), text: t("I learned how project workspaces, context windows, threads and artifacts support structured work. I explored connecting tools via MCP and designing, testing and reusing skills.", "Ich habe gelernt, wie Projektbereiche, Kontextfenster, Threads und Artefakte strukturierte Arbeit unterstützen. Ich habe die Anbindung von Werkzeugen über MCP sowie das Erstellen, Testen und Wiederverwenden von Skills untersucht.") },
    { title: t("Claude Code and example applications", "Claude Code und Beispielanwendungen"), text: t("I worked through programming examples involving VS Code, browser-based research with Playwright and an application case study. I learned how planning, project instructions, debugging and iterative improvement shape agent-assisted development.", "Ich habe Programmierbeispiele mit VS Code, browserbasierter Recherche mit Playwright und einer Anwendungsfallstudie bearbeitet. Ich habe gelernt, wie Planung, Projektanweisungen, Fehlersuche und iterative Verbesserungen die agentengestützte Entwicklung prägen.") },
    { title: t("Office and business examples", "Office- und Geschäftsbeispiele"), text: t("I explored ways to organise and analyse data, model cash flows, turn research into presentations and coordinate workflows involving multiple agents and connected services.", "Ich habe Möglichkeiten kennengelernt, Daten zu organisieren und zu analysieren, Cashflows zu modellieren, Recherche in Präsentationen zu überführen und Abläufe mit mehreren Agenten und angebundenen Diensten zu koordinieren.") },
  ],
  professionalRelevance: t("I use the perspectives developed here to support AI-assisted software engineering, research synthesis and technical documentation. Understanding the capabilities and constraints of agents helps me organise complex work and review generated results carefully.", "Ich nutze die hier entwickelten Perspektiven zur Unterstützung KI-gestützter Softwareentwicklung, der Zusammenführung von Rechercheergebnissen und technischer Dokumentation. Das Verständnis von Fähigkeiten und Grenzen der Agenten hilft mir, komplexe Arbeit zu organisieren und generierte Ergebnisse sorgfältig zu prüfen."),
} satisfies CourseDetails;

export const mlopsDetails = {
  url: 'https://www.udemy.com/course/complete-mlops-bootcamp-with-10-end-to-end-ml-projects/',
  summary: t("I learned how to connect model development with engineering practices that make machine learning workflows reproducible and deployable. I worked with Git, Docker, MLflow and DVC to manage code, experiments, data and models. I studied automated pipelines, cloud model delivery and monitoring, including Airflow, CI/CD, Amazon SageMaker, Hugging Face, Grafana and PostgreSQL. The exercises helped me understand the full lifecycle of an ML system.", "Ich habe gelernt, Modellentwicklung mit Engineering-Praktiken zu verbinden, die ML-Workflows reproduzierbar und bereitstellbar machen. Ich habe mit Git, Docker, MLflow und DVC gearbeitet, um Code, Experimente, Daten und Modelle zu verwalten. Ich habe automatisierte Pipelines, Cloud-Modellbereitstellung und Monitoring mit Airflow, CI/CD, Amazon SageMaker, Hugging Face, Grafana und PostgreSQL untersucht. Die Übungen haben mir geholfen, den gesamten Lebenszyklus eines ML-Systems zu verstehen."),
  learningOutcomes: [
    { title: t("Reproducible workflows", "Reproduzierbare Arbeitsabläufe"), items: [
      t("I learned how containerisation, Git and CI/CD support repeatable ML pipelines.", "Ich habe gelernt, wie Containerisierung, Git und CI/CD wiederholbare ML-Pipelines unterstützen."),
      t("I practised experiment tracking with MLflow and versioning datasets and models with DVC.", "Ich habe Versuchsprotokollierung mit MLflow und die Versionierung von Datensätzen und Modellen mit DVC geübt."),
      t("I studied orchestration of ETL and ML workflows with Apache Airflow and Astronomer Astro.", "Ich habe die Orchestrierung von ETL- und ML-Workflows mit Apache Airflow und Astronomer Astro untersucht."),
    ] },
    { title: t("Deployment and operations", "Bereitstellung und Betrieb"), items: [
      t("I explored machine learning and NLP deployment with Amazon SageMaker and Hugging Face.", "Ich habe die Bereitstellung von Machine Learning und NLP mit Amazon SageMaker und Hugging Face untersucht."),
      t("I learned to connect monitoring and reporting to ML operations using Grafana and PostgreSQL.", "Ich habe gelernt, Monitoring und Berichterstattung mit ML-Betrieb über Grafana und PostgreSQL zu verbinden."),
    ] },
  ],
  skills: [
    { title: t('Engineering and reproducibility', 'Entwicklung und Reproduzierbarkeit'), tags: ['Python', 'Git', 'GitHub', 'Docker', 'MLflow', 'DVC', 'DagsHub', t('Model registry', 'Modellregistrierung')] },
    { title: t('Orchestration and deployment', 'Orchestrierung und Bereitstellung'), tags: ['Apache Airflow', 'Astronomer Astro', 'ETL', 'CI/CD', 'GitHub Actions', 'Amazon SageMaker', 'Hugging Face'] },
    { title: t('Observability', 'Systembeobachtung'), tags: ['Grafana', 'PostgreSQL'] },
  ],
  curriculumHighlights: [
    { title: t("Python, Git and tracking", "Python, Git und Versuchsprotokollierung"), text: t("I revisited Python and Git fundamentals, including branches and merge conflicts. I learned how tracking servers, model registries, DVC and DagsHub help preserve experiment history.", "Ich habe Python- und Git-Grundlagen einschließlich Branches und Merge-Konflikten vertieft. Ich habe gelernt, wie Tracking-Server, Modellregistrierungen, DVC und DagsHub Versuchshistorien nachvollziehbar halten.") },
    { title: t("Project examples", "Projektbeispiele"), text: t("I examined how to log parameters, metrics and artifacts in classification and regression exercises, and how to compare model performance across experiments.", "Ich habe untersucht, wie Parameter, Metriken und Artefakte bei Klassifikations- und Regressionsübungen protokolliert werden und wie sich Modellleistung über Experimente hinweg vergleichen lässt.") },
    { title: t("Workflow automation and delivery", "Automatisierung und Bereitstellung"), text: t("I studied automated tests and delivery through GitHub Actions, data pipelines with Airflow, cloud model serving and continuous monitoring. These concepts helped me understand where reliability and reproducibility matter in the ML lifecycle.", "Ich habe automatisierte Tests und Bereitstellung über GitHub Actions, Datenpipelines mit Airflow, Cloud-Modellbereitstellung und kontinuierliches Monitoring untersucht. Diese Konzepte haben mir gezeigt, wo Zuverlässigkeit und Reproduzierbarkeit im ML-Lebenszyklus wichtig sind.") },
  ],
  professionalRelevance: t("I connect these practices with my research on ICS/OT anomaly detection and my machine learning projects. Experiment traceability, controlled model evaluation and reliable deployment are valuable when turning research code into maintainable engineering systems.", "Ich verbinde diese Praktiken mit meiner Forschung zur ICS-/OT-Anomalieerkennung und meinen Machine-Learning-Projekten. Nachvollziehbare Experimente, kontrollierte Modellbewertung und zuverlässige Bereitstellung sind wertvoll, um aus Forschungscode wartbare technische Systeme zu entwickeln."),
} satisfies CourseDetails;

export const germanDetails = {
  url: 'https://www.udemy.com/course/germanwithjohnberlin/',
  summary: t("I developed my German from introductory A1 grammar and vocabulary through A2 and intermediate B1 material. I practised sentence construction, articles, cases, verb forms and increasingly complex word order. The exercises supported my written expression, speaking and listening comprehension. I continued to build confidence in everyday communication and subsequently pursued further German language studies.", "Ich habe mein Deutsch von einführender A1-Grammatik und Wortschatz über A2 bis zu B1-Inhalten auf mittlerem Niveau weiterentwickelt. Ich habe Satzbau, Artikel, Kasus, Verbformen und zunehmend komplexe Wortstellung geübt. Die Übungen haben meinen schriftlichen Ausdruck, mein Sprechen und mein Hörverstehen unterstützt. Ich habe dadurch mehr Sicherheit in der alltäglichen Kommunikation aufgebaut und mein Deutschlernen anschließend fortgesetzt."),
  learningOutcomes: [
    { title: t("Language development", "Sprachentwicklung"), items: [
      t("I studied progressively more demanding German material from A1 through B1.", "Ich habe zunehmend anspruchsvolle Deutschinhalte von A1 bis B1 erarbeitet."),
      t("I practised applying grammar to phrases, statements, questions and complex sentences.", "Ich habe geübt, Grammatik auf Wortgruppen, Aussagen, Fragen und komplexe Sätze anzuwenden."),
      t("I improved my written expression through structured sentence practice.", "Ich habe meinen schriftlichen Ausdruck durch strukturierte Satzbauübungen verbessert."),
      t("I developed my communication and listening skills through spoken German practice.", "Ich habe meine Kommunikationsfähigkeit und mein Hörverstehen durch Übungen im gesprochenen Deutsch weiterentwickelt."),
    ] },
  ],
  skills: [
    { title: t('Communication', 'Kommunikation'), tags: [t('Pronunciation', 'Aussprache'), t('Vocabulary', 'Wortschatz'), t('Writing', 'Schreiben'), t('Speaking', 'Sprechen'), t('Listening comprehension', 'Hörverstehen')] },
    { title: t('Grammar', 'Grammatik'), tags: [t('Sentence structure', 'Satzbau'), t('Articles and cases', 'Artikel und Kasus'), t('Verb conjugation and tenses', 'Verbkonjugation und Zeitformen'), t('Modal verbs', 'Modalverben'), t('Prepositions', 'Präpositionen'), t('Relative clauses and passive voice', 'Relativsätze und Passiv')] },
  ],
  curriculumHighlights: [
    { title: t("A1 · Language foundations", "A1 · Sprachliche Grundlagen"), text: t("I practised introductions, pronunciation, common verbs, articles, pronouns and the four grammatical cases, as well as asking and answering simple questions.", "Ich habe Sich-Vorstellen, Aussprache, häufige Verben, Artikel, Pronomen und die vier grammatischen Kasus sowie das Stellen und Beantworten einfacher Fragen geübt.") },
    { title: t("A2 · Connected sentences", "A2 · Zusammenhängende Sätze"), text: t("I learned to connect thoughts using conjunctions, relative clauses, reflexive forms and prepositions, and studied passive and modal-verb constructions.", "Ich habe gelernt, Gedanken mit Konjunktionen, Relativsätzen, Reflexivformen und Präpositionen zu verbinden, und Passiv- sowie Modalverbkonstruktionen untersucht.") },
    { title: t("B1 · Intermediate structures", "B1 · Strukturen der Mittelstufe"), text: t("I practised expressing more detailed ideas with complex sentences and a broader range of connectors, improving my ability to communicate coherently.", "Ich habe geübt, ausführlichere Gedanken mit komplexeren Sätzen und einer größeren Auswahl an Verbindungswörtern auszudrücken und dadurch zusammenhängender zu kommunizieren.") },
  ],
  professionalRelevance: t("I use these skills for communication in Münster and continue developing my German at B2 level. My current language proficiency is B1, and my Goethe-Zertifikat A1 is listed as a separate formal credential.", "Ich nutze diese Kompetenzen für meine Kommunikation in Münster und entwickle mein Deutsch im B2-Kurs weiter. Mein aktuelles Sprachniveau ist B1. Mein Goethe-Zertifikat A1 ist separat als formaler Nachweis aufgeführt."),
} satisfies CourseDetails;

export const mathematicsDetails = {
  url: 'https://www.udemy.com/course/mathematics-basics-to-advanced-for-data-science-and-ml/',
  summary: t("I strengthened the mathematical foundation of my data science and AI work by studying linear algebra, calculus, probability and statistics. I learned how vector and matrix operations represent data, how gradients relate to optimisation, and how probability and statistical inference help evaluate uncertain results. I connected these ideas to practical model development, dimensionality reduction and Python-based data analysis.", "Ich habe die mathematischen Grundlagen meiner Arbeit in Data Science und KI durch lineare Algebra, Analysis, Wahrscheinlichkeitsrechnung und Statistik vertieft. Ich habe gelernt, wie Vektor- und Matrixoperationen Daten darstellen, wie Gradienten zur Optimierung beitragen und wie Wahrscheinlichkeitsrechnung und statistische Inferenz unsichere Ergebnisse bewerten helfen. Ich habe diese Konzepte mit praktischer Modellentwicklung, Dimensionsreduktion und Python-basierter Datenanalyse verknüpft."),
  learningOutcomes: [
    { title: t("Model representation and optimisation", "Modelldarstellung und Optimierung"), items: [
      t("I learned how derivatives, integrals and optimisation relate to model objectives.", "Ich habe gelernt, wie Ableitungen, Integrale und Optimierung mit Modellzielfunktionen zusammenhängen."),
      t("I developed my understanding of vectors, matrices and eigenvalues for data representation and model structure.", "Ich habe mein Verständnis von Vektoren, Matrizen und Eigenwerten für Datendarstellung und Modellstruktur vertieft."),
    ] },
    { title: t("Uncertainty and evidence", "Unsicherheit und Datengrundlage"), items: [
      t("I studied probability distributions and their role in reasoning about uncertainty.", "Ich habe Wahrscheinlichkeitsverteilungen und ihre Bedeutung beim Umgang mit Unsicherheit untersucht."),
      t("I practised statistical analysis and interpreting results to support evidence-based decisions.", "Ich habe statistische Analysen und die Interpretation von Ergebnissen zur Unterstützung evidenzbasierter Entscheidungen geübt."),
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
    { title: t("Linear algebra for data representation", "Lineare Algebra zur Datendarstellung"), text: t("I studied vectors, matrices, transformations, eigenvalues and PCA, including how they relate to features, embeddings and image data.", "Ich habe Vektoren, Matrizen, Transformationen, Eigenwerte und PCA sowie deren Bezug zu Merkmalen, Embeddings und Bilddaten untersucht.") },
    { title: t("Calculus for model objectives", "Analysis für Modellzielfunktionen"), text: t("I learned to reason about changes in quantities using limits and derivatives, and to understand how calculus supports optimisation of machine learning objectives.", "Ich habe gelernt, Änderungen von Größen mithilfe von Grenzwerten und Ableitungen zu verstehen und zu beurteilen, wie Analysis die Optimierung von Machine-Learning-Zielfunktionen unterstützt.") },
    { title: t("Distributions and statistical inference", "Verteilungen und statistische Inferenz"), text: t("I practised describing data distributions, working with samples, interpreting confidence intervals and testing hypotheses. I also studied the central limit theorem and Python-based analysis.", "Ich habe geübt, Datenverteilungen zu beschreiben, mit Stichproben zu arbeiten, Konfidenzintervalle zu interpretieren und Hypothesen zu testen. Außerdem habe ich den zentralen Grenzwertsatz und Python-basierte Analysen untersucht.") },
  ],
  professionalRelevance: t("I connect these mathematical foundations to my work with machine learning, anomaly scores, geospatial data and computer vision. They help me interpret model behaviour, compare results and reason about feature representations and uncertainty.", "Ich verknüpfe diese mathematischen Grundlagen mit meiner Arbeit zu maschinellem Lernen, Anomaliewerten, Geodaten und Computer Vision. Sie helfen mir, Modellverhalten zu interpretieren, Ergebnisse zu vergleichen und über Merkmalsdarstellungen und Unsicherheit nachzudenken."),
} satisfies CourseDetails;

export const dataScienceDetails = {
  url: 'https://www.udemy.com/course/complete-machine-learning-nlp-bootcamp-mlops-deployment/',
  summary: t("I built a broad foundation in data science, machine learning, deep learning and natural language processing by combining Python programming, mathematical reasoning and applied model development. I studied data preparation, algorithm selection, model evaluation and tuning, then worked with the concepts behind neural networks, convolutional networks and transformer models. I also explored how trained models can be versioned and delivered through MLOps practices.", "Ich habe ein breites Fundament in Data Science, maschinellem Lernen, Deep Learning und Verarbeitung natürlicher Sprache aufgebaut, indem ich Python-Programmierung, mathematisches Denken und praktische Modellentwicklung verbunden habe. Ich habe Datenaufbereitung, Algorithmenauswahl, Modellbewertung und -optimierung untersucht und anschließend die Konzepte hinter neuronalen Netzen, Faltungsnetzen und Transformer-Modellen erarbeitet. Außerdem habe ich untersucht, wie trainierte Modelle mithilfe von MLOps-Praktiken versioniert und bereitgestellt werden können."),
  learningOutcomes: [
    { title: t("Foundations and model development", "Grundlagen und Modellentwicklung"), items: [
      t("I learned foundational and advanced concepts in machine learning and natural language processing.", "Ich habe grundlegende und weiterführende Konzepte des maschinellen Lernens und der Sprachverarbeitung erlernt."),
      t("I studied the mathematical intuition behind learning algorithms and how it relates to implementation.", "Ich habe die mathematische Intuition hinter Lernalgorithmen und ihren Bezug zur Implementierung untersucht."),
      t("I practised model development, evaluation, comparison and hyperparameter optimisation with established tools.", "Ich habe Modellentwicklung, Bewertung, Vergleich und Hyperparameteroptimierung mit etablierten Werkzeugen geübt."),
      t("I learned how loss functions, optimisers, neural networks and convolutional networks support deep learning.", "Ich habe gelernt, wie Verlustfunktionen, Optimierungsverfahren, neuronale Netze und Faltungsnetze Deep Learning unterstützen."),
    ] },
    { title: t("Applied workflows", "Angewandte Arbeitsabläufe"), items: [
      t("I explored end-to-end examples that bring machine learning, NLP and MLOps together.", "Ich habe durchgängige Beispiele untersucht, die maschinelles Lernen, NLP und MLOps miteinander verbinden."),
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
    { title: t("Python workspace and programming", "Python-Arbeitsumgebung und Programmierung"), text: t("I practised reproducible Python workspaces, data structures, functions, imports, file operations and error handling as foundations for data-driven development.", "Ich habe reproduzierbare Python-Arbeitsumgebungen, Datenstrukturen, Funktionen, Importe, Dateioperationen und Fehlerbehandlung als Grundlagen datengetriebener Entwicklung geübt.") },
    { title: t("Machine learning, deep learning and NLP", "Maschinelles Lernen, Deep Learning und NLP"), text: t("I studied linear algebra, calculus and statistics alongside machine learning algorithms, model tuning, deep neural networks, reinforcement learning and transformer-based language modelling.", "Ich habe lineare Algebra, Analysis und Statistik zusammen mit ML-Algorithmen, Modelloptimierung, tiefen neuronalen Netzen, bestärkendem Lernen und Transformer-basierter Sprachmodellierung untersucht.") },
    { title: t("Projects and operational workflows", "Projekte und Betriebsabläufe"), text: t("I explored how data preparation, training, evaluation and serving fit together in applied examples. I learned about experiment tracking, data versioning and model deployment with MLflow, DVC and BentoML.", "Ich habe untersucht, wie Datenaufbereitung, Training, Bewertung und Bereitstellung in angewandten Beispielen zusammenwirken. Ich habe Versuchsprotokollierung, Datenversionierung und Modellbereitstellung mit MLflow, DVC und BentoML kennengelernt.") },
  ],
  professionalRelevance: t("I draw on these concepts in my interests and project work involving anomaly detection, time-series analysis, computer vision and satellite imagery. The foundations help me evaluate learning methods and choose suitable approaches for engineering and research problems.", "Ich greife auf diese Konzepte in meinen Interessen und Projektarbeiten zu Anomalieerkennung, Zeitreihenanalyse, Computer Vision und Satellitenbildern zurück. Die Grundlagen helfen mir, Lernverfahren zu bewerten und geeignete Ansätze für technische und wissenschaftliche Probleme auszuwählen."),
} satisfies CourseDetails;
