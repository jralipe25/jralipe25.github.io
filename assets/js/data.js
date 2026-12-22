/* ==========================================================================
   Dr. John Rey Alipe — Verified Portfolio, Publications & Field Notes Data
   All facts sourced from GitHub (jralipe25), Google Scholar, ResearchGate,
   Semantic Scholar, ProfFolio workspace, and ISUFST official feature (May 2026).
   Zero fabricated metrics or placeholder claims.
   ========================================================================== */

(function () {
  'use strict';

  const PROFILE = {
    name: 'Dr. John Rey Alipe',
    fullName: 'Dr. John Rey Alcances Alipe',
    degree: 'Doctor in Information Technology (Artificial Intelligence)',
    degreeShort: 'DIT (AI)',
    institution: 'Iloilo State University of Fisheries Science and Technology (ISUFST)',
    institutionShort: 'ISUFST',
    college: 'College of Information and Communications Technology (CICT)',
    campus: 'Main Campus–Poblacion Site, Barotac Nuevo, Iloilo, Philippines',
    roles: 'Research Coordinator & BSIT Program Chair',
    email: 'jralipe@isufst.edu.ph',
    github: 'https://github.com/jralipe25',
    scholar: 'https://scholar.google.com/citations?user=Ho2PUt0AAAAJ&hl=en',
    researchgate: 'https://www.researchgate.net/profile/John-Rey-Alipe',
    isufstUrl: 'https://isufst.edu.ph/',
    isufstFeatureUrl: 'https://isufst.edu.ph/beyong-the-hood-and-diploma-the-human-stoories-behind-isufsts-30-new-doctorates/',
    proffolioUrl: 'https://proffolio.app/',
    proffolioPlayUrl: 'https://play.google.com/store/apps/details?id=edu.proffolio.app',
    scholarStats: {
      publications: 7,
      citations: 10,
      hIndex: 2,
      i10Index: 0
    },
    bioText:
      'Dr. John Rey Alcances Alipe holds a Doctor in Information Technology specializing in Artificial Intelligence (ISUFST, 2026 graduating doctorates cohort). He serves as Faculty at the College of Information and Communications Technology, Research Coordinator, and BSIT Program Chair at Iloilo State University of Fisheries Science and Technology (ISUFST), Main Campus–Poblacion Site, Barotac Nuevo, Iloilo. His research spans IoT, machine learning, multi-criteria decision-making, and civic software engineering, with publications in IEEE ICCA 2025, 3rd IEEE AGRETA 2025, WCONF 2024, IJERCSE 2023, and UIJRT 2022. He is the creator of ProfFolio (proffolio.app), an AI-assisted CHED-DBM JC3 (s. 2022) faculty promotion and evidence vault platform.'
  };

  const WORKS = [
    {
      id: 'proffolio',
      category: 'flagship',
      categoryLabel: 'Flagship Platform',
      badge: 'Production · Google Play',
      title: 'ProfFolio',
      subtitle: 'CHED-DBM JC3 (s. 2022) Faculty Reclassification & Evidence Vault',
      year: '2026',
      role: 'Creator & Lead Architect',
      stack: ['Flutter', 'Supabase', 'Gemini AI', 'PDFx', 'Hive'],
      isFlagship: true,
      logoPath: 'assets/proffolio_logo.png',
      diagramId: 'proffolio',
      summary:
        'An offline-first mobile and web ecosystem built for Philippine State Universities and Colleges (SUC) faculty preparing promotion and reclassification dossiers under CHED-DBM Joint Circular No. 3, series of 2022.',
      problem:
        'SUC faculty spend weeks sorting certificates, special orders, travel authorities, and publications across physical folders and spreadsheets while cross-checking complex KRA caps, rank weights, and mandatory attachments under CHED-DBM JC3 (s. 2022).',
      architecture:
        'Combines an offline-first Flutter mobile app (encrypted local Hive storage for low-connectivity campuses) with Supabase PostgreSQL, Storage, and Edge Functions for cloud backup, plus a companion admin web portal and a domain-restricted Gemini advisor ("Lite") with semantic guideline retrieval.',
      highlights: [
        'Event-folder-first Evidence Vault mapping credentials, Special Orders / Travel Authorities, and narratives across KRA I–IV.',
        'Built-in CamScanner-grade document scanner with 8-point corner cropping, magnifying loupe, multi-filter enhancement, OCR extraction, and native PDF thumbnailing.',
        'JC3 scoring engine computing rank-weighted totals across Instructor through University Professor tiers while surfacing unverified lapses before audit submission.',
        'Lite AI Academic Advisor strictly bounded to Philippine SUC promotion and CHED-DBM JC3 rules, backed by semantic guideline embeddings.',
        'Published on Google Play Store (edu.proffolio.app) with public landing site at proffolio.app.'
      ],
      links: [
        { label: 'Visit proffolio.app', url: 'https://proffolio.app/', primary: true },
        { label: 'Google Play Store', url: 'https://play.google.com/store/apps/details?id=edu.proffolio.app', primary: false }
      ],
      relatedPostSlug: 'building-proffolio',
      relatedPaperId: null
    },
    {
      id: 'bac',
      category: 'civic-software',
      categoryLabel: 'Enterprise Civic Software',
      badge: 'Open Source · RA 12009',
      title: 'BAC Management System',
      subtitle: 'Bids & Awards Committee Procurement Platform',
      year: '2026',
      role: 'Author & Systems Architect',
      stack: ['Java 21', 'Vaadin 24', 'Spring Boot 3.2', 'Spring Security 6', 'JPA / Hibernate'],
      isFlagship: false,
      logoPath: null,
      diagramId: 'bac',
      summary:
        'Enterprise procurement workflow platform for Philippine government agencies aligned with Republic Act 12009 (New Government Procurement Act) and its Implementing Rules and Regulations.',
      problem:
        'Public procurement workflows span multiple accountable roles—BAC Chair, Members, Secretariat, Head of Procuring Entity (HOPE), and COA/CSO Observers—requiring strict traceability, immutable audit logs, and transparent bidding records.',
      architecture:
        'Built as a Java 21 / Maven application using Vaadin 24 (Flow) for server-side typed UI, Spring Boot 3.2 with Spring Security 6 role-based access control, Spring Data JPA / Hibernate 6, and database portability from H2 (dev) to PostgreSQL or Oracle (prod).',
      highlights: [
        'Covers the end-to-end cycle: Dashboard, Purchase Requests, Market Scoping, Bidding, Evaluation & Scoring, Contract Award, Digital Sign-offs, and Audit Logs.',
        'Every mutating action invokes AuditService.log() to write immutable audit entries.',
        'SignOffService.sign() captures actor, role, and timestamp in alignment with Section 63 transparency requirements.',
        'BidService.recordBidOpening() ranks technically compliant bidders for LCRB determination per Section 34, with read-only observer views for COA/CSO transparency.'
      ],
      links: [
        { label: 'View on GitHub', url: 'https://github.com/jralipe25/bac-management-system', primary: true }
      ],
      relatedPostSlug: 'bac-management-ra-12009',
      relatedPaperId: null
    },
    {
      id: 'respondph',
      category: 'civic-software',
      categoryLabel: 'Civic Decision-Support',
      badge: 'Open Source · Java 24',
      title: 'RESPONDPH',
      subtitle: 'Beneficiary Identification & Prioritization with NLP and SMS',
      year: '2025',
      role: 'Author & Lead Developer',
      stack: ['Java 24', 'FlatLaf 3.6', 'MySQL 9.3', 'jBCrypt', 'Maven', 'JUnit 5'],
      isFlagship: false,
      logoPath: null,
      diagramId: 'respondph',
      summary:
        'A disaster-response desktop system designed to support objective beneficiary identification, structured household prioritization, cryptographic credential protection, and SMS notification.',
      problem:
        'In disaster-prone Philippine municipalities, manual beneficiary lists can introduce subjectivity and communication delays during relief mobilization and recovery targeting.',
      architecture:
        'Layered Java 24 desktop architecture (com.ionres.respondph) following DAO / Service / Controller / View separation across admin, beneficiary, login, database, exception, and utility modules, styled with FlatLaf 3.6, backed by MySQL 9.3, jBCrypt password hashing, and JUnit 5 tests.',
      highlights: [
        'Modular packages separating administrative management, beneficiary intake/records, authentication, and domain exception handling.',
        'Companion engineering effort aligned with peer-reviewed hybrid clustering research field-validated in Banate, Iloilo (IEEE ICCA 2025).',
        'Integrates cryptography (jBCrypt) for access protection and clean Maven build/test structure.'
      ],
      links: [
        { label: 'View on GitHub', url: 'https://github.com/jralipe25/RESPONDPH', primary: true }
      ],
      relatedPostSlug: 'respondph-ieee-clustering',
      relatedPaperId: 'icca-2025-saw-jenks'
    },
    {
      id: 'flood-monitoring',
      category: 'advised',
      categoryLabel: 'Advised / Collaborative',
      badge: 'IoT & Mobile · Orig. DevDotSudo',
      title: 'Flood Monitoring System',
      subtitle: 'Android & Windows Real-Time Weather and Flood Alert Suite',
      year: '2025',
      role: 'Faculty Adviser / Collaborative Fork',
      stack: ['Flutter', 'Firebase RTDB', 'WeatherAPI', 'Android', 'Windows'],
      isFlagship: false,
      logoPath: null,
      diagramId: 'flood-monitoring',
      summary:
        'Multi-platform disaster-preparedness monitoring suite combining live WeatherAPI conditions, Firebase Realtime Database synchronization, and threshold-based flood alerts across Android and Windows Desktop.',
      problem:
        'Local communities and monitoring desks need accessible, synchronized weather and flood-risk views across both handheld devices and stationary command desktops without heavy infrastructure.',
      architecture:
        'Two companion Flutter codebases (FloodMonitoringAndroidV1 and FloodMonitoringWindowsV1) synchronized via Firebase Realtime Database and fed by live WeatherAPI telemetry. Originating repository maintained by DevDotSudo; featured here as advised/collaborative student IoT work.',
      highlights: [
        'Cross-platform coverage for mobile responders (Android) and desktop monitoring stations (Windows).',
        'Real-time data persistence and alert fan-out via Firebase Realtime Database.',
        'Clearly credited collaborative/advised project originating from DevDotSudo.'
      ],
      links: [
        { label: 'Android Repo', url: 'https://github.com/jralipe25/FloodMonitoringAndroidV1', primary: true },
        { label: 'Windows Repo', url: 'https://github.com/jralipe25/FloodMonitoringWindowsV1', primary: false }
      ],
      relatedPostSlug: 'mentoring-iot-ml-capstones',
      relatedPaperId: null
    },
    {
      id: 'egg-crack-detection',
      category: 'advised',
      categoryLabel: 'Advised / Collaborative',
      badge: 'Computer Vision · Orig. DevDotSudo',
      title: 'Egg Crack Detection System',
      subtitle: 'Desktop Flutter Interface & Python Computer Vision Backend',
      year: '2026',
      role: 'Faculty Adviser / Collaborative Fork',
      stack: ['Flutter', 'Python', 'Computer Vision', 'Windows Desktop'],
      isFlagship: false,
      logoPath: null,
      diagramId: 'egg-crack-detection',
      summary:
        'An agricultural inspection prototype coupling a Flutter Windows desktop frontend with a local Python backend to automate egg-shell crack inspection workflows.',
      problem:
        'Manual visual inspection in small-to-medium poultry operations is slow and error-prone, creating a practical opportunity for accessible desktop vision tooling.',
      architecture:
        'Decoupled local architecture pairing a Flutter Windows UI client (lib/, windows/) with an installable Python vision backend managed via setup and launch scripts (install_backend.bat, run_backend.bat). Originating repository maintained by DevDotSudo; featured here as advised/collaborative ML work.',
      highlights: [
        'Separates desktop presentation (Flutter) from Python image-processing dependencies for maintainable student iteration.',
        'Bridges local agricultural automation needs with applied computer vision research.',
        'Clearly credited collaborative/advised project originating from DevDotSudo.'
      ],
      links: [
        { label: 'View on GitHub', url: 'https://github.com/jralipe25/egg-crack-detection', primary: true }
      ],
      relatedPostSlug: 'mentoring-iot-ml-capstones',
      relatedPaperId: null
    }
  ];

  const PUBLICATIONS = [
    {
      id: 'icca-2025-saw-jenks',
      title: 'A Hybrid Data-Driven Clustering Approach for Beneficiary Prioritization Using Jenks Natural Breaks and Simple Additive Weighting Method',
      authors: 'J. R. A. Alipe, R. G. Lumauag',
      venue: '2025 International Conference on Computer and Applications (ICCA), pp. 1–7',
      year: 2025,
      month: 'December 2025',
      citations: 1,
      category: 'ai-clustering',
      categoryLabel: 'AI & Clustering',
      abstract:
        'This paper proposes a hybrid data-driven framework for beneficiary prioritization in disaster-prone Philippine communities by integrating Simple Additive Weighting (SAW) with Jenks Natural Breaks classification. Multidimensional demographic, socioeconomic, and health indicators—including dependency ratio—were validated via the Fuzzy Delphi Method with 15 domain experts. Field validation in Barangay Talokgangan, Banate, Iloilo across 300 household records achieved a Goodness of Variance Fit (GVF) of 0.801 and a Silhouette score of 0.6126. The method is computationally feasible for municipal-scale datasets (≤10,000 households) and compatible with open-source and GIS workflows.',
      metrics: 'Barangay Talokgangan, Banate, Iloilo · n = 300 households · GVF = 0.801 · Silhouette = 0.6126 · Fuzzy Delphi (15 experts)',
      links: [
        { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=Ho2PUt0AAAAJ&hl=en' },
        { label: 'ResearchGate', url: 'https://www.researchgate.net/profile/John-Rey-Alipe' }
      ],
      bibtex: `@inproceedings{alipe2025hybrid,
  author    = {Alipe, John Rey A. and Lumauag, Ramil G.},
  title     = {A Hybrid Data-Driven Clustering Approach for Beneficiary Prioritization Using Jenks Natural Breaks and Simple Additive Weighting Method},
  booktitle = {2025 International Conference on Computer and Applications (ICCA)},
  pages     = {1--7},
  year      = {2025},
  month     = {December}
}`,
      apa: 'Alipe, J. R. A., & Lumauag, R. G. (2025). A hybrid data-driven clustering approach for beneficiary prioritization using Jenks Natural Breaks and Simple Additive Weighting method. 2025 International Conference on Computer and Applications (ICCA), 1–7.'
    },
    {
      id: 'agreta-2025-topsis',
      title: 'A Data-Driven Framework for Prioritizing Climatevulnerable Farmers Using Topsis and Clustering Algorithms',
      authors: 'J. R. A. Alipe, R. G. Lumauag',
      venue: '3rd 2025 IEEE International Conference on Agrosystem Engineering, Technology & Applications (AGRETA)',
      year: 2025,
      month: 'November 2025',
      citations: 0,
      category: 'ai-clustering',
      categoryLabel: 'AI & Clustering',
      abstract:
        'Climate variability and extreme weather threaten agricultural productivity and rural livelihoods in the Philippines, compounded by inefficient targeting in farmer extension programs. This study introduces a Multi-Criteria Decision-Making (MCDM) framework combining TOPSIS with Jenks Natural Breaks, K-Means, and Hierarchical clustering. Evaluated across 250 rice-farming households in 18 barangays of Banate, Iloilo, results demonstrated full agreement between Jenks and K-Means (ARI = 1.0000) versus moderate agreement with Hierarchical clustering (ARI = 0.7466), producing transparent high, medium, and low priority tiers for climate adaptation services.',
      metrics: '18 barangays, Banate, Iloilo · n = 250 rice-farming households · Jenks vs. K-Means ARI = 1.0000 · Hierarchical ARI = 0.7466',
      links: [
        { label: 'Semantic Scholar', url: 'https://www.semanticscholar.org/paper/A-Data-Driven-Framework-for-Prioritizing-Farmers-Alipe-Lumauag/b760720e5bb82ce55ec7128b277ab2b216ad0102' },
        { label: 'ResearchGate', url: 'https://www.researchgate.net/publication/403863174_A_Data-Driven_Framework_for_Prioritizing_Climatevulnerable_Farmers_Using_Topsis_and_Clustering_Algorithms' }
      ],
      bibtex: `@inproceedings{alipe2025climate,
  author    = {Alipe, John Rey A. and Lumauag, Ramil G.},
  title     = {A Data-Driven Framework for Prioritizing Climatevulnerable Farmers Using Topsis and Clustering Algorithms},
  booktitle = {3rd 2025 IEEE International Conference on Agrosystem Engineering, Technology & Applications (AGRETA)},
  year      = {2025},
  month     = {November}
}`,
      apa: 'Alipe, J. R. A., & Lumauag, R. G. (2025). A data-driven framework for prioritizing climatevulnerable farmers using TOPSIS and clustering algorithms. 3rd 2025 IEEE International Conference on Agrosystem Engineering, Technology & Applications (AGRETA).'
    },
    {
      id: 'wconf-2024-papaya',
      title: 'Classification of Red Lady Papaya and Native Papaya Sweetness Using CNN Method',
      authors: 'R. A. Alibagon, J. R. A. Alipe, A. C. Almarza, P. D. Cerna',
      venue: '2024 2nd World Conference on Communication & Computing (WCONF), pp. 1–6',
      year: 2024,
      month: 'July 2024',
      citations: 1,
      category: 'vision-ml',
      categoryLabel: 'Vision & ML',
      abstract:
        'Applied convolutional neural network (CNN) image classification to evaluate and classify sweetness characteristics across Red Lady papaya and native papaya varieties, supporting non-destructive post-harvest agricultural quality assessment.',
      metrics: 'Multi-institutional collaboration (ISAT U, ISUFST, Haramaya University) · WCONF 2024',
      links: [
        { label: 'ResearchGate', url: 'https://www.researchgate.net/publication/384643743_Classification_of_Red_Lady_Papaya_and_Native_Papaya_Sweetness_Using_CNN_Method' },
        { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=Ho2PUt0AAAAJ&hl=en' }
      ],
      bibtex: `@inproceedings{alibagon2024papaya,
  author    = {Alibagon, Rowena A. and Alipe, John Rey A. and Almarza, Angie C. and Cerna, Patrick D.},
  title     = {Classification of Red Lady Papaya and Native Papaya Sweetness Using CNN Method},
  booktitle = {2024 2nd World Conference on Communication & Computing (WCONF)},
  pages     = {1--6},
  year      = {2024},
  month     = {July}
}`,
      apa: 'Alibagon, R. A., Alipe, J. R. A., Almarza, A. C., & Cerna, P. D. (2024). Classification of Red Lady papaya and native papaya sweetness using CNN method. 2024 2nd World Conference on Communication & Computing (WCONF), 1–6.'
    },
    {
      id: 'ijercse-2023-memo',
      title: 'Paperless Digital Memorandum Distribution with Short Messaging Service (SMS) Notification',
      authors: 'A. C. Almarza, J. R. A. Alipe, K. J. B. Espina',
      venue: 'International Journal of Engineering Research in Computer Science and Engineering (IJERCSE)',
      year: 2023,
      month: '2023',
      citations: 0,
      category: 'civic-systems',
      categoryLabel: 'Civic Systems',
      abstract:
        'Designed and implemented a paperless institutional memorandum distribution system paired with SMS notifications to improve document delivery speed, acknowledgement reliability, and resource sustainability in higher education administration.',
      metrics: 'Institutional workflow digitization · SMS notification channel · ISUFST collaboration',
      links: [
        { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=Ho2PUt0AAAAJ&hl=en' }
      ],
      bibtex: `@article{almarza2023paperless,
  author  = {Almarza, Angie C. and Alipe, John Rey A. and Espina, Kenth Joshua B.},
  title   = {Paperless Digital Memorandum Distribution with Short Messaging Service (SMS) Notification},
  journal = {IJERCSE},
  year    = {2023}
}`,
      apa: 'Almarza, A. C., Alipe, J. R. A., & Espina, K. J. B. (2023). Paperless digital memorandum distribution with Short Messaging Service (SMS) notification. IJERCSE.'
    },
    {
      id: 'uijrt-2022-pechay',
      title: 'Performance and Growth of Pechay Using Fermented Plant Juice',
      authors: 'R. A. Diamante, N. A. Banca, A. C. Almarza, K. J. B. Espina, J. R. A. Alipe',
      venue: 'United International Journal for Research & Technology (UIJRT), Vol. 4',
      year: 2022,
      month: '2022',
      citations: 6,
      category: 'agritech',
      categoryLabel: 'AgriTech & Applied',
      abstract:
        'Experimental agricultural study evaluating the growth response and yield performance of pechay cultivated with fermented plant juice amendments as a sustainable, locally accessible organic input.',
      metrics: 'Most-cited Google Scholar paper (6 citations) · UIJRT Vol. 4',
      links: [
        { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=Ho2PUt0AAAAJ&hl=en' }
      ],
      bibtex: `@article{diamante2022pechay,
  author  = {Diamante, R. A. and Banca, Noel A. and Almarza, Angie C. and Espina, Kenth Joshua B. and Alipe, John Rey A.},
  title   = {Performance and Growth of Pechay Using Fermented Plant Juice},
  journal = {United International Journal for Research & Technology},
  volume  = {4},
  year    = {2022}
}`,
      apa: 'Diamante, R. A., Banca, N. A., Almarza, A. C., Espina, K. J. B., & Alipe, J. R. A. (2022). Performance and growth of pechay using fermented plant juice. United International Journal for Research & Technology, 4.'
    },
    {
      id: 'uijrt-2022-chilli',
      title: 'Chilli Extracts Used as Rice Bugs Insecticide',
      authors: 'R. A. Diamante, N. A. Banca, L. A. Dula-ogon, J. R. A. Alipe',
      venue: 'United International Journal for Research & Technology (UIJRT), Vol. 4(1), pp. 1–3',
      year: 2022,
      month: '2022',
      citations: 2,
      category: 'agritech',
      categoryLabel: 'AgriTech & Applied',
      abstract:
        'Assessed the efficacy of organic chilli-based extracts as an alternative bio-insecticide targeting rice bugs, supporting low-cost sustainable crop protection for smallholder rice farmers.',
      metrics: 'UIJRT Vol. 4(1), pp. 1–3 · 2 citations',
      links: [
        { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=Ho2PUt0AAAAJ&hl=en' }
      ],
      bibtex: `@article{diamante2022chilli,
  author  = {Diamante, R. A. and Banca, Noel A. and Dula-ogon, Liezl A. and Alipe, John Rey A.},
  title   = {Chilli Extracts Used as Rice Bugs Insecticide},
  journal = {United International Journal for Research & Technology},
  volume  = {4},
  number  = {1},
  pages   = {1--3},
  year    = {2022}
}`,
      apa: 'Diamante, R. A., Banca, N. A., Dula-ogon, L. A., & Alipe, J. R. A. (2022). Chilli extracts used as rice bugs insecticide. United International Journal for Research & Technology, 4(1), 1–3.'
    },
    {
      id: 'scholar-bougainvillea',
      title: 'Different Growing Media Used in Bougainvillea',
      authors: 'R. A. Diamante, N. A. Banca, J. R. A. Alipe, E. B. Tormon',
      venue: 'Applied Agricultural Research (Google Scholar indexed record)',
      year: null,
      month: 'Archival',
      citations: 0,
      category: 'agritech',
      categoryLabel: 'AgriTech & Applied',
      abstract:
        'Comparative horticultural study examining growth outcomes of Bougainvillea propagation across distinct growing media compositions. Listed directly from the verified Google Scholar publication record.',
      metrics: 'Google Scholar indexed record · Year not listed on Scholar',
      links: [
        { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=Ho2PUt0AAAAJ&hl=en' }
      ],
      bibtex: `@misc{diamante_bougainvillea,
  author = {Diamante, R. A. and Banca, Noel A. and Alipe, John Rey A. and Tormon, E. B.},
  title  = {Different Growing Media Used in Bougainvillea},
  note   = {Google Scholar profile record, publication year unlisted}
}`,
      apa: 'Diamante, R. A., Banca, N. A., Alipe, J. R. A., & Tormon, E. B. (n.d.). Different growing media used in Bougainvillea. Google Scholar indexed record.'
    }
  ];

  const POSTS = [
    {
      slug: 'building-proffolio',
      title: 'Building ProfFolio: Designing an AI-Assisted CHED-DBM JC3 Platform for Philippine SUC Faculty',
      date: '2026-11-18',
      dateDisplay: 'Nov 2026',
      readTime: '7 min read',
      category: 'Software Architecture',
      excerpt:
        'How offline-first Flutter architecture, deterministic JC3 scoring rules, native PDF rendering, and a strictly bounded Gemini advisor come together for SUC faculty promotion workflows.',
      relatedWork: 'ProfFolio'
    },
    {
      slug: 'doctorate-leadership-isufst',
      title: 'Balancing a Doctorate in AI, Program Leadership & Shipping Production Software at ISUFST',
      date: '2026-09-12',
      dateDisplay: 'Sep 2026',
      readTime: '6 min read',
      category: 'Academic Leadership',
      excerpt:
        'Reflections on completing a Doctor in Information Technology (AI) alongside serving as Research Coordinator and BSIT Program Chair at ISUFST Main Campus–Poblacion Site.',
      relatedWork: 'Academic Journey'
    },
    {
      slug: 'bac-management-ra-12009',
      title: 'Digitizing RA 12009 Public Procurement: Architecture Notes on the BAC Management System',
      date: '2026-08-22',
      dateDisplay: 'Aug 2026',
      readTime: '6 min read',
      category: 'Software Architecture',
      excerpt:
        'Designing immutable audit trails, digital sign-offs (Section 63), LCRB bidder ranking (Section 34), and read-only COA/CSO observer access using Vaadin 24 and Spring Boot 3.2.',
      relatedWork: 'BAC Management System'
    },
    {
      slug: 'mentoring-iot-ml-capstones',
      title: 'Mentoring Student IoT & Machine Learning Capstones: Flood Monitoring & Egg Crack Detection',
      date: '2026-08-10',
      dateDisplay: 'Aug 2026',
      readTime: '5 min read',
      category: 'Mentorship',
      excerpt:
        'Lessons from advising multi-platform Flutter, Firebase, WeatherAPI, and Python computer vision capstones rooted in practical local resilience and agricultural inspection needs.',
      relatedWork: 'Advised IoT/ML Works'
    },
    {
      slug: 'respondph-ieee-clustering',
      title: 'From Research to Civic Code: Hybrid Clustering, NLP & SMS Prioritization in RESPONDPH and IEEE 2025',
      date: '2025-12-15',
      dateDisplay: 'Dec 2025',
      readTime: '8 min read',
      category: 'AI & Research',
      excerpt:
        'Translating Fuzzy Delphi–validated SAW, TOPSIS, and Jenks Natural Breaks field research from Banate, Iloilo into reproducible Java decision-support software.',
      relatedWork: 'RESPONDPH · IEEE ICCA/AGRETA 2025'
    }
  ];

  /* Crisp, theme-reactive inline SVG architectural schematics (zero hardcoded dark/light) */
  function getDiagramSvg(id) {
    const common = 'class="work-diagram-svg" viewBox="0 0 460 190" role="img"';
    const fontMono = "font-family='JetBrains Mono, monospace'";
    const fontSerif = "font-family='Newsreader, Georgia, serif'";

    switch (id) {
      case 'proffolio':
        return `<svg ${common} aria-label="ProfFolio offline-first Flutter, Supabase, and Gemini AI architecture schematic">
          <rect x="0" y="0" width="460" height="190" rx="6" fill="var(--svg-bg)"/>
          <!-- Client Layer -->
          <rect x="18" y="26" width="128" height="138" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke-accent)" stroke-width="1.2"/>
          <text x="82" y="47" text-anchor="middle" ${fontMono} font-size="9" font-weight="600" fill="var(--gold)" letter-spacing="1">FLUTTER CLIENT</text>
          <line x1="30" y1="56" x2="134" y2="56" stroke="var(--svg-stroke)" stroke-width="0.8"/>
          <rect x="30" y="66" width="104" height="24" rx="3" fill="var(--svg-accent-fill)" stroke="var(--svg-stroke)" stroke-width="0.8"/>
          <text x="82" y="81.5" text-anchor="middle" ${fontMono} font-size="8.5" fill="var(--ink)">Scanner &amp; PDFx</text>
          <rect x="30" y="98" width="104" height="24" rx="3" fill="var(--svg-accent-fill)" stroke="var(--svg-stroke)" stroke-width="0.8"/>
          <text x="82" y="113.5" text-anchor="middle" ${fontMono} font-size="8.5" fill="var(--ink)">JC3 Scoring Engine</text>
          <rect x="30" y="130" width="104" height="24" rx="3" fill="var(--svg-gold-fill)" stroke="var(--svg-stroke-gold)" stroke-width="0.8"/>
          <text x="82" y="145.5" text-anchor="middle" ${fontMono} font-size="8.5" fill="var(--ink)">Encrypted Hive</text>

          <!-- Sync arrows -->
          <line x1="146" y1="95" x2="174" y2="95" stroke="var(--svg-stroke-gold)" stroke-width="1.4" stroke-dasharray="3 2"/>
          <polygon points="174,95 168,91.5 168,98.5" fill="var(--svg-stroke-gold)"/>
          <text x="160" y="86" text-anchor="middle" ${fontMono} font-size="7" fill="var(--ink-muted)">SYNC</text>

          <!-- Supabase Core -->
          <rect x="176" y="26" width="128" height="138" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.2"/>
          <text x="240" y="47" text-anchor="middle" ${fontMono} font-size="9" font-weight="600" fill="var(--gold)" letter-spacing="1">SUPABASE</text>
          <line x1="188" y1="56" x2="292" y2="56" stroke="var(--svg-stroke)" stroke-width="0.8"/>
          <rect x="188" y="66" width="104" height="24" rx="3" fill="var(--svg-node-alt)" stroke="var(--svg-stroke)" stroke-width="0.8"/>
          <text x="240" y="81.5" text-anchor="middle" ${fontMono} font-size="8.5" fill="var(--ink)">PostgreSQL + RLS</text>
          <rect x="188" y="98" width="104" height="24" rx="3" fill="var(--svg-node-alt)" stroke="var(--svg-stroke)" stroke-width="0.8"/>
          <text x="240" y="113.5" text-anchor="middle" ${fontMono} font-size="8.5" fill="var(--ink)">Cloud Vault Files</text>
          <rect x="188" y="130" width="104" height="24" rx="3" fill="var(--svg-node-alt)" stroke="var(--svg-stroke)" stroke-width="0.8"/>
          <text x="240" y="145.5" text-anchor="middle" ${fontMono} font-size="8.5" fill="var(--ink)">Edge Functions</text>

          <!-- Arrow to AI -->
          <line x1="304" y1="95" x2="332" y2="95" stroke="var(--svg-stroke-accent)" stroke-width="1.4"/>
          <polygon points="332,95 326,91.5 326,98.5" fill="var(--svg-stroke-accent)"/>

          <!-- AI Advisor -->
          <rect x="334" y="40" width="108" height="110" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke-gold)" stroke-width="1.2"/>
          <text x="388" y="61" text-anchor="middle" ${fontMono} font-size="9" font-weight="600" fill="var(--gold)" letter-spacing="1">LITE AI</text>
          <line x1="346" y1="70" x2="430" y2="70" stroke="var(--svg-stroke)" stroke-width="0.8"/>
          <text x="388" y="92" text-anchor="middle" ${fontSerif} font-size="11.5" fill="var(--ink)">Gemini Flash</text>
          <text x="388" y="109" text-anchor="middle" ${fontMono} font-size="7.8" fill="var(--ink-muted)">JC3 Policy RAG</text>
          <rect x="348" y="120" width="80" height="19" rx="3" fill="var(--svg-gold-fill)" stroke="var(--svg-stroke-gold)" stroke-width="0.7"/>
          <text x="388" y="132.5" text-anchor="middle" ${fontMono} font-size="7.2" fill="var(--ink)">Audit-Bounded</text>
        </svg>`;

      case 'bac':
        return `<svg ${common} aria-label="BAC Management System RA 12009 procurement workflow schematic">
          <rect x="0" y="0" width="460" height="190" rx="6" fill="var(--svg-bg)"/>
          <text x="230" y="25" text-anchor="middle" ${fontMono} font-size="8.5" font-weight="600" fill="var(--gold)" letter-spacing="1.2">RA 12009 PROCUREMENT PIPELINE · VAADIN 24 &amp; SPRING BOOT 3.2</text>

          <!-- Pipeline Row -->
          <rect x="18" y="44" width="76" height="48" rx="4" fill="var(--svg-node)" stroke="var(--svg-stroke-accent)" stroke-width="1"/>
          <text x="56" y="65" text-anchor="middle" ${fontMono} font-size="7.8" font-weight="600" fill="var(--ink)">Purchase</text>
          <text x="56" y="78" text-anchor="middle" ${fontMono} font-size="7.8" fill="var(--ink-muted)">Request</text>

          <line x1="94" y1="68" x2="106" y2="68" stroke="var(--svg-stroke-gold)" stroke-width="1.2"/>
          <rect x="106" y="44" width="76" height="48" rx="4" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1"/>
          <text x="144" y="65" text-anchor="middle" ${fontMono} font-size="7.8" font-weight="600" fill="var(--ink)">Market</text>
          <text x="144" y="78" text-anchor="middle" ${fontMono} font-size="7.8" fill="var(--ink-muted)">Scoping</text>

          <line x1="182" y1="68" x2="194" y2="68" stroke="var(--svg-stroke-gold)" stroke-width="1.2"/>
          <rect x="194" y="44" width="76" height="48" rx="4" fill="var(--svg-accent-fill)" stroke="var(--svg-stroke-accent)" stroke-width="1.1"/>
          <text x="232" y="65" text-anchor="middle" ${fontMono} font-size="7.8" font-weight="600" fill="var(--ink)">Bidding</text>
          <text x="232" y="78" text-anchor="middle" ${fontMono} font-size="7.2" fill="var(--ink-muted)">LCRB · §34</text>

          <line x1="270" y1="68" x2="282" y2="68" stroke="var(--svg-stroke-gold)" stroke-width="1.2"/>
          <rect x="282" y="44" width="76" height="48" rx="4" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1"/>
          <text x="320" y="65" text-anchor="middle" ${fontMono} font-size="7.8" font-weight="600" fill="var(--ink)">Contract</text>
          <text x="320" y="78" text-anchor="middle" ${fontMono} font-size="7.8" fill="var(--ink-muted)">Award</text>

          <line x1="358" y1="68" x2="370" y2="68" stroke="var(--svg-stroke-gold)" stroke-width="1.2"/>
          <rect x="370" y="44" width="72" height="48" rx="4" fill="var(--svg-gold-fill)" stroke="var(--svg-stroke-gold)" stroke-width="1"/>
          <text x="406" y="65" text-anchor="middle" ${fontMono} font-size="7.8" font-weight="600" fill="var(--ink)">Sign-Off</text>
          <text x="406" y="78" text-anchor="middle" ${fontMono} font-size="7.2" fill="var(--ink-muted)">§63 Stamp</text>

          <!-- Cross-cutting Governance Bar -->
          <rect x="18" y="114" width="206" height="54" rx="4" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1"/>
          <text x="121" y="135" text-anchor="middle" ${fontMono} font-size="8.2" font-weight="600" fill="var(--gold)">IMMUTABLE AUDIT LOG</text>
          <text x="121" y="152" text-anchor="middle" ${fontMono} font-size="7.6" fill="var(--ink-muted)">AuditService.log() · COA / CSO Read-Only</text>

          <rect x="236" y="114" width="206" height="54" rx="4" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1"/>
          <text x="339" y="135" text-anchor="middle" ${fontMono} font-size="8.2" font-weight="600" fill="var(--gold)">SECURITY &amp; PERSISTENCE</text>
          <text x="339" y="152" text-anchor="middle" ${fontMono} font-size="7.6" fill="var(--ink-muted)">Spring Security 6 · JPA / PostgreSQL / Oracle</text>
        </svg>`;

      case 'respondph':
        return `<svg ${common} aria-label="RESPONDPH NLP, hybrid clustering, and SMS notification architecture schematic">
          <rect x="0" y="0" width="460" height="190" rx="6" fill="var(--svg-bg)"/>
          <text x="230" y="25" text-anchor="middle" ${fontMono} font-size="8.5" font-weight="600" fill="var(--gold)" letter-spacing="1.2">RESPONDPH · BENEFICIARY PRIORITIZATION ARCHITECTURE</text>

          <rect x="20" y="48" width="118" height="104" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.1"/>
          <text x="79" y="70" text-anchor="middle" ${fontMono} font-size="8.2" font-weight="600" fill="var(--gold)">HOUSEHOLD DATA</text>
          <line x1="32" y1="79" x2="126" y2="79" stroke="var(--svg-stroke)" stroke-width="0.8"/>
          <text x="79" y="99" text-anchor="middle" ${fontMono} font-size="7.8" fill="var(--ink)">FlatLaf 3.6 UI</text>
          <text x="79" y="117" text-anchor="middle" ${fontMono} font-size="7.8" fill="var(--ink-muted)">jBCrypt Auth</text>
          <text x="79" y="135" text-anchor="middle" ${fontMono} font-size="7.8" fill="var(--ink-muted)">MySQL 9.3 DAO</text>

          <line x1="138" y1="100" x2="168" y2="100" stroke="var(--svg-stroke-accent)" stroke-width="1.4"/>
          <polygon points="168,100 162,96.5 162,103.5" fill="var(--svg-stroke-accent)"/>

          <rect x="170" y="42" width="128" height="116" rx="5" fill="var(--svg-gold-fill)" stroke="var(--svg-stroke-gold)" stroke-width="1.2"/>
          <text x="234" y="65" text-anchor="middle" ${fontMono} font-size="8.2" font-weight="600" fill="var(--gold)">SCORING MODEL</text>
          <line x1="184" y1="74" x2="284" y2="74" stroke="var(--svg-stroke-gold)" stroke-width="0.8"/>
          <text x="234" y="96" text-anchor="middle" ${fontSerif} font-size="11.5" fill="var(--ink)">NLP + MCDM</text>
          <text x="234" y="116" text-anchor="middle" ${fontMono} font-size="7.6" fill="var(--ink-secondary)">SAW · TOPSIS</text>
          <text x="234" y="132" text-anchor="middle" ${fontMono} font-size="7.6" fill="var(--ink-secondary)">Jenks Natural Breaks</text>
          <text x="234" y="148" text-anchor="middle" ${fontMono} font-size="7" fill="var(--ink-muted)">Priority Clusters</text>

          <line x1="298" y1="100" x2="328" y2="100" stroke="var(--svg-stroke-accent)" stroke-width="1.4"/>
          <polygon points="328,100 322,96.5 322,103.5" fill="var(--svg-stroke-accent)"/>

          <rect x="330" y="48" width="110" height="104" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke-accent)" stroke-width="1.1"/>
          <text x="385" y="70" text-anchor="middle" ${fontMono} font-size="8.2" font-weight="600" fill="var(--gold)">OUTREACH</text>
          <line x1="342" y1="79" x2="428" y2="79" stroke="var(--svg-stroke)" stroke-width="0.8"/>
          <text x="385" y="102" text-anchor="middle" ${fontMono} font-size="8" fill="var(--ink)">SMS Alerts</text>
          <text x="385" y="121" text-anchor="middle" ${fontMono} font-size="7.5" fill="var(--ink-muted)">High / Med / Low</text>
          <text x="385" y="138" text-anchor="middle" ${fontMono} font-size="7.5" fill="var(--ink-muted)">Tier Reports</text>

          <text x="230" y="177" text-anchor="middle" ${fontMono} font-size="7.2" fill="var(--ink-muted)">Companion Research: IEEE ICCA 2025 · Banate, Iloilo (n = 300, GVF = 0.801)</text>
        </svg>`;

      case 'flood-monitoring':
        return `<svg ${common} aria-label="Flood Monitoring System WeatherAPI, Firebase RTDB, Android, and Windows schematic">
          <rect x="0" y="0" width="460" height="190" rx="6" fill="var(--svg-bg)"/>
          <text x="230" y="25" text-anchor="middle" ${fontMono} font-size="8.3" font-weight="600" fill="var(--gold)" letter-spacing="1.1">REAL-TIME FLOOD MONITORING · ADVISED / COLLABORATIVE</text>

          <rect x="24" y="66" width="110" height="62" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.1"/>
          <text x="79" y="92" text-anchor="middle" ${fontMono} font-size="8.5" font-weight="600" fill="var(--ink)">WeatherAPI</text>
          <text x="79" y="110" text-anchor="middle" ${fontMono} font-size="7.5" fill="var(--ink-muted)">Live Feeds &amp; Sensors</text>

          <line x1="134" y1="97" x2="168" y2="97" stroke="var(--svg-stroke-gold)" stroke-width="1.4"/>
          <polygon points="168,97 162,93.5 162,100.5" fill="var(--svg-stroke-gold)"/>

          <rect x="170" y="54" width="120" height="86" rx="5" fill="var(--svg-accent-fill)" stroke="var(--svg-stroke-accent)" stroke-width="1.2"/>
          <text x="230" y="84" text-anchor="middle" ${fontMono} font-size="8.5" font-weight="600" fill="var(--gold)">FIREBASE RTDB</text>
          <text x="230" y="103" text-anchor="middle" ${fontMono} font-size="7.8" fill="var(--ink)">Live State Sync</text>
          <text x="230" y="121" text-anchor="middle" ${fontMono} font-size="7.5" fill="var(--ink-muted)">Flood Risk Alerts</text>

          <line x1="290" y1="80" x2="328" y2="68" stroke="var(--svg-stroke-accent)" stroke-width="1.3"/>
          <line x1="290" y1="114" x2="328" y2="126" stroke="var(--svg-stroke-accent)" stroke-width="1.3"/>

          <rect x="330" y="42" width="106" height="48" rx="4" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1"/>
          <text x="383" y="64" text-anchor="middle" ${fontMono} font-size="8" font-weight="600" fill="var(--ink)">Android App</text>
          <text x="383" y="79" text-anchor="middle" ${fontMono} font-size="7.2" fill="var(--ink-muted)">Flutter Mobile</text>

          <rect x="330" y="104" width="106" height="48" rx="4" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1"/>
          <text x="383" y="126" text-anchor="middle" ${fontMono} font-size="8" font-weight="600" fill="var(--ink)">Windows App</text>
          <text x="383" y="141" text-anchor="middle" ${fontMono} font-size="7.2" fill="var(--ink-muted)">Flutter Desktop</text>
        </svg>`;

      case 'egg-crack-detection':
        return `<svg ${common} aria-label="Egg Crack Detection Flutter desktop and Python computer vision backend schematic">
          <rect x="0" y="0" width="460" height="190" rx="6" fill="var(--svg-bg)"/>
          <text x="230" y="25" text-anchor="middle" ${fontMono} font-size="8.3" font-weight="600" fill="var(--gold)" letter-spacing="1.1">EGG CRACK DETECTION · ADVISED / COLLABORATIVE</text>

          <rect x="26" y="54" width="132" height="88" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke-accent)" stroke-width="1.2"/>
          <text x="92" y="80" text-anchor="middle" ${fontMono} font-size="8.4" font-weight="600" fill="var(--gold)">FLUTTER DESKTOP</text>
          <line x1="40" y1="90" x2="144" y2="90" stroke="var(--svg-stroke)" stroke-width="0.8"/>
          <text x="92" y="110" text-anchor="middle" ${fontMono} font-size="7.8" fill="var(--ink)">Windows Operator UI</text>
          <text x="92" y="127" text-anchor="middle" ${fontMono} font-size="7.4" fill="var(--ink-muted)">lib/ &amp; windows/</text>

          <line x1="158" y1="98" x2="202" y2="98" stroke="var(--svg-stroke-gold)" stroke-width="1.4" stroke-dasharray="4 3"/>
          <polygon points="202,98 196,94.5 196,101.5" fill="var(--svg-stroke-gold)"/>
          <text x="180" y="89" text-anchor="middle" ${fontMono} font-size="7" fill="var(--ink-muted)">LOCAL</text>

          <rect x="204" y="54" width="122" height="88" rx="5" fill="var(--svg-gold-fill)" stroke="var(--svg-stroke-gold)" stroke-width="1.2"/>
          <text x="265" y="80" text-anchor="middle" ${fontMono} font-size="8.4" font-weight="600" fill="var(--gold)">PYTHON BACKEND</text>
          <line x1="218" y1="90" x2="312" y2="90" stroke="var(--svg-stroke-gold)" stroke-width="0.8"/>
          <text x="265" y="110" text-anchor="middle" ${fontMono} font-size="7.8" fill="var(--ink)">Image Inspection</text>
          <text x="265" y="127" text-anchor="middle" ${fontMono} font-size="7.4" fill="var(--ink-muted)">backend/ venv</text>

          <line x1="326" y1="98" x2="354" y2="98" stroke="var(--svg-stroke-accent)" stroke-width="1.4"/>
          <polygon points="354,98 348,94.5 348,101.5" fill="var(--svg-stroke-accent)"/>

          <rect x="356" y="66" width="82" height="64" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.1"/>
          <text x="397" y="94" text-anchor="middle" ${fontMono} font-size="8.1" font-weight="600" fill="var(--ink)">Shell Status</text>
          <text x="397" y="112" text-anchor="middle" ${fontMono} font-size="7.2" fill="var(--ink-muted)">Intact / Cracked</text>
        </svg>`;

      default:
        return '';
    }
  }

  window.SITE_DATA = {
    PROFILE,
    WORKS,
    PUBLICATIONS,
    POSTS,
    getDiagramSvg
  };
})();
