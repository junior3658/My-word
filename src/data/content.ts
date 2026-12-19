import themes from './project-themes.json'

export const contact = {
  email: 'juniorngwej3@gmail.com',
  github: 'https://github.com/Junior3658',
  linkedin: '',
}

export interface Chapter {
  id: string
  title: string
  eyebrow: string
  blurb: string
  tint: string
}

export const chapters: Chapter[] = [
  { id: 'profil', title: 'À propos', eyebrow: '01 / PROFIL', blurb: 'Mon parcours, ma manière de penser et ce qui me pousse à construire.', tint: '#26384d' },
  { id: 'competences', title: 'Expertise', eyebrow: '02 / COMPÉTENCES', blurb: 'Les outils que je mobilise, les domaines que j’approfondis.', tint: '#35485d' },
  { id: 'experience', title: 'Expérience', eyebrow: '03 / TERRAIN', blurb: 'Mes premières expériences professionnelles et académiques.', tint: '#26384d' },
  { id: 'projets', title: 'Projets', eyebrow: '04 / LABORATOIRE', blurb: 'Des problèmes concrets transformés en produits et prototypes.', tint: '#35485d' },
  { id: 'vision', title: 'Vision', eyebrow: '05 / CAP', blurb: 'Relier le logiciel, l’intelligence artificielle et le monde physique.', tint: '#26384d' },
  { id: 'contact', title: 'Contact', eyebrow: '06 / CONNEXION', blurb: 'Une idée, une collaboration ou une opportunité ? Échangeons.', tint: '#35485d' },
]

export const skills = [
  { level: 'Développement logiciel', note: 'Technologies utilisées dans mes projets', items: ['Python', 'JavaScript', 'PHP', 'Java', 'HTML', 'CSS', 'Flask', 'Django', 'Laravel', 'Tailwind CSS', 'SQLite', 'SQL', 'Git', 'GitHub'] },
  { level: 'Intelligence artificielle', note: 'Pratique et expérimentations', items: ['Machine Learning', 'Scikit-learn', 'MLPClassifier', 'Computer Vision', 'YOLO', 'SAHI', 'Gemini API'] },
  { level: 'En apprentissage', note: 'Axes de progression actuels', items: ['FastAPI', 'PostgreSQL', 'Docker', 'MLOps', 'CI/CD', 'Deep Learning', 'C / C++'] },
  { level: 'Domaines à explorer', note: 'Centres d’intérêt techniques', items: ['Arduino', 'ESP32', 'ROS', 'Edge AI', 'Robotique', 'Systèmes embarqués'] },
]

export const experiences = [
  {
    org: 'Connexe Africa',
    role: 'Stagiaire',
    period: 'Deux années consécutives',
    description: 'Deux années consécutives de stage. Les missions détaillées pourront être ajoutées à partir de ton expérience exacte.',
    details: ['Missions précises à documenter'],
  },
  {
    org: 'Université Protestante de Lubumbashi',
    role: 'Service informatique',
    period: 'Une année',
    description: 'Une année au sein du service informatique de l’UPL. Les responsabilités détaillées restent à documenter.',
    details: ['Responsabilités précises à documenter'],
  },
]

export const vision = [
  { number: '01', title: 'Software Engineering', text: 'Concevoir des applications robustes, structurées, sécurisées et faciles à faire évoluer.' },
  { number: '02', title: 'Artificial Intelligence', text: 'Comprendre les mathématiques, les données et les algorithmes derrière les modèles intelligents.' },
  { number: '03', title: 'MLOps & Cloud', text: 'Passer du prototype à un système reproductible, observable et déployable.' },
  { number: '04', title: 'Robotics & Embedded', text: 'Connecter le calcul intelligent aux capteurs, aux actionneurs et aux contraintes physiques.' },
]

export interface ProjectTheme { bg: string; fg: string; accent: string; overlay: string }

