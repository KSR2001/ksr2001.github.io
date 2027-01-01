import { academicGrades } from './education-overviews.ts';

type Text = { de: string; en: string };

export type ProjectOverview = {
  summary: Text;
  architecture: Text;
  workflow: Text[];
  features: Text[];
  roadmap?: { heading: Text; items: Text[] };
  technicalSkills: (Text | string)[];
  relevance: Text;
  evidenceNote?: Text;
};

const T = (de: string, en: string): Text => ({ de, en });
const dataVisualisation = T('Datenvisualisierung', 'Data Visualisation');
const timeSeries = T('Zeitreihenanalyse', 'Time-Series Analysis');

export const projectOverviews: Record<string, ProjectOverview | undefined> = {
  bhs: {
    summary: T(
      `Dieses Masterarbeitsprojekt entstand in Zusammenarbeit mit dem Bundesamt für Sicherheit in der Informationstechnik (BSI). Es untersucht, wie sich ungewöhnliches Verhalten in Gepäckfördersystemen von Flughäfen aus synthetischen Prozessdaten erkennen und einordnen lässt. Die Simulation bietet eine kontrollierte Umgebung, in der Prozessereignisse, ML-Ausgaben und die Visualisierung im digitalen Zwilling gemeinsam betrachtet werden können. Für das Projekt wurden ausschließlich synthetische Daten verwendet. Die Masterarbeit wurde mit ${academicGrades.thesis} bewertet.`,
      `This master’s thesis project was completed in collaboration with the Federal Office for Information Security (BSI). It investigates how abnormal behaviour in airport baggage handling can be detected and classified from synthetic process data. The prototype brings process events, model outputs and digital-twin visualisation together in one controlled research environment. The study used exclusively synthetic data and treats simulated process behaviour as the reference for interpreting model alerts. The thesis grade was ${academicGrades.thesis.replace(',', '.')}.`,
    ),
    architecture: T(
      'Teil 1 enthält ein diskretes Ereignismodell in Python und SimPy sowie die Merkmalsaufbereitung und Modellskripte in PyTorch. Ein LSTM-Autoencoder erkennt Abweichungen anhand des Rekonstruktionsfehlers. Ein temporales CNN nutzt eindimensionale Faltungen über die Zeit, um vordefinierte Zustände der Simulation zu klassifizieren. Ein Inferenz-Proxy bereitet eingehende Ereignisse als gleitende Fenster auf und leitet Prozessereignisse und Alarme als JSON-Nachrichten an Teil 2 weiter. Dort übernimmt ein C#-Client die Nachrichten und übergibt sie über eine Warteschlange an den Unity-Szenencontroller. Die Prozesslogik bleibt in SimPy.',
      'Part 1 contains a Python and SimPy discrete-event model, feature preparation and PyTorch training code. An LSTM autoencoder uses reconstruction error to flag anomalous windows. A temporal CNN applies one-dimensional convolution over time to classify predefined simulation states. For online use, an inference proxy builds rolling windows from incoming events and forwards process events and alerts to Part 2 as JSON messages. A C# client queues those messages for the Unity scene controller, which updates baggage objects and highlights components. SimPy remains responsible for process behaviour, so the visual layer follows the simulation.',
    ),
    workflow: [
      T('Synthetische Ereignisse und Telemetrie für kontrollierte Simulationsläufe erzeugen.', 'Generate synthetic event logs and telemetry for controlled simulation runs.'),
      T('Ereignisse nach Zeitintervall und Komponente zusammenfassen und daraus räumlich-zeitliche Fenster erzeugen.', 'Aggregate events by time interval and component, then form spatio-temporal windows.'),
      T('Vollständige Simulationsläufe für Training, Validierung und Test trennen, damit Fenster desselben Laufs nicht in mehreren Datensätzen landen.', 'Split by simulation run for training, validation and testing so windows from one run stay in the same partition.'),
      T('Modellausgaben aus dem laufenden Simulationsstrom im digitalen Zwilling den passenden Prozessereignissen zuordnen.', 'Show inference results alongside the corresponding process events within the digital twin.'),
    ],
    features: [
      T('Diskretes Prozessmodell für Gepäckfluss und Warteschlangen', 'Discrete-event model of baggage movement and queues'),
      T('Wiederverwendbare Aufbereitung synthetischer Telemetrie', 'Reusable synthetic telemetry and window preparation'),
      T('Rekonstruktionsbasierte Anomalieerkennung und überwachte Klassifikation', 'Reconstruction-based anomaly detection and supervised classification'),
      T('Inferenz-Proxy für laufende Simulationsdaten', 'Inference proxy for live simulation output'),
      T('Nachrichtenbasierte Visualisierung von Gepäckbewegungen und Alarmen in Unity', 'Message-driven visualisation of baggage movement and alerts in Unity'),
    ],
    technicalSkills: ['Python', 'SimPy', 'PyTorch', 'LSTM', 'Temporal CNN', timeSeries, 'Unity', 'C#', 'ICS/OT'],
    relevance: T(
      'Das Projekt verbindet Modellierung industrieller Prozesse mit der Auswertung und nachvollziehbaren Darstellung von Modellalarmen. Es bietet einen Rahmen für reproduzierbare Experimente zur ICS/OT-Cybersicherheit; der Geltungsbereich ist die kontrollierte Simulation.',
      'The project connects industrial process modelling with the evaluation and interpretation of model alerts. It demonstrates a reproducible framework for ICS/OT cybersecurity experiments. Its results are scoped to the controlled simulation environment.',
    ),
  },
  geofintrust: {
    summary: T(
      'GeoFinTrust ist ein lokal betreibbares, offline-fähiges Forschungs-Framework für die strukturierte Prüfung auffälliger Zahlungen unter Standortunsicherheit – etwa wenn auf einen Login in Münster eine Minute später eine Überweisung über 1.250 € über einen Netzwerk-Endpunkt in Singapur folgt – ohne VPNs oder verzögerte Prüfbelege automatisch als Betrug zu werten. In den abgeschlossenen Phasen 00–13 (PASS WITH LIMITATIONS, rein synthetische Forschung) verbindet das System lizenzierte öffentliche Geodaten mit einem synthetischen Bank- und Unsicherheitssimulator, einer schreibgeschützten Point-in-Time-Ermittlungsoberfläche und einem CPU-basierten 5-Modell-Benchmark-Register. Alle 210 automatisierten Tests laufen fehlerfrei ohne Überspringungen gegen PostgreSQL 17 / PostGIS 3.7 auf rein synthetischen Datensätzen (GF-017, DEMO-PAY@1 sowie skalierte Bestände bis 341.818 Ereignisse) ohne reale Bankanbindung.',
      'GeoFinTrust is a self-hosted, offline-first research framework for investigating suspicious payments under location uncertainty—such as a login in Münster followed one minute later by a €1,250 transfer via a Singapore network endpoint—without treating VPNs or delayed verification feeds as automatic proof of fraud. Completed through Phases 00–13 (PASS WITH LIMITATIONS, synthetic research only), it combines licensed regional geography, a synthetic banking and uncertainty simulator, a read-only point-in-time investigation workstation, and a CPU-only 5-model benchmark register. All 210 automated tests pass with zero skips against live PostgreSQL 17 / PostGIS 3.7 using strictly synthetic fixtures (GF-017, DEMO-PAY@1, and sharded datasets up to 341,818 events), with no live bank connections.',
    ),
    architecture: T(
      'Die Kernplattform basiert auf Python 3.12 mit hash-gepinnten Lockfiles, reproduzierbarer Build-Prüfung und CycloneDX-1.5-SBOM. Strenge Pydantic-v1-Ereignisverträge werden in PostgreSQL 17 / PostGIS 3.7 mit Row-Level Security, 100-facher Replay-Deduplizierung, signierten Ausführungskontexten und vier strikt getrennten Datenbankrollen (ingest, reader, config sowie isolierter eval-Wahrheitsrolle) gespeichert. Lizenzierte Geobasis-NRW-Verwaltungsgrenzen und ein OpenStreetMap-Straßengraph (Korridor Münster–Dortmund) speisen eine Offline-SVG-Karte ohne externe Kartenserver. Eine strikt schreibgeschützte FastAPI- und Standalone-HTML-Oberfläche (T05, strikte Offline-CSP) ermöglicht die Fallanalyse, während die Phasen 11–13 eine gemeinsame Point-in-Time-Feature-Bibliothek (T06) sowie CPU-basierte PyTorch-2.16-Sequenzmodelle (LSTM Autoencoder, Causal TCN) mit SHA-256-verifizierten, Pickle-freien JSON-Gewichtsdateien ergänzen.',
      'Built in Python 3.12 with hash-pinned lockfiles, deterministic rebuild verification, and a CycloneDX 1.5 SBOM, the backend validates Pydantic v1 event contracts into PostgreSQL 17 / PostGIS 3.7 with Row-Level Security, 100× idempotent replay deduplication, signed execution contexts, and four least-privilege roles (ingest, reader, config, and isolated eval truth). Licensed Geobasis NRW boundaries and an OpenStreetMap Münster–Dortmund road graph power an offline SVG map with zero external tile calls. A strictly read-only FastAPI and standalone HTML workstation (T05, strict offline CSP) sits atop the simulator, while Phases 11–13 add a shared point-in-time feature library (T06) and CPU-only PyTorch 2.16 sequence models (LSTM Autoencoder and Causal TCN) stored in SHA-256-verified non-pickle JSON weight files.',
    ),
    workflow: [
      T(
        'Verträge, IAM-Grenzen & Persistenz (Phasen 00–04): Validierte Ereignisse werden dedupliziert, mandantengetrennt unter PostGIS-Rollen mit expliziten Ereignis- und Verfügbarkeitszeitstempeln abgelegt und über die deterministische Regelbasis DEMO-PAY@1 bewertet.',
        'Contracts, IAM Scope & Storage (Phases 00–04): Schema-validated events are deduplicated, persisted under tenant-scoped PostGIS roles with explicit event/availability timestamps, and checked against deterministic policy DEMO-PAY@1.',
      ),
      T(
        'Offline-Geografie & synthetisches Hauptbuch (Phasen 05–08): Reale NRW-Straßennetze verankern pseudonyme Bewegungsprofile, ein ausgeglichenes doppeltes EUR-Hauptbuch (T03) sowie fünf getrennte, verrauschte Beobachtungskanäle (VPNs, NAT, fehlendes GPS, Zeitversatz; T04).',
        'Offline Geography & Synthetic Bank (Phases 05–08): Real NRW road geometry anchors pseudonymous commuters, a balanced double-entry EUR ledger (T03), and five separated noisy observation channels (VPNs, NAT, absent GPS, clock skew; T04).',
      ),
      T(
        'Gepaarte Vorfälle & Wahrheitstrennung (Phase 09): Sechs kontrollierte Bedrohungsfamilien werden 1:1 mit plausiblen gutartigen Gegenbeispielen gepaart; Ground-Truth-Labels bleiben ausschließlich der Rolle gft_eval_role vorbehalten.',
        'Paired Incidents & Truth Isolation (Phase 09): Six threat families are paired 1-to-1 with benign lookalikes while locking ground-truth labels inside gft_eval_role.',
      ),
      T(
        'Point-in-Time-Fallprüfung über zwei Stichtage (Phase 10, T05): Analysten prüfen Fall GF-017 zu zwei Zeitpunkten (08:07 vs. 08:12 UTC), verfolgen den verspäteten Prüfbeleg EV-105 (C-VERIFY wechselt auf PASS, während C-REVIEW offen bleibt) und exportieren bereinigte Read-Only-JSON-Berichte.',
        'Two-Cutoff Analyst Replay (Phase 10, T05): Analysts replay case GF-017 across two cutoffs (08:07 vs. 08:12 UTC), inspect late-arriving receipt EV-105 flipping C-VERIFY to PASS while C-REVIEW remains open, and export redacted read-only JSON bundles.',
      ),
      T(
        'Leakage-geprüftes Benchmarking (Phasen 11–13, T06): Chronologisch getrennte Datensätze (63/63 Leakage-Proben abgewiesen) vergleichen deterministische Regeln, Robust MAD, logistische Regression, LSTM Autoencoder und Causal TCN auf identischen Point-in-Time-Features.',
        'Leakage-Audited Benchmarking (Phases 11–13, T06): Chronological sharded splits (63/63 leakage probes blocked) evaluate deterministic rules, Robust MAD, Logistic Regression, LSTM Autoencoder, and Causal TCN on identical point-in-time features.',
      ),
    ],
    features: [
      T(
        'IAM- & Least-Privilege-Architektur: Mandantengetrennte PostGIS Row-Level Security, signierte Reader-Kontexte, Bedrohungsmodellierung für Account-Recovery, statische Guardrails zur Wahrheitstrennung sowie strikte Trennung von Risiko-Scores und Zugriffsrechten.',
        'IAM & Least-Privilege Boundaries: Tenant-isolated PostGIS Row-Level Security, signed reader execution contexts, account-recovery threat modeling, static truth-isolation guards, and strict separation between risk scores and access entitlements.',
      ),
      T(
        'Unsicherheitsbewusste Offline-Karte (T02, T04): Klare Trennung zwischen Netzwerk-Endpunkten (VPN/Proxy-Symbole) und physischen Standortschätzungen; fehlende Ortsdaten bleiben explizit unbekannt, ohne künstliche Flugrouten zu konstruieren.',
        'Uncertainty-Aware Offline Map (T02, T04): Separates network endpoints (VPN/proxy diamonds) from physical estimates and keeps missing locations explicitly unknown—never fabricating travel paths.',
      ),
      T(
        'Point-in-Time-Analyseoberfläche (T05): Sortierbare Fallwarteschlange, lokale NRW-SVG-Karte, barrierefreie Tabellenansicht, Zwei-Stichtage-Zeitregler, VPN-Einordnung, sauberes Zurückspulen und schreibgeschützter Minimal-Export.',
        'Point-in-Time Investigation Workstation (T05): Sortable case queue, offline NRW corridor SVG map, accessible table alternative, two-cutoff time slider, VPN guidance, rewind clearing, and read-only minimal JSON export.',
      ),
      T(
        'Leakage-freie Datenpipeline & 5-Modell-Register (T06): Nachgewiesene Offline-/Online-Feature-Parität, Pickle-freie SHA-256-Gewichtsprüfung und reproduzierbarer CPU-Vergleich zwischen Regeln, Statistik und neuronalen Sequenzmodellen.',
        'Leakage-Free Dataset & 5-Model CPU Register (T06): Verified offline/online feature parity, non-pickle SHA-256 weight checks, and transparent comparison of rules, statistical baselines, and PyTorch sequence models.',
      ),
    ],
    roadmap: {
      heading: T('Geplante nächste Phasen (Phasen 14–32 & 39)', 'Planned Roadmap (Phases 14–32 & 39)'),
      items: [
        T(
          'Phasen 14–17 (Geospatial Deep Learning & Serving): Kausale und multimodale geospatiale Transformer, Wahrscheinlichkeitskalibrierung und verifizierte lokale CPU-Inferenzparität.',
          'Phases 14–17 (Geospatial Deep Learning & Serving): Causal and multimodal geospatial Transformers, probability calibration, and verified local CPU inference parity.',
        ),
        T(
          'Phasen 18–22 (Keycloak-IAM & integriertes Labor): Echte Keycloak-Anmeldung (OIDC + PKCE) mit getrennten Rollen, geschützte Referenz-Banking-API, deterministischer Policy-Enforcement-Point und Ereignis-Konnektoren.',
          'Phases 18–22 (Keycloak IAM & Integrated Lab): Real Keycloak OIDC + PKCE human/service roles, protected reference banking API, deterministic policy enforcement point, and event connectors.',
        ),
        T(
          'Phasen 23–28 (GRC & eingeschränkte lokale KI): Versioniertes Regelwerks- und Richtlinienregister, Kontrollbewertungen, agentenunabhängige CLI/API sowie ein strikt schreibgeschützter lokaler KI-Assistent mit delegierten Agentenidentitäten und optionalem MCP.',
          'Phases 23–28 (GRC & Restricted Local AI): Versioned regulation/policy registry, control assessments, agent-independent CLI/API, and a read-only local assistant with delegated agent identities and optional MCP.',
        ),
        T(
          'Phasen 29–32 & 39 (Release & Archiv): Sicherheits- und Datenschutzprüfung, Wiederherstellungsübungen, lokal startbarer Public Candidate (Phase 32) sowie abschließendes reproduzierbares Forschungsarchiv (Phase 39).',
          'Phases 29–32 & 39 (Release & Archive): Security/privacy audit, recovery drills, one-command self-hosted public candidate (Phase 32), and final reproducible research archive (Phase 39).',
        ),
      ],
    },
    technicalSkills: [
      'Python 3.12', 'IAM & RBAC / RLS', 'PostgreSQL 17 / PostGIS', 'FastAPI', 'Pydantic', 'PyTorch (CPU)',
      'Spatial GIS (NRW / OSM)', 'Point-in-Time Features', 'Fraud & Identity Risk',
      'OIDC / PKCE (Roadmap)', 'Supply-Chain & SBOM', 'GRC & Auditability',
    ],
    relevance: T(
      'GeoFinTrust zeigt, wie explizite Standortunsicherheit, Least-Privilege-IAM-Grenzen und reproduzierbares Point-in-Time-Replay unnötige Fehlalarme bei legitimen VPN-Nutzern reduzieren und Entscheidungen revisionssicher halten. Im unabhängigen synthetischen R2c-Vergleich erzielte der Causal TCN auf Population A die höchste Average Precision (0,699 gegenüber 0,542 der Reiseregel), doch beim Transfer auf eine neue Population B übertraf die deterministische Reiseregel das neuronale Modell (0,550 vs. 0,529 AP) bei geringerer Alarmbelastung (42,1 vs. 78,7 Alarme pro 1.000 gutartige Ereignisse). Dieser nachgewiesene Transfer-Drift hält alle fünf Kandidaten bewusst im Forschungsstatus bis zu den nächsten Transformer-, Kalibrierungs- und IAM-Integrationsphasen.',
      'GeoFinTrust shows how explicit location uncertainty, least-privilege IAM boundaries, and reproducible point-in-time replay reduce false challenges on legitimate VPN users while keeping investigations auditable. In the independent R2c synthetic benchmark, the Causal TCN led on Population A (0.699 vs. 0.542 AP for the Travel Rule), but under frozen transfer to Population B the deterministic Travel Rule outperformed the TCN (0.550 vs. 0.529 AP) with fewer false alerts (42.1 vs. 78.7 per 1,000 benign events)—demonstrating transfer drift and keeping all five candidates strictly experimental pending upcoming Transformer, calibration, and IAM integration phases.',
    ),
  },
  accessproof: {
    summary: T(
      'AccessProof ist ein lokal betriebenes Sicherheitsvalidierungs-Framework für Identity and Access Management (IAM), das Berechtigungsabweichungen und Permission Drift automatisiert erkennt. Statt dass sich Identity Provider oder Anwendungs-API selbst prüfen, vergleicht AccessProof drei unabhängige Wahrheitsquellen: eine versionierte Soll-Zugriffs-Policy in YAML, normalisierte Keycloak-Identitäten und -Rollenzuweisungen sowie tatsächlich beobachtete HTTP-Ergebnisse einer separaten geschützten Resource-API. Auf Basis ausschließlich synthetischer Demo-Corp-Identitäten in einer isolierten Loopback-Laborumgebung verifiziert V1.0 alle 48 Baseline-Fälle, erkennt fünf kontrollierte lokale Fehlkonfigurationsszenarien mit automatischem Rollback und besteht 487 automatisierte Unit-, Live-Integrations-, Browser-OIDC- und Akzeptanztests.',
      'AccessProof is a local-first Identity and Access Management (IAM) security validation framework designed to detect authorization discrepancies and permission drift automatically. Instead of trusting an identity provider or an application API to validate itself, AccessProof independently compares three sources of truth: a versioned expected-access policy in YAML, normalized Keycloak identity and role assignments, and observed HTTP outcomes from a separate protected resource API. Using exclusively synthetic Demo Corp identities inside an isolated loopback laboratory, V1.0 verifies all 48 secure baseline cases, detects five controlled local misconfiguration scenarios with automatic rollback, and passes 487 automated unit, live-integration, browser-OIDC, and acceptance tests.',
    ),
    architecture: T(
      'Das Labor betreibt drei containerisierte Dienste, die über Docker Compose strikt an Loopback (127.0.0.1) gebunden sind: Keycloak 26.8.3 als Identity Provider, eine unabhängige FastAPI-demo_resource_api, die nach kryptografischer RS256-JWT-Prüfung (JWKS, Issuer, Audience, Ablaufzeit) Default-Deny-RBAC durchsetzt, sowie die Validierungs-Engine und das schreibgeschützte Dashboard in accessproof-app. Anbieterspezifische Abfragen sind hinter einer modularen IdentityProviderConnector-Schnittstelle mit einem minimal berechtigten Read-Only-Servicekonto gekapselt. Interaktive synthetische Logins erfolgen über Playwright Chromium per OIDC Authorization Code Flow mit PKCE (S256), wobei Tokens ausschließlich flüchtig im Arbeitsspeicher verbleiben. Prüfergebnisse, herkunftsgenaue Snapshots (direkte, gruppenbasierte und Composite-Rollen), Drift-Ereignisse und Findings werden transaktional in SQLite (WAL-Modus, 0600-Rechte, aktive Secret-Guards) gespeichert und über FastAPI, Jinja2, HTMX sowie lokal gebündeltes Chart.js ohne externe CDNs visualisiert.',
      'The laboratory runs three containerized services strictly bound to loopback (127.0.0.1) via Docker Compose: Keycloak 26.8.3 as the identity provider, an independent FastAPI demo_resource_api that enforces default-deny RBAC after verifying RS256 JWT signatures, issuer, audience, and expiration via JWKS, and the accessproof-app validation engine and read-only dashboard. Provider-specific calls sit behind a modular IdentityProviderConnector abstraction queried through a least-privilege read-only service account. Interactive synthetic logins use Playwright Chromium with OIDC Authorization Code Flow and PKCE (S256), keeping access tokens strictly transient in memory. Results, provenance-aware snapshots (direct, group-derived, and composite roles), drift events, and findings persist transactionally in SQLite (WAL mode, 0600 permissions, active secret guards) and render via FastAPI, Jinja2, HTMX, and locally bundled Chart.js with zero external CDNs.',
    ),
    workflow: [
      T(
        'Normalisierten Snapshot von Identitäten, Gruppen und Rollenvererbung über ein minimal berechtigtes Read-Only-Servicekonto aus Keycloak erfassen und vollständige Snapshots auf Permission Drift vergleichen.',
        'Capture a normalized Keycloak identity, group, and role-inheritance snapshot via a least-privilege read-only service account and compare complete snapshots for permission drift.',
      ),
      T(
        'Unabhängige Soll-Zugriffs-Policy (policies/baseline.yaml) per Pydantic validieren und ihren SHA-256-Digest protokollieren.',
        'Load and validate the independent expected-access policy (policies/baseline.yaml) with Pydantic and record its SHA-256 digest.',
      ),
      T(
        'Alle fünf synthetischen Identitäten per echtem interaktivem OIDC-PKCE-Browser-Login (S256) authentifizieren und alle 48 HTTP-Autorisierungsfälle (inkl. anonymer Anfragen) gegen die unabhängige Resource-API ausführen.',
        'Authenticate all five synthetic identities through real interactive OIDC + PKCE (S256) browser sessions and execute all 48 HTTP authorization test cases (including anonymous requests) against the independent resource API.',
      ),
      T(
        'Jedes Ergebnis eindeutig klassifizieren (200 erlaubt, 403 Autorisierung abgelehnt, 401 Authentifizierung fehlgeschlagen, unerwartete Antwort, Infrastrukturfehler) ohne Fehler als Ablehnung zu werten, und reproduzierbare Findings in SQLite speichern.',
        'Classify every outcome (200 allowed, 403 authorization denial, 401 authentication failure, unexpected response, infrastructure error) without masking errors as denials, and persist reproducible findings in SQLite.',
      ),
      T(
        'Die 6×8-Zugriffsmatrix, Rollenherkunft, Drift-Historie und Findings im 5-Ansichten-Dashboard analysieren sowie bereinigte JSON- und OWASP-formelsichere CSV-Auditberichte exportieren.',
        'Inspect the 6×8 access matrix, provenance breakdown, drift timeline, and security findings in the five-view dashboard, and export sanitized JSON and OWASP formula-safe CSV audit reports.',
      ),
    ],
    features: [
      T(
        'Unabhängige Drei-Wege-Validierung zur klaren Trennung zwischen IAM-Konfigurationsdrift und RBAC-Fehlern in der API',
        'Independent three-way validation separating IAM configuration drift from application-layer RBAC bugs',
      ),
      T(
        'Echte interaktive OIDC-Authorization-Code-Authentifizierung mit PKCE (S256) und strikte RS256-JWKS-JWT-Validierung',
        'Real interactive OIDC Authorization Code + PKCE (S256) authentication and strict RS256 JWKS JWT enforcement',
      ),
      T(
        'Herkunftsverfolgung für direkte, gruppenbasierte und Composite-Rollen inklusive Ausschluss unvollständiger Snapshots bei der Drift-Erkennung',
        'Direct, group-derived, and composite role provenance tracking with incomplete-snapshot protection in drift analysis',
      ),
      T(
        'Fünf kontrollierte, reversible lokale Cybersicherheitsszenarien (excessive-iam, api-over-permissive, api-incorrect-deny, permission-drift, baseline) mit garantiertem Rollback',
        'Five controlled, reversible local cybersecurity scenarios (excessive-iam, api-over-permissive, api-incorrect-deny, permission-drift, baseline) with guaranteed rollback',
      ),
      T(
        'Bereinigte JSON- und RFC-4180-CSV-Berichtsexporte mit OWASP-Schutz vor CSV-Formel-Injection und ohne gespeicherte Tokens oder Secrets',
        'Sanitized JSON and RFC 4180 CSV report exports with OWASP CSV formula neutralization and zero stored tokens or secrets',
      ),
      T(
        'Gehärtete, schreibgeschützte Non-Root-Container (UID 10001, cap_drop: ALL, Loopback-only), Ruff-Bandit-Prüfungen, hash-gepinntes pip-audit (0 CVEs) und 487 bestandene automatisierte Tests',
        'Hardened non-root read-only containers (UID 10001, cap_drop: ALL, loopback-only), Ruff Bandit checks, hash-pinned pip-audit (0 CVEs), and 487 passing automated tests',
      ),
    ],
    technicalSkills: [
      'Python 3.12', 'FastAPI', 'Keycloak', 'OIDC / OAuth 2.0', 'PKCE (S256)', 'RBAC',
      'PyJWT (RS256 / JWKS)', 'Playwright', 'HTTPX', 'SQLite / SQLAlchemy', 'Pydantic',
      'HTMX', 'Chart.js', 'Docker Compose', 'Pytest', 'DevSecOps',
    ],
    relevance: T(
      'AccessProof demonstriert praxisnahes Engineering in den Bereichen Identity & Access Management (IAM), Identity Governance & Administration (IGA), Autorisierungstests und DevSecOps-Härtung — und überführt Least Privilege sowie kontinuierliche Zugriffsprüfung in reproduzierbare, evidenzbasierte Abläufe im Einklang mit ISO 27001 und BSI IT-Grundschutz (ORP.4). V1.0 ist bewusst als autorisierter, isolierter Local-First-Laborprototyp mit ausschließlich synthetischen Daten und nicht als Produktivsystem ausgelegt.',
      'AccessProof demonstrates practical engineering across Identity & Access Management (IAM), Identity Governance & Administration (IGA), authorization security testing, and DevSecOps hardening — translating least privilege and continuous access verification into reproducible, evidence-backed workflows aligned with ISO 27001 and BSI IT-Grundschutz ORP.4 principles. V1.0 is explicitly scoped as an authorized, isolated, local-first laboratory prototype using synthetic data rather than a production deployment.',
    ),
  },
  threat2risk: {
    summary: T(
      'Sobald ein neuer Bedrohungsbericht erscheint, stehen Sicherheits- und GRC-Teams vor vier zentralen Fragen, ohne die Prüfbarkeit zu verlieren: Welche Assets sind betroffen, welche bestehenden Risiken müssen neu bewertet werden, bei welchen Kontrollen fehlen aktuelle Nachweise und welche Maßnahmen sollte das Management priorisieren? Threat2Risk ist eine lokal ausführbare Cybersecurity-GRC-Workbench in Python 3.12, die Bedrohungsintelligenz in nachvollziehbare, unternehmensspezifische Risikoneubewertungen und prüfbare Änderungen am Risikoregister übersetzt — komplett offline und ohne externen LLM-API-Key anhand der synthetischen Industrie-Fallstudie WurstCase Robotics GmbH (8 Evaluationsszenarien) und abgesichert durch 74 automatisierte Tests.',
      'When a new threat report arrives, security and GRC teams struggle to answer four practical questions without losing audit traceability: which assets are exposed, which existing risks need reassessment, which controls lack current evidence, and what management should prioritize. Threat2Risk is a locally runnable cybersecurity GRC workbench built in Python 3.12 that turns threat intelligence into auditable, organization-specific risk reassessments and reviewable register changes — running completely offline with no external LLM API key on a synthetic manufacturing case study (WurstCase Robotics GmbH, 8 evaluation scenarios) and backed by 74 automated tests.',
    ),
    architecture: T(
      'Ein schlanker Python-3.12-Kern auf Basis der Standardbibliothek stellt gemeinsame Domain-Services für eine KI-fähige JSON-CLI sowie einen interaktiven Streamlit-Arbeitsbereich (mit Altair- und Pandas-Auswertungen) bereit. Durchsuchbare PDFs (seitengenau über Poppler) sowie strukturierte JSON- und NIST-CSF-2.0-OSCAL-Referenzen werden mit SHA-256-Fingerprinting in einer lokalen SQLite-Wissensbasis mit FTS5/BM25-Volltextsuche gespeichert und auf exakte Seiten-, Abschnitts- und Zitatangaben geprüft. Eine deterministische Engine verknüpft Bedrohungsbeobachtungen mit einem validierten Unternehmensinventar aus Assets, Kontrollen, datierten Nachweisen und unveränderlichen 5 × 5-Ordinal-Baselines. Verknüpfte Bewertungsrevisionen und versionsgebundene Annahme-/Ablehnungsentscheidungen mit optimistischem Konfliktschutz projizieren das geprüfte Risikoregister dynamisch, während OpenPyXL und Reporting-Exporter aus einem konsistenten Datenstand maschinenlesbares JSON, eine 14-Blatt-Excel-Arbeitsmappe (mit Schutz vor Formel-Injektion) und ein Management-Markdown-Briefing erzeugen.',
      'A lightweight Python 3.12 standard-library core provides shared domain services powering both an AI-ready JSON CLI and an interactive Streamlit analyst workspace (with Altair and Pandas views). Searchable PDFs (page-preserving via Poppler) and structured JSON/NIST CSF 2.0 OSCAL references are ingested into a local SQLite knowledge base with FTS5/BM25 lexical search, SHA-256 content fingerprinting, and exact page/section quote verification. A deterministic reassessment engine maps structured threat observations against a validated company inventory of assets, controls, dated evidence, and immutable 5 × 5 ordinal baseline risks. Linked rating revisions and version-bound Accept/Reject decisions with optimistic concurrency guards dynamically project the reviewed risk register, while reporting exporters generate a single-snapshot bundle of machine-readable JSON, a 14-sheet formatted OpenPyXL Excel workbook (with formula-injection protection), and an executive Markdown briefing.',
    ),
    workflow: [
      T(
        'Durchsuchbare PDFs (über Poppler) sowie strukturierte JSON- und NIST-CSF-2.0-OSCAL-Referenzen mit SHA-256-Fingerprinting in SQLite (FTS5/BM25) einlesen und Seiten-, Abschnitts- und Zitatangaben exakt verifizieren.',
        'Ingest searchable PDFs (via Poppler) and structured JSON/NIST CSF 2.0 OSCAL references into SQLite (FTS5/BM25) with SHA-256 content fingerprinting and exact page/section quote verification.',
      ),
      T(
        'Strukturierte Bedrohungsbeobachtungen deterministisch mit dem validierten Unternehmensinventar (Assets, Kontrollen, datierte Nachweise und unveränderliche 5 × 5-Ordinal-Baselines) verknüpfen.',
        'Map structured threat observations deterministically against the validated company inventory (assets, controls, dated evidence, and immutable 5 × 5 ordinal baseline risks).',
      ),
      T(
        'Veraltete, fehlende oder widersprüchliche Kontrollnachweise, unklare Anwendbarkeit sowie sicherheitskritische Fachprüfungen automatisch kennzeichnen.',
        'Automatically flag stale, missing, or conflicting control evidence, uncertain applicability, and safety-related specialist reviews.',
      ),
      T(
        'Verknüpfte Bewertungsrevisionen anhängen und versionsgebundene Annahme-/Ablehnungsentscheidungen mit Konfliktschutz dokumentieren, während ursprüngliche Baselines unveränderlich bleiben und frühere freigegebene Bewertungen bei offenen oder abgelehnten Revisionen erhalten bleiben.',
        'Append linked rating revisions and record version-bound Accept/Reject decisions with optimistic concurrency guards while keeping baselines immutable and retaining prior accepted scores when a newer revision is pending or rejected.',
      ),
      T(
        'Ein konsistentes Management-Report-Paket aus vollständigem JSON, einer 14-Blatt-Excel-Arbeitsmappe (Risikoregister, Maßnahmenplan, Nachweise und Audit-Historie mit Schutz vor Formel-Injektion) sowie einem kompakten Markdown-Briefing exportieren.',
        'Export a single-snapshot management bundle containing machine-readable JSON, a 14-sheet formatted Excel risk register and treatment plan (with formula-injection protection), and an executive Markdown briefing.',
      ),
    ],
    features: [
      T(
        'Lokale Wissensbasis & Quellen-Provenienz mit Poppler-PDF-Verarbeitung, JSON-/NIST-CSF-2.0-OSCAL-Referenzen, SQLite-FTS5/BM25-Suche, SHA-256-Fingerprinting und exakter Zitatverifizierung',
        'Local Knowledge Base & Citation Provenance with Poppler PDF ingestion, JSON/NIST CSF 2.0 OSCAL references, SQLite FTS5/BM25 search, SHA-256 fingerprinting, and exact page/section quote verification',
      ),
      T(
        'Deterministische Engine zur Risikoneubewertung mit automatischer Kennzeichnung veralteter, fehlender oder widersprüchlicher Kontrollnachweise, unklarer Anwendbarkeit und sicherheitskritischer Fachprüfungen',
        'Deterministic Risk Reassessment Engine automatically flagging stale, missing, or conflicting control evidence, uncertain applicability, and safety-related specialist reviews',
      ),
      T(
        'Revisionssichere Versions- und Review-Historie mit unveränderlichen Baselines/Entwürfen, verknüpften Revisionen, versionsgebundenen Annahme-/Ablehnungsentscheidungen und optimistischem Konfliktschutz',
        'Audit-Grade Version & Review History with immutable baselines/drafts, linked rating revisions, version-bound Accept/Reject decisions, optimistic concurrency guards, and dynamic register projection',
      ),
      T(
        'Management-Reporting aus einem konsistenten Snapshot als vollständiges JSON, formatierte 14-Blatt-Excel-Arbeitsmappe (mit Schutz vor Formel-Injektion) und kompaktes Markdown-Briefing',
        'Single-snapshot Management Reporting exporting full machine-readable JSON, a 14-sheet formatted Excel risk register and treatment plan (with formula-injection protection), and an executive Markdown briefing',
      ),
      T(
        'Vollständige Offline-Fallstudie (WurstCase Robotics GmbH, 8 Evaluationsszenarien) ohne externen LLM-API-Key, abgesichert durch 74 automatisierte Unit-, CLI-, Reporting- und Streamlit-UI-Tests',
        'Complete offline synthetic manufacturing case study (WurstCase Robotics GmbH, 8 evaluation scenarios) with no external LLM API key, backed by 74 automated unit, CLI subprocess, reporting, and Streamlit UI tests',
      ),
    ],
    technicalSkills: [
      'Python 3.12', 'SQLite + FTS5/BM25', 'Poppler', 'Streamlit', 'Altair', 'Pandas',
      'OpenPyXL', 'NIST CSF 2.0', 'MITRE ATT&CK®', 'OSCAL',
      T('Cybersecurity-GRC', 'Cybersecurity GRC'),
      T('Nachweis- & Zitat-Provenienz', 'Evidence & Citation Provenance'),
    ],
    relevance: T(
      'Threat2Risk ersetzt fehleranfällige manuelle Risikotabellen durch nachweisgebundene, deterministische und revisionssichere GRC-Workflows zwischen Threat Intelligence, Kontrollnachweisen und Management-Entscheidungen im Einklang mit NIST CSF 2.0 und MITRE ATT&CK®. Das Projekt wird anhand einer synthetischen Offline-Industrie-Fallstudie validiert.',
      'Threat2Risk replaces fragile manual risk spreadsheets with evidence-linked, deterministic, audit-grade GRC workflows connecting threat intelligence, control evidence, and executive prioritization aligned with NIST CSF 2.0 and MITRE ATT&CK®. The workbench is validated offline using a synthetic industrial case study.',
    ),
  },
  satellite: {
    summary: T(
      'Das Fernerkundungsprojekt untersucht die pixelweise Klassifikation von Satellitenbildern anhand farbcodierter Referenzmasken. Ziel des verfügbaren Python-Skripts ist eine vorhergesagte Landbedeckungsmaske für einen beobachteten Bildausschnitt. Die Modellvorhersage ist damit eine Klassenkarte, während das Eingabebild die Beobachtung und die zugehörige Maske die Referenz darstellt.',
      'This remote-sensing project explores pixel-level classification of satellite imagery using colour-coded reference masks. The available Python script is designed to predict a land-cover mask for a patch from an observed image. The prediction is a class map, the imagery is the observed input, and the paired annotation is the reference used to train and evaluate the segmentation workflow.',
    ),
    architecture: T(
      'Die Bildvorbereitung kombiniert Pillow, OpenCV, NumPy und Min-Max-Skalierung. Das Skript zerlegt Bilder und Masken in gleich große Kacheln und wandelt die Maskenfarben in Klassenindizes und One-Hot-Labels um. Das Keras-Modell verwendet einen U-Net-artigen Encoder-Decoder mit Faltungen, Pooling, transponierten Faltungen und Skip-Verbindungen. Die Softmax-Ausgabe liefert Klassenwahrscheinlichkeiten pro Pixel.',
      'The image pipeline uses Pillow, OpenCV, NumPy and min-max scaling. Images and masks are tiled into fixed-size patches, and mask colours are converted to class indices and one-hot targets. The Keras model follows a U-Net-style encoder–decoder design, with convolution, pooling, transposed convolution and skip connections that carry spatial features across resolution levels. A softmax output represents class probabilities for individual pixels.',
    ),
    workflow: [
      T('RGB-Bilder und Referenzmasken einlesen, zuschneiden und passend kacheln.', 'Read RGB imagery and reference masks, crop the inputs and create matching patches.'),
      T('Bildwerte skalieren und Maskenfarben Klassen wie Wasser, Straßen und Vegetation zuordnen.', 'Scale image values and map annotation colours to classes such as water, roads and vegetation.'),
      T('Bildkacheln und Zielmasken in Trainings- und Validierungsdaten unterteilen.', 'Split paired image patches and masks for training and validation.'),
    ],
    features: [
      T('Reproduzierbare Bild- und Maskenkachelung', 'Scripted tiling of images and masks'),
      T('Kodierung farbiger semantischer Masken', 'Encoding of colour-coded semantic masks'),
      T('Pixelklassifikation mit einem U-Net-artigen Modell', 'U-Net-style pixel classification'),
      T('Definition einer kombinierten Dice/Focal-Verlustfunktion und einer IoU-Metrik', 'Definitions for a combined Dice/focal loss and an IoU metric'),
    ],
    technicalSkills: ['Python', 'OpenCV', 'NumPy', 'TensorFlow', 'Keras', 'U-Net', T('Semantische Segmentierung', 'Semantic Segmentation')],
    relevance: T(
      'Vergleichbare Landbedeckungsmasken können eine Grundlage für spätere Änderungsanalysen bilden. Das öffentlich verfügbare Skript deckt die Segmentierung ab. Ein Zeitreihenmodell, ein eigener Änderungsdetektor und erfolgreiche Trainings- oder Validierungsergebnisse sind dort nicht belegt.',
      'Comparable land-cover masks can provide inputs for later change analysis. The public script covers segmentation. It records a training attempt and provides no verified training results, temporal forecast or implemented change detector.',
    ),
  },
  iot: {
    summary: T(
      'Dieses Projekt erfasst CO₂-Konzentrationen und Temperaturmesswerte mit einer ESP32-basierten SenseBoxMCU. Der Schwerpunkt liegt auf der eingebetteten Messkette: Sensordaten erfassen, vor Ort lesbar anzeigen und zur Weiterverarbeitung übertragen. Die separate Unity-Anwendung ergänzt die Messkette um die räumliche Interpretation mehrerer Sensorstandorte.',
      'This environmental monitoring prototype measures CO₂ concentration and temperature using an ESP32-based SenseBoxMCU. The focus is the embedded measurement chain: acquiring readings, presenting them locally and transmitting them for downstream use. The separate Unity project builds on that chain by assigning measurements from multiple sensor locations to a room model.',
    ),
    architecture: T(
      'Der Arduino-Sketch liest den Sensirion SCD30 für CO₂. Die Projektdokumentation nennt einen HDC1080 als separaten Temperatursensor, den der Sketch über den HDC1000-kompatiblen Treiber anspricht. Ein SSD1306-OLED stellt die Messwerte am Gerät dar. Die Firmware fasst CO₂-Messungen vor der Übertragung zusammen und kombiniert den Mittelwert mit der Temperaturmessung. Sie erzeugt daraus einen Datenblock für die netzwerkbasierte Übermittlung. Ein separater Sketch unterstützt die manuelle Kalibrierung des CO₂-Sensors.',
      'The Arduino sketch reads CO₂ from a Sensirion SCD30. The project documentation identifies an HDC1080 temperature sensor, which the sketch addresses through an HDC1000-compatible driver. An SSD1306 OLED displays values at the device. Before transmission the firmware averages accumulated CO₂ samples, pairs the result with a temperature measurement and packages both readings for network submission. A separate Arduino sketch supports manual CO₂ sensor calibration.',
    ),
    workflow: [
      T('Sensoren initialisieren und CO₂- sowie Temperaturwerte erfassen.', 'Initialise the sensors and capture CO₂ and temperature readings.'),
      T('Messwerte lokal anzeigen und CO₂-Messungen für den nächsten Datensatz mitteln.', 'Show readings locally and average CO₂ samples for the next submission.'),
      T('Beide Messgrößen an den Datendienst übermitteln, der nachgelagerte Visualisierungen versorgen kann.', 'Submit both measurements to the data service that can supply downstream visualisations.'),
    ],
    features: [
      T('Erfassung mehrerer Messgrößen in der ESP32-Firmware', 'Multi-sensor acquisition on the ESP32'),
      T('Lokale Messwertanzeige mit OLED', 'Local OLED readout'),
      T('CO₂-Mittelwertbildung und Übertragung von Messwertpaaren', 'CO₂ averaging and submission of paired readings'),
      T('Separater Kalibrierungssketch und Wiederverbindungslogik', 'Separate calibration sketch and reconnection handling'),
    ],
    technicalSkills: ['ESP32', 'Arduino', 'C++', 'SenseBoxMCU', 'I²C', T('Sensordatenerfassung', 'Sensor Data Acquisition')],
    relevance: T(
      'Die Arbeit zeigt die Verbindung zwischen Hardware und nutzbaren Messdaten. Sie bildet die Grundlage für die Darstellung im digitalen Zwilling. Die räumliche Interpolation wird im separaten Unity-Projekt umgesetzt.',
      'The project demonstrates the hardware-to-data part of environmental monitoring and provides the acquisition context for the digital twin. Spatial interpolation is implemented in the separate Unity project.',
    ),
  },
  'sensebox-interpolation': {
    summary: T(
      'Der digitale Zwilling des IfGI stellt CO₂- und Temperaturmessungen von ESP32-SenseBoxen im räumlichen Kontext dar. Er verbindet beobachtete Werte an den Sensorstandorten mit modellierten Werten an unbeprobten Punkten. In Unity lassen sich so direkte Messwerte und räumliche Schätzungen im selben Raum untersuchen.',
      'The IfGI digital twin puts CO₂ and temperature readings from ESP32 SenseBox sensors into spatial context. It combines observed values at known sensor locations with estimates at locations where no sensor is installed. Unity provides a single room scene for viewing the raw readings and exploring the resulting interpolation.',
    ),
    architecture: T(
      'C#-Koroutinen fragen die jüngsten Messwerte periodisch ab und verknüpfen die JSON-Antworten mit Sensorobjekten in der Szene. Für eine Rasterzelle berechnet die inverse Distanzgewichtung (IDW) einen gewichteten Mittelwert. Näher gelegene Sensoren erhalten durch ihre dreidimensionale Entfernung ein höheres Gewicht. Der überprüfte Renderer berechnet jeweils eine ausgewählte Ebene im Raum und färbt die Rasterkacheln nach CO₂- oder Temperaturwerten. Damit nutzt er dreidimensionale Abstände und zeigt das Ergebnis als 2D-Heatmap in der 3D-Szene.',
      'C# coroutines periodically fetch recent readings and map the JSON responses to sensor objects in the scene. Inverse distance weighting (IDW) computes a weighted average for each sample point, giving nearer sensors greater influence based on their three-dimensional distance. The reviewed renderer samples one selected plane in the room and colours its grid tiles by estimated CO₂ or temperature. This produces a 2D heatmap inside the 3D scene, alongside directly mapped observations at the sensors.',
    ),
    workflow: [
      T('Sensorstandorte in der Unity-Szene den jeweils jüngsten Messwerten zuordnen.', 'Associate known sensor locations in Unity with their latest readings.'),
      T('Eine Schnittebene wählen und deren Rasterpunkte anhand der Sensorpositionen interpolieren.', 'Select a slice and interpolate its grid points using the sensors’ positions.'),
      T('Farbwerte anwenden und die Heatmap nach Aktualisierung, Ebenen- oder Messgrößenwechsel neu aufbauen.', 'Apply the colour scale and rebuild the heatmap after a refresh, a slice change or a variable change.'),
    ],
    features: [
      T('Direkte farbige Anzeige von Messwerten an Sensorstandorten', 'Direct colour mapping at sensor locations'),
      T('IDW mit dreidimensionalen Sensorabständen', 'IDW using three-dimensional sensor distances'),
      T('Farbcodierte Rasterkacheln beziehungsweise Voxel für 2D-Heatmaps', 'Colour-coded grid tiles or voxels for 2D heatmaps'),
      T('Schnittebenenwahl und Wechsel zwischen CO₂ und Temperatur', 'Slice selection and switching between CO₂ and temperature'),
    ],
    technicalSkills: ['Unity', 'C#', 'SenseBox', 'JSON', 'IDW', T('Räumliche Interpolation', 'Spatial Interpolation'), dataVisualisation],
    relevance: T(
      'Das Projekt zeigt, wie räumliche Modellierung die reine Anzeige diskreter Sensordaten ergänzt. Die interpolierten Flächen sind Schätzungen auf Grundlage der vorhandenen Messpunkte. Eine Validierung der Interpolationsgenauigkeit wurde im geprüften Quellstand nicht festgestellt.',
      'The project demonstrates how spatial modelling can complement point-based monitoring. The heatmap values are estimates derived from the available sensor observations. The reviewed source provides no validation of interpolation accuracy.',
    ),
  },
  tinysat: {
    summary: T(
      'TinySat ist ein bodengebundenes Lehr- und Forschungsmodell für die Fernerkundung. Es erfasst Kamerabilder und Tiefenmessungen und überträgt beide an ein separates Bodensegment. Der Prototyp veranschaulicht, wie Beobachtungen aus mehreren Sensoren zu einem gemeinsamen Datenpaket werden.',
      'TinySat is a ground-based educational and research prototype for remote-sensing experiments. It acquires camera images and depth measurements and sends them to a separate ground segment. The prototype illustrates how readings from two sensors can be transmitted, associated and inspected as one observation.',
    ),
    architecture: T(
      'Im Erfassungssegment arbeiten ein Seeed Studio XIAO ESP32-S3 Sense und ein VL53L8CX-Laufzeitsensor. Die Firmware kodiert Kamerabilder in Base64, überträgt die Distanzmatrix separat und ergänzt Metadaten für die Zuordnung. Beide Nachrichten laufen über MQTT an das Bodensegment. Dieses prüft ihre Vollständigkeit sowie die Übereinstimmung von Zeit- und Ortsangaben. Ein Node.js-Webclient reicht validierte Beobachtungen über Socket.IO an die Browseransicht weiter.',
      'The capture segment pairs a Seeed Studio XIAO ESP32-S3 Sense with a VL53L8CX time-of-flight sensor. Its firmware encodes camera images as Base64, sends the distance matrix separately and attaches metadata used to match the messages. Both travel over MQTT to the ground segment, which validates completeness and checks that their time and location fields agree. A Node.js web client relays the combined observations to the browser over Socket.IO.',
    ),
    workflow: [
      T('Kameraaufnahme und Distanzmatrix erfassen und als zugehörige Nachrichten übertragen.', 'Capture the image and distance grid and transmit them as paired messages.'),
      T('Nachrichten im Bodensegment prüfen, zusammenführen und erneut veröffentlichen.', 'Validate, combine and republish the messages at the ground segment.'),
      T('Bild, Metadaten und interaktive Tiefenansicht im Browser darstellen.', 'Display the image, metadata and interactive depth view in the browser.'),
    ],
    features: [
      T('Bild- und Tiefenerfassung auf einem eingebetteten System', 'Embedded image and depth acquisition'),
      T('Getrennte MQTT-Nachrichten und Zuordnung im Bodensegment', 'Separate MQTT messages and ground-segment pairing'),
      T('Prüfung auf vollständige und zusammenpassende Beobachtungen', 'Validation of completeness and matching observations'),
      T('Browserdarstellung mit Plotly-Tiefenmodell', 'Browser visualisation with a Plotly depth surface'),
    ],
    technicalSkills: ['ESP32', 'Arduino', 'C++', 'MQTT', 'Node.js', 'Socket.IO', 'Plotly', T('Laufzeitmessung', 'Time-of-Flight Sensing')],
    relevance: T(
      'Das Modell macht die Schnittstelle zwischen eingebetteter Datenerfassung und Fernerkundungsanalyse sichtbar. Die Rohdaten könnten für spätere Experimente zur Änderungserkennung genutzt werden. Der geprüfte Workflow deckt die Erfassung, Übertragung und Darstellung ab.',
      'The model makes the interface between embedded sensing and remote-sensing analysis tangible. Its observations can support later change-detection experiments. The verified workflow covers acquisition, transport and visualisation.',
    ),
  },
  street: {
    summary: T(
      'Dieses GeoGami-Projekt vergleicht die Straßenmorphologie zweier virtueller Umgebungen: eines Raster- und eines kurvenförmigen Netzes. Es untersucht, wie sich die Form eines Straßennetzes nachvollziehbar erfassen lässt, ohne dessen physische Konnektivität durch Datenverarbeitung zu verändern. Dazu trennt der Workflow editierbare QGIS-Geometrie, validierte Referenzdaten und wiederholbare Analyseläufe.',
      'This GeoGami project compares street morphology in two virtual environments, one grid-like and one curvilinear. It examines how street form can be quantified while keeping the physical network topology intact through processing. The workflow separates editable QGIS geometries, validated reference data and repeatable analytical runs so that differences in geometry can be examined alongside a controlled representation of connectivity.',
    ),
    architecture: T(
      'QGIS dient zur Bearbeitung der lokalen Netzgeometrien als Knoten und Kanten. Die Python-Pipeline prüft unter anderem die Identität und Verbindung der Kanten, bevor sie ein neues kanonisches GeoPackage erzeugt. Das physische Straßennetz wird als ungerichteter NetworkX-Multigraph modelliert. Ein Adapter baut daraus für OSMnx eine gerichtete Darstellung mit zwei gegenläufigen Kanten je physischer Straße. Die Analysen verwenden planare Längen aus der Geometrie und berechnen topologische Kennzahlen sowie längengewichtete Orientierungsverteilungen. Parallel geführte Kanten bleiben unterscheidbar.',
      'QGIS is used to edit local network geometries as nodes and edges. The Python pipeline checks edge identity and connectivity before writing a new canonical GeoPackage. It represents the physical network as an undirected NetworkX multigraph, then builds a reciprocal directed graph for OSMnx with two arcs per physical street. Analysis uses planar lengths from the geometry and computes topological metrics and length-weighted orientation distributions. The graph representation preserves distinct parallel streets.',
    ),
    workflow: [
      T('Knoten- und Kantengeometrien aus editierbaren QGIS-Layern übernehmen.', 'Load node and edge geometries from editable QGIS layers.'),
      T('Topologie sowie Kantenidentitäten gegen die Referenz prüfen und ein versioniertes GeoPackage erzeugen.', 'Validate topology and edge identity against the reference and publish a versioned GeoPackage.'),
      T('Graphkennzahlen und axiale Orientierungen auswerten und Ergebnisse als Tabellen und Orientierungsgrafiken vergleichen.', 'Compute graph metrics and axial orientations, then compare the results through tables and orientation plots.'),
    ],
    features: [
      T('Validierung von Konnektivität und Kantenidentitäten', 'Connectivity and edge identity validation'),
      T('Getrennte physische und gerichtete Multigraph-Repräsentationen', 'Separate physical and reciprocal directed multigraphs'),
      T('Topologische Kennzahlen wie Knotengrad und Zentralität', 'Topological measures including node degree and centrality'),
      T('Gewichtete Orientierungshistogramme und Shannon-Entropie', 'Weighted orientation histograms and Shannon entropy'),
      T('Protokolle und Provenienz für wiederholbare Analyseläufe', 'Diagnostics and provenance for reproducible runs'),
    ],
    technicalSkills: ['QGIS', 'GeoPackage', 'Python', 'GeoPandas', 'NetworkX', 'OSMnx', T('Räumliche Netzwerkanalyse', 'Spatial Network Analysis')],
    relevance: T(
      'Der Aufbau ist für räumliche Netzwerkanalyse und Stadtmorphologie relevant, weil er Geometrie und Topologie getrennt auswertet. Die Vergleiche beziehen sich auf die konstruierten GeoGami-Umgebungen.',
      'The approach is relevant to spatial network analysis and urban morphology because it evaluates geometry and topology separately. The comparisons are scoped to the constructed GeoGami environments.',
    ),
  },
  zebra: {
    summary: T(
      'Dieses Studienprojekt im Masterstudium nutzt Computer Vision, um Bewegungen von Zebrafischen in Laborvideos sichtbar zu machen. Die Verarbeitung erzeugt Videos mit Markierungen und grafische Zusammenfassungen der erkannten Bewegungsverläufe. Zwei getrennte Verarbeitungspfade unterstützen den Vergleich einer einfachen Verfolgung mit einer um Bewegungsschätzung erweiterten Variante.',
      'This master’s study project uses computer vision to make zebrafish movements visible in laboratory videos. It produces annotated clips and visual summaries of detected motion. Two separate processing paths let researchers inspect the output of a basic tracker alongside an extended variant that incorporates motion estimation. The plots and diagnostic videos are aids for reviewing tracks from recorded footage.',
    ),
    architecture: T(
      'FastAPI stellt zwei Verarbeitungsvarianten bereit. OpenCV trennt den Vordergrund mit einem KNN-Hintergrundmodell und ermittelt aus Konturen mögliche Objektpositionen. Die Positionszuordnung verwendet lineare Zuordnung nach dem ungarischen Verfahren. Die erweiterte Variante führt pro Spur einen Kalman-Filter, der Position und Geschwindigkeit schätzt und Vorhersagen mit beobachteten Schwerpunkten aktualisiert. Matplotlib erzeugt Heatmaps und Trajektoriengrafiken aus den gespeicherten Bildkoordinaten. Die Reihenfolge der Messpunkte bildet die dritte Achse der Trajektoriengrafik.',
      'FastAPI exposes two processing variants. OpenCV applies KNN background subtraction and extracts candidate object positions from contours. The trackers use Hungarian assignment for data association. The extended path maintains a Kalman filter for each track to estimate position and velocity, then corrects predictions using observed centroids. Matplotlib builds heatmaps and trajectory plots from the recorded image coordinates. The three-dimensional plot uses sample order as its third axis.',
    ),
    workflow: [
      T('Video einlesen und Vordergrundmasken sowie Konturen pro Bild erzeugen.', 'Read a video and generate foreground masks and contours frame by frame.'),
      T('Erkannte Schwerpunkte bestehenden Spuren zuordnen und in der erweiterten Variante den Bewegungszustand aktualisieren.', 'Associate detected centroids with tracks and update their motion state in the extended variant.'),
      T('Diagnosevideos und aus den Spurpositionen abgeleitete Grafiken ausgeben.', 'Write diagnostic videos and visualisations derived from the tracked positions.'),
    ],
    features: [
      T('Zwei getrennte Verarbeitungsvarianten in FastAPI', 'Two separate FastAPI processing variants'),
      T('KNN-Hintergrundsubtraktion und konturbasierte Erkennung', 'KNN background subtraction and contour-based detection'),
      T('Ungarisches Zuordnungsverfahren und optionale Kalman-Filterung', 'Hungarian assignment and optional Kalman filtering'),
      T('Annotierte Videos, Heatmaps und Trajektorien über die Zeit', 'Annotated videos, heatmaps and trajectories over time'),
    ],
    technicalSkills: ['Python', 'FastAPI', 'OpenCV', 'NumPy', 'SciPy', 'Matplotlib', T('Kalman-Filterung', 'Kalman Filtering')],
    relevance: T(
      'Die Ausgaben unterstützen die Sichtprüfung von Positionen und Bewegungsverläufen. Der dritte Plotwert ist die Reihenfolge der Messpunkte, keine gemessene räumliche Tiefe. Aus dem Projekt werden keine biologischen Ergebnisse oder Aussagen zur Messgenauigkeit abgeleitet.',
      'The outputs support visual review of estimated positions and movement paths. The third plot coordinate represents the observation sequence rather than measured depth. The implementation establishes neither biological outcomes nor tracking accuracy.',
    ),
  },
  dashboard: {
    summary: T(
      'Das R-Shiny-Dashboard unterstützt die Auswertung von GeoGami, einem Forschungsspiel für ortsbezogene Aufgaben. Es fasst Spielsitzungen, Karten, Bildaufgaben und statistische Zusammenfassungen in einer interaktiven Oberfläche zusammen. Im Spatial Intelligence Lab habe ich zur Entwicklung und Pflege des Dashboards beigetragen. Die folgenden Funktionen beschreiben das gemeinsame Projekt.',
      'This R Shiny dashboard supports analysis of GeoGami, a research game built around location-based tasks. It brings game sessions, maps, picture tasks and statistical summaries into one interactive interface. I contributed to developing and maintaining the dashboard at the Spatial Intelligence Lab. The features below describe the collaborative project.',
    ),
    architecture: T(
      'Die zentrale Shiny-Anwendung lädt Spiel- und Sitzungsdaten über die GeoGami-API und bereitet JSON-Antworten für die angebotenen Aufgaben- und Sitzungsfilter auf. Reaktive Eingaben steuern fünf Ansichten: alle Aufgaben, Karte, Bilder, Spielervergleich und Statistik. Leaflet stellt Routen, Punkte und GeoJSON-Zeichnungen dar. Aufgabenbezogene Tabellen, Plots und Downloads werden aus denselben ausgewählten Sitzungen aufgebaut, sodass Karten- und Auswertungskontext erhalten bleiben.',
      'The central Shiny app reads game and session data through the GeoGami API and transforms JSON responses for task and session selection. Reactive controls drive five views: All Tasks, Map, Pictures, Compare Players and Statistics. Leaflet renders routes, points and GeoJSON drawings. Task-specific tables, plots and downloads are built from the selected sessions so that map context and analytical outputs remain connected.',
    ),
    workflow: [
      T('Ein Spiel und die relevanten Spieldurchläufe auswählen.', 'Select a game and the sessions to inspect.'),
      T('Aufgabenergebnisse nach Typ aufbereiten und in Karten, Bildansichten und Tabellen anzeigen.', 'Organise task results by type and show them in map, image and table views.'),
      T('Mehrere Sitzungen vergleichen, statistische Darstellungen prüfen oder Ergebnisse exportieren.', 'Compare sessions, review statistical plots or export results.'),
    ],
    features: [
      T('Reaktive Sitzungs- und Aufgabenauswahl', 'Reactive session and task selection'),
      T('Leaflet-Karten mit Routen und räumlichen Antworten', 'Leaflet maps with routes and spatial answers'),
      T('Bildaufgaben mit Ansicht und Download', 'Picture-task views and downloads'),
      T('Vergleichstabellen, aufgabenspezifische Statistiken und CSV-Export', 'Comparison tables, task-specific statistics and CSV export'),
      T('Einlesen von JSON-Spielinformationen', 'Parsing of JSON game records'),
    ],
    technicalSkills: ['R', 'R Shiny', 'Leaflet', 'JSON', 'GeoJSON', 'JavaScript', dataVisualisation, T('Geodatenanalyse', 'Geospatial Analytics')],
    relevance: T(
      'Das Dashboard verwandelt räumliche Interaktionen aus einem Forschungsspiel in überprüfbare Auswertungen. Karten, Vergleiche und Exporte erleichtern die Sichtprüfung und Weiterverarbeitung. Die Übersicht enthält keine Teilnehmerdaten.',
      'The dashboard turns spatial interactions from a research game into reviewable analytical views. Maps, comparisons and exports make session data easier to inspect and carry into further analysis. This overview includes no participant data.',
    ),
  },
  school: {
    summary: T(
      'Das Unity-Projekt bildet eine Schulumgebung mit simulierten Bussen, Autos und Fußgängern ab. Es zeigt, wie getrennte Akteurstypen vorgegebene Routen innerhalb derselben 3D-Szene nutzen. Der Schwerpunkt liegt auf konfigurierbaren Wegpunkten und beobachtbaren Bewegungsabläufen.',
      'This Unity project presents a school environment with simulated buses, cars and pedestrians. It shows how separate agent types follow configured routes within a shared 3D scene. The emphasis is on configurable waypoints and observable movement, using the school setting as context for both road and pedestrian routes.',
    ),
    architecture: T(
      'Separate C#-Manager steuern Busse und Autos mit derselben Grundlogik und eigenen Prefabs sowie NavMeshAgent-Einstellungen. Sie verwalten die Wegpunktfolge pro Fahrzeug, warten auf die Wegberechnung und prüfen das Erreichen des Ziels. Fußgänger nutzen eigene Routen und einen separaten NavMesh-Bereich. Neben einem Manager für mehrere Routen enthält das Projekt eine sequenzielle Variante, in der jeder Fußgänger die konfigurierten Punkte in der vorgegebenen Reihenfolge durchläuft.',
      'Separate C# managers control buses and cars using the same navigation pattern with different prefabs and NavMeshAgent settings. Each manager tracks the active waypoint for a vehicle, waits for path calculation and checks arrival before advancing. Pedestrians have separate routes and a pedestrian NavMesh surface. The source includes both a multi-route manager and a sequential version where each pedestrian visits the configured points in order.',
    ),
    workflow: [
      T('Szenengeometrie und NavMesh-Flächen vorbereiten und Wegpunkte im Unity-Editor festlegen.', 'Prepare scene geometry and NavMesh surfaces, then configure waypoints in the Unity editor.'),
      T('Akteure aus Prefabs erzeugen und dem jeweils nächsten Routenziel zuweisen.', 'Spawn agents from prefabs and assign their next route destination.'),
      T('Zielerreichung prüfen, die Route fortsetzen und den Ablauf mit anpassbarem Simulationstempo beobachten.', 'Check arrival, advance the route and observe behaviour at adjustable simulation speed.'),
    ],
    features: [
      T('Getrennte Fahrzeug- und Fußgängersteuerung', 'Separate vehicle and pedestrian controllers'),
      T('Bus- und Autoprefabs mit eigenen Navigationseinstellungen', 'Bus and car prefabs with individual navigation settings'),
      T('Geordnete Wegpunktfolgen und alternative Fußgängerrouten', 'Ordered waypoints and alternative pedestrian routes'),
      T('Bedienung der Simulationsgeschwindigkeit', 'Simulation-speed controls'),
    ],
    technicalSkills: ['Unity', 'C#', 'NavMesh', 'NavMeshAgent', T('Szenenmodellierung', 'Scene Modelling'), T('Wegpunktnavigation', 'Waypoint Navigation')],
    relevance: T(
      'Das Projekt verbindet Szenenaufbau und skriptbasierte Akteursteuerung. Es demonstriert regelbasierte Bewegungsabläufe in einer virtuellen Umgebung und dient als Grundlage für nachvollziehbare Simulationsexperimente.',
      'The project combines scene design with scripted agent control. It demonstrates rule-based movement in a virtual environment and provides a foundation for repeatable simulation exercises.',
    ),
  },
  breeze: {
    summary: T(
      'BreezePlan ist ein gemeinsam entwickeltes API-Projekt für Vorschläge zu Outdoor-Aktivitäten. Es verarbeitet Wetterinformationen und die Rahmenbedingungen einer Gruppe, um strukturierte Aktivitätsvorschläge zurückzugeben. Die Wetterabfrage und die Empfehlung sind als getrennte Schnittstellen aufgebaut, sodass ein Client die erhaltenen Wetterwerte mit seinen eigenen Auswahlkriterien kombinieren kann.',
      'BreezePlan is a collaborative API for outdoor activity suggestions. It processes weather values and group constraints to return structured activity options. Weather retrieval and recommendations are separate interfaces, so a client can combine retrieved conditions with its selection criteria before making a recommendation request.',
    ),
    architecture: T(
      'FastAPI bindet separate Router für Wetterdaten, Vorschläge und Datenverwaltung ein. Der Wetterrouter überführt die Antwort eines externen Wetterdienstes in ein eigenes JSON-Format. Pydantic beschreibt die Eingaben des Empfehlungsrouters. Eine Kategorisierung verdichtet Wetterwerte, Dauer und Gruppenmerkmale zu einem Kontext. Die Empfehlungslogik liest und sortiert kontextbezogene Bewertungen aus JSON-Tabellen. Ein separater Dienst kann Werte anhand einer Auswahl aktualisieren. Die Datenverwaltung enthält einen MongoDB-Zugriff.',
      'FastAPI mounts separate routers for weather data, suggestions and data handling. The weather route transforms an external provider’s response into the API’s own JSON format. Pydantic describes inputs to the recommendation route. A categorisation service reduces weather readings, duration and group attributes to a context, which the recommendation code uses to read and sort scores from JSON tables. A separate service can update scores based on selections, and the data-handling code includes a MongoDB connection.',
    ),
    workflow: [
      T('Wetterdaten für einen Standort abfragen oder verfügbare Wetterwerte an die Vorschlagsschnittstelle übergeben.', 'Retrieve weather for a location or provide available weather values to the suggestion interface.'),
      T('Wetter, Zeitraum und Gruppenmerkmale kategorisieren und passende Bewertungsdaten auswählen.', 'Categorise weather, duration and group attributes and select the corresponding score data.'),
      T('Aktivitäten nach ihren Werten sortieren, Vorschläge als JSON ausgeben und Auswahlen als Rückmeldung verarbeiten.', 'Rank activities by score, return suggestions as JSON and process selections as feedback.'),
    ],
    features: [
      T('Getrennte FastAPI-Router für Wetter, Vorschläge und Datenverwaltung', 'Separate FastAPI routers for weather, suggestions and data handling'),
      T('Pydantic-Anfragemodelle und strukturierte Antworten', 'Pydantic request models and structured responses'),
      T('Kontextkategorien und tabellenbasierte Vorschläge', 'Context categorisation and table-driven suggestions'),
      T('Aktualisierung gespeicherter Bewertungen aus Auswahlen', 'Updates to stored scores based on selections'),
    ],
    technicalSkills: ['Python', 'FastAPI', 'Pydantic', 'HTTPX', 'MongoDB', 'JSON', 'REST APIs'],
    relevance: T(
      'Das Projekt demonstriert den Aufbau eines Backends, das externe Wetterdaten und Nutzereingaben in Vorschläge überführt. Der geprüfte Quellstand belegt ein Prototyp-Backend. Die Qualität der Empfehlungen und der aktuelle Betrieb externer Dienste wurden nicht überprüft.',
      'The project demonstrates backend design that turns external weather data and user input into recommendations. The reviewed source establishes a prototype backend. Recommendation quality and live external service operation were outside the review.',
    ),
  },
  spockly: {
    summary: T(
      'SPOCKLY ist eine Blockly-basierte Anwendung zur räumlichen Datenvisualisierung und Geodatenanalyse. Ich habe im Rahmen meines Praktikums am Spatial Intelligence Lab an der Entwicklung mitgearbeitet. Die visuelle Programmierung stellt Geodatenverarbeitung als nachvollziehbare Abfolge von Arbeitsschritten dar und erleichtert den Einstieg in räumliche Analysen.',
      'SPOCKLY is a Blockly-based application for spatial data visualisation and analysis. I contributed to its development during my internship at the Spatial Intelligence Lab. The visual programming approach expresses geospatial processing as a sequence of steps that can be inspected and discussed.',
    ),
    architecture: T(
      'Die freigegebene Projektbeschreibung nennt visuelle Blöcke in Verbindung mit JavaScript und Python als technische Grundlage. Die Blöcke bilden Arbeitsschritte für die räumliche Datenverarbeitung ab. Das Projekt verbindet diese Darstellung mit Anwendungen zur Visualisierung und Analyse räumlicher Daten. Die genaue Zuordnung zwischen Blockdefinitionen und Verarbeitungscode ließ sich anhand des verlinkten Repositorys nicht überprüfen.',
      'The approved project description identifies visual blocks, JavaScript and Python as the technical foundation. The blocks represent stages of a spatial data workflow, connecting a visual programming interface with spatial visualisation and analysis. The exact mapping between block definitions and processing code could not be verified against the linked repository.',
    ),
    workflow: [
      T('Räumliche Verarbeitungsschritte mit visuellen Blöcken ausdrücken.', 'Express spatial processing steps with visual blocks.'),
      T('Eine Abfolge von Arbeitsschritten für die Analyse und Visualisierung zusammensetzen.', 'Assemble a sequence of steps for analysis and visualisation.'),
    ],
    features: [
      T('Visuelle räumliche Programmierung mit Blockly', 'Blockly-based spatial programming'),
      T('Python und JavaScript im gemeinsamen Projekt', 'Python and JavaScript within the collaborative project'),
      T('Workflows für Geodatenanalyse und -visualisierung', 'Workflows for geospatial analysis and visualisation'),
    ],
    technicalSkills: ['Blockly', 'Python', 'JavaScript', T('Geodatenverarbeitung', 'Geospatial Data Processing'), T('Visuelle Programmierung', 'Visual Programming')],
    relevance: T(
      'Der Ansatz ist für die Lehre und die explorative Geodatenanalyse relevant. Die blockbasierte Darstellung macht die Reihenfolge von Arbeitsschritten für Lernende und Projektteams leichter nachvollziehbar.',
      'The approach is relevant to education and exploratory spatial analysis. The block representation makes the sequence of processing steps easier for learners and project teams to follow.',
    ),
    evidenceNote: T(
      'Projektangaben aus der freigegebenen Praktikumsbeschreibung. Das verlinkte Repository war bei der Quellprüfung nicht zugänglich.',
      'Project scope is based on the approved internship description. The linked repository was unavailable for source inspection.',
    ),
  },
  racing: {
    summary: T(
      'Dieses Python-Lernprojekt ist ein lokales Zwei-Spieler-Rennspiel in Pygame. Beide Spieler steuern ihre Fahrzeuge über dieselbe Tastatur und treten in drei aufeinanderfolgenden Leveln gegeneinander an. Die Anwendung verbindet Eingabeverarbeitung, Bewegung und Kollisionen mit Punktestand, Levelwechsel und einer Wiederholung des letzten Rennens.',
      'This Python learning project is a local two-player racing game built with Pygame. Both players control cars from one keyboard and compete across three successive levels. The application connects player input, movement and collisions with scoring, level progression and a replay of the final race.',
    ),
    architecture: T(
      'Die Pygame-Schleife verarbeitet Eingaben, aktualisiert die Fahrzeuge und zeichnet die Szene. Beschleunigung, Reibung und die Umrechnung aus Richtung und Geschwindigkeit in eine Positionsänderung sind als Hilfsfunktionen getrennt. Kollisionsmasken erkennen Überschneidungen mit der Streckenbegrenzung und dem Ziel. Ein Spielzustand verwaltet Rundenpunkte und Levelwechsel. Für die Wiederholung speichert die Anwendung Fahrzeug- und Zustandsdaten aus dem letzten Level.',
      'The Pygame loop processes input, updates cars and draws the scene. Helpers separate acceleration, friction and conversion of heading and speed into positional movement. Pixel masks detect overlaps with the track border and finish line. Game state manages round scores and level progression, while the replay stores car and state snapshots from the final level.',
    ),
    workflow: [
      T('Tastatureingaben je Spieler in Lenkung, Beschleunigung oder Bremswirkung umsetzen.', 'Translate each player’s keyboard input into steering, acceleration or deceleration.'),
      T('Positionen aktualisieren, Maskenkollisionen prüfen und bei Zielerreichung einen Punkt vergeben.', 'Update positions, check pixel-mask collisions and award a point when a player reaches the finish.'),
      T('Zum nächsten Level wechseln und am Ende Sieger und optional die Wiederholung anzeigen.', 'Advance to the next level and show the winner and optional replay at the end.'),
    ],
    features: [
      T('Lokaler Zwei-Spieler-Modus mit gemeinsamer Tastatur', 'Local two-player controls on one keyboard'),
      T('Kollisionsmasken für Streckenrand und Ziellinie', 'Pixel masks for the track border and finish line'),
      T('Punktestand und drei Rennlevel', 'Scoring and three race levels'),
      T('Wiedergabe des letzten Levels aus gespeicherten Zuständen', 'Final-level replay from recorded states'),
    ],
    technicalSkills: ['Python', 'Pygame', 'pytest', T('Spielschleifen', 'Game Loops'), T('Zustandsverwaltung', 'State Management'), T('Kollisionserkennung', 'Collision Detection')],
    relevance: T(
      'Das Projekt zeigt Grundlagen der ereignisgesteuerten Programmierung, der 2D-Darstellung und der Trennung von Spiellogik und Darstellung. Die vorhandenen Tests prüfen unter anderem Wertung, Rücksetzen und die Logik geordneter Kontrollpunkte.',
      'The project demonstrates foundations in event-driven programming, 2D rendering and separating game rules from presentation. The included tests cover scoring, resetting and ordered checkpoint logic.',
    ),
  },
};