export interface Project {
  slug: string
  name: string
  category: string
  status: string
  mode: 'Équipe' | 'Individuel' | 'À préciser'
  summary: string
  problem: string
  approach: string
  features: { label: string; state: 'Réalisé' | 'En cours' | 'Envisagé' | 'Expérimental' }[]
  stack: string[]
  contribution: string
  learning: string
  image?: string
  number: string
  theme: ProjectTheme
}

export const projects: Project[] = [
  {
    number: '01', slug: 'orient-plus', name: "Orient’Plus", category: 'EDTECH / MACHINE LEARNING', status: 'Développé et expérimenté', mode: 'À préciser',
    theme: themes.orientPlus,
    summary: 'Une plateforme d’orientation universitaire qui aide les nouveaux diplômés à explorer une filière adaptée à leur profil, dans le contexte des sept facultés de l’UPL.',
    problem: 'Le choix d’une filière universitaire est une décision importante. Orient’Plus cherche à structurer cette réflexion en exploitant les informations fournies par l’étudiant.',
    approach: 'Développement d’une application web avec Flask et intégration d’un modèle de classification Scikit-learn basé sur MLPClassifier.',
    features: [
      { label: 'Collecte des informations de l’étudiant', state: 'Réalisé' },
      { label: 'Intégration du modèle de classification', state: 'Réalisé' },
      { label: 'Présentation des résultats d’orientation', state: 'Réalisé' },
    ],
    stack: ['Python', 'Flask', 'SQLite', 'Scikit-learn', 'MLPClassifier', 'Tailwind CSS'],
    contribution: 'Développement backend, gestion des données et intégration du modèle de Machine Learning.',
    learning: 'Relier un modèle de classification à une application web et réfléchir à la qualité des données utilisées pour l’orientation.',
  },
  {
    number: '02', slug: 'snipr-rdc', name: 'SNIPR RDC', category: 'IA / GÉOSPATIAL / PRÉVENTION', status: 'En développement', mode: 'Équipe',
    theme: themes.snipr,
    summary: 'Un système d’aide à l’identification et à la prévention des risques environnementaux et humanitaires en République démocratique du Congo.',
    problem: 'Les informations sur les risques peuvent être dispersées. Le projet vise à les organiser pour faciliter l’analyse des zones exposées et la prise de décision.',
    approach: 'Conception d’un système articulant backend, données de risque, visualisation géographique et briques prédictives. Le projet est développé en équipe de trois personnes.',
    features: [
      { label: 'Socle backend', state: 'En cours' },
      { label: 'Cartographie des zones à risque', state: 'Envisagé' },
      { label: 'Tableaux de bord et analyse prédictive', state: 'Envisagé' },
    ],
    stack: ['Python', 'Backend API', 'Machine Learning', 'Données géospatiales'],
    contribution: 'Développement backend au sein de l’équipe. Les choix techniques détaillés et les fonctionnalités finales restent en cours de définition.',
    learning: 'Concevoir un système orienté données pour un problème réel, avec une attention particulière à la fiabilité et à l’interprétation des informations.',
  },
  {
    number: '03', slug: 'nova-ai-circuit-designer', name: 'NOVA AI Circuit Designer', category: 'IA / NLP / ÉLECTRONIQUE', status: 'En développement', mode: 'À préciser',
    theme: themes.nova,
    summary: 'Un assistant de conception électronique qui transforme une description en langage naturel en proposition de circuit.',
    problem: 'La conception électronique implique de comprendre les composants, leurs rôles et leurs connexions. NOVA explore une interface plus accessible entre langage humain et conception de circuits.',
    approach: 'Développement progressif d’un système d’interprétation et de conception assistée par IA. Le travail a progressé jusqu’à la version NOVA-09.',
    features: [
      { label: 'Interprétation des demandes en langage naturel', state: 'En cours' },
      { label: 'Identification et proposition de composants', state: 'En cours' },
      { label: 'Vérification avancée et simulation', state: 'Envisagé' },
      { label: 'Connexion à des plateformes physiques', state: 'Envisagé' },
    ],
    stack: ['Python', 'IA générative', 'NLP', 'Électronique'],
    contribution: 'Conception du système et développement progressif des versions du projet.',
    learning: 'Explorer le passage du langage naturel à une représentation technique structurée, tout en tenant compte des contraintes de l’électronique.',
    image: 'projects/nova.webp',
  },
  {
    number: '04', slug: 'sos-connect', name: 'SOS-CONNECT.CD', category: 'SÉCURITÉ / URGENCE / ASSISTANCE', status: 'Site web et APK réalisés', mode: 'Équipe',
    theme: themes.sosConnect,
    summary: 'Une solution numérique conçue pour faciliter l’accès aux services d’urgence et la mise en relation avec des prestataires de sécurité et d’assistance.',
    problem: 'En situation d’urgence, trouver rapidement le bon interlocuteur peut être difficile. Le projet vise à rapprocher les utilisateurs et les services d’assistance.',
    approach: 'Développement d’un site web et d’une application mobile dans le cadre d’un projet collectif.',
    features: [
      { label: 'Site web', state: 'Réalisé' },
      { label: 'Application Android (APK)', state: 'Réalisé' },
      { label: 'Mise en relation avec des prestataires', state: 'En cours' },
      { label: 'Déploiement et partenariats opérationnels', state: 'Envisagé' },
    ],
    stack: ['Technologies web et mobile — détails à documenter'],
    contribution: 'Participation à la conception, au développement technique et à la réflexion sur le modèle économique. Équipe : Junior Ngwej Mulap, Joy Lukojimbi Mbiya et Rémy Kapend Kakwat.',
    learning: 'Travailler sur un produit numérique lié à un besoin humain concret et comprendre les enjeux techniques et économiques d’un service.',
    image: 'projects/sos-connect.webp',
  },
  {
    number: '05', slug: 'kashflow', name: 'KASHFLOW', category: 'FINTECH / PAIEMENT', status: 'En développement', mode: 'À préciser',
    theme: themes.kashflow,
    summary: 'Un projet fintech conçu dans le cadre du hackathon « Build What’s Next avec PayPal et l’IA », avec l’ambition de rapprocher les paiements PayPal et Mobile Money.',
    problem: 'Les utilisateurs évoluent entre plusieurs moyens de paiement. KASHFLOW explore une expérience qui facilite les échanges entre services de paiement numériques et Mobile Money.',
    approach: 'Développement backend avec une attention particulière portée à la gestion des portefeuilles, à la traçabilité des opérations et à la confirmation des transactions.',
    features: [
      { label: 'Authentification et vérification email', state: 'En cours' },
      { label: 'Portefeuilles et registre à double entrée', state: 'En cours' },
      { label: 'Intégration et confirmation des paiements', state: 'En cours' },
      { label: 'Connexions Mobile Money en production', state: 'Envisagé' },
    ],
    stack: ['Node.js', 'JavaScript', 'SQLite', 'PayPal API', 'Resend'],
    contribution: 'Travail sur le backend, la logique transactionnelle, la structure du registre financier et les intégrations.',
    learning: 'Approfondir la cohérence comptable, l’idempotence des opérations et la sécurité des flux de paiement.',
  },
  {
    number: '06', slug: 'eny-pdf-manager', name: 'ENY PDF Manager', category: 'DOCUMENT AI / AUTOMATISATION', status: 'En développement', mode: 'Individuel',
    theme: themes.eny,
    summary: 'Une application de gestion documentaire qui permet de modifier des factures et proformas PDF de formats variables tout en préservant leur mise en page.',
    problem: 'Les documents commerciaux ne partagent pas toujours le même modèle. Une modification fiable doit respecter le format original et éviter d’altérer le fichier source.',
    approach: 'Application Django avec traitement PDF via PyMuPDF et intégration de Gemini pour assister l’analyse et la détection des champs.',
    features: [
      { label: 'Import et analyse de documents PDF', state: 'En cours' },
      { label: 'Détection des champs et correction manuelle', state: 'En cours' },
      { label: 'Recalcul automatique des montants', state: 'En cours' },
      { label: 'Historique et modèles réutilisables', state: 'En cours' },
    ],
    stack: ['Python', 'Django 5.2', 'PyMuPDF', 'SQLite', 'Pillow', 'Gemini API'],
    contribution: 'Conception et développement de l’application, backend, traitement documentaire et intégration de l’IA.',
    learning: 'Gérer les limites de l’extraction PDF, la géométrie des pages, la robustesse des traitements et les réponses imprévisibles d’un service IA.',
  },
  {
    number: '07', slug: 'counts-for-me', name: 'COUNTS_FOR_ME', category: 'COMPUTER VISION / AGRICULTURE', status: 'Expérimental', mode: 'À préciser',
    theme: themes.counts,
    summary: 'Une expérimentation de comptage automatique d’animaux à partir d’images et de vidéos, notamment capturées par drone.',
    problem: 'Le comptage manuel sur des images aériennes peut devenir fastidieux, surtout lorsque les animaux sont nombreux ou rapprochés.',
    approach: 'Exploration de modèles de détection et de techniques de découpage d’images pour mieux traiter les petits objets. Une expérimentation documentée porte sur un troupeau de 52 bovins.',
    features: [
      { label: 'Détection d’animaux', state: 'Réalisé' },
      { label: 'Comptage automatisé', state: 'Expérimental' },
      { label: 'Traitement des petits objets avec SAHI', state: 'Expérimental' as 'En cours' },
    ],
    stack: ['Python', 'YOLO', 'SAHI', 'Computer Vision'],
    contribution: 'Participation à la conception et aux expérimentations du système.',
    learning: 'Comprendre les difficultés de détection en conditions réelles : échelle, chevauchement, qualité des images et coût de calcul.',
  },
  {
    number: '08', slug: 'pierrette-mode', name: 'PIERRETTE MODE', category: 'E-COMMERCE / WEB', status: 'Développé, en évolution', mode: 'À préciser',
    theme: themes.pierrette,
    summary: 'Une boutique en ligne de mode féminine avec catalogue de produits, parcours de commande et interface d’administration.',
    problem: 'Une boutique doit présenter les produits clairement et offrir une gestion simple du catalogue et des commandes.',
    approach: 'Développement d’une plateforme web basée sur Django, avec une interface responsive et des composants frontend.',
    features: [
      { label: 'Catalogue et présentation des produits', state: 'Réalisé' },
      { label: 'Administration des produits et commandes', state: 'En cours' },
      { label: 'Parcours de paiement Mobile Money', state: 'Envisagé' },
    ],
    stack: ['Python', 'Django', 'JavaScript', 'SQLite', 'Vite'],
    contribution: 'Développement de la plateforme, du backend, de la gestion des données et des interfaces.',
    learning: 'Structurer un produit e-commerce et distinguer clairement les parcours simulés des intégrations de paiement réellement opérationnelles.',
  },
]

export const others = [
  { name: 'Flow', description: 'Concept d’assistant personnel intelligent.' },
  { name: 'School Statistics', description: 'Projet de statistiques scolaires.' },
  { name: 'Education Management Platform', description: 'Concept de gestion multi-écoles.' },
  { name: 'Pharmacy Management SaaS', description: 'Concept de gestion pharmaceutique.' },
  { name: 'UniVote', description: 'Projet de vote électronique.' },
  { name: 'AUTOSCAN AI', description: 'Concept d’analyse automatisée par IA.' },
  { name: 'PixelForge AI', description: 'Concept autour de l’IA générative et du marketing.' },
  { name: 'Arduino Projects', description: 'Expérimentations en électronique embarquée.' },
]
