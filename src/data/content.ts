// Toutes les données du portfolio sont ici. Ne rien inventer : "À compléter" tant que l'info manque.
export const TBD = 'À compléter'
export const contact = { email: 'juniorngwej3@gmail.com', github: 'https://github.com/Junior3658', linkedin: '' }

export interface Chapter { id: string; title: string; blurb: string; tint: string }
export const chapters: Chapter[] = [
  { id: 'profil', title: 'Profil', blurb: "Étudiant en Intelligence Artificielle à Lubumbashi. Je veux comprendre les technologies avant de les utiliser.", tint: '#25344B' },
  { id: 'competences', title: 'Compétences', blurb: 'Ce que je pratique en projet, ce que j’apprends, ce que j’explore.', tint: '#35485D' },
  { id: 'experience', title: 'Expérience', blurb: 'Deux années de stage chez Connexe Africa et un an au service informatique de l’UPL.', tint: '#25344B' },
  { id: 'projets', title: 'Projets', blurb: 'Huit projets détaillés et d’autres initiatives, avec leur statut réel.', tint: '#35485D' },
  { id: 'vision', title: 'Vision', blurb: 'Maîtriser toute la chaîne : du problème réel jusqu’au système déployé.', tint: '#25344B' },
  { id: 'contact', title: 'Contact', blurb: 'Parlons de ce que nous pouvons construire ensemble.', tint: '#35485D' },
]

// Niveaux proposés par Claude : à valider par Junior.
export const skills = [
  { level: 'Pratiqué en projet', items: ['Python', 'JavaScript', 'PHP', 'Java', 'HTML5', 'CSS3', 'Flask', 'Django', 'Laravel', 'React', 'TypeScript', 'Tailwind CSS', 'SQLite', 'SQL', 'Scikit-learn', 'YOLO', 'SAHI', 'Gemini API', 'Git', 'GitHub'] },
  { level: 'En apprentissage', items: ['FastAPI', 'PostgreSQL', 'Docker', 'CI/CD', 'MLOps', 'C/C++', 'Deep Learning'] },
  { level: 'Exploré', items: ['Arduino', 'ESP32', 'ROS', 'Edge AI'] },
]

export const experiences = [
  { org: 'Connexe Africa', what: 'Deux années consécutives de stages.' },
  { org: 'Université Protestante de Lubumbashi (UPL)', what: 'Une année au service informatique.' },
]

export const vision = [
  ['Software Engineering', 'Construire des systèmes fiables, maintenables et évolutifs.'],
  ['Artificial Intelligence', 'Comprendre et concevoir des modèles intelligents.'],
  ['MLOps & Cloud', 'Industrialiser et déployer des solutions IA.'],
  ['Robotics & Embedded', 'Relier les algorithmes au monde physique.'],
]

export interface Project {
  slug: string; name: string; category: string; status: string
  mode: 'Équipe' | 'À préciser'; summary: string; features: string[]; stack: string[]; contribution: string; image?: string
}
export const projects: Project[] = [
  { slug: 'orient-plus', name: "Orient'Plus", category: 'IA · EdTech', status: 'Développé et expérimenté', mode: 'À préciser',
    summary: "Plateforme d'orientation universitaire pour les nouveaux diplômés, fondée sur un modèle de classification. Le contexte initial couvre les sept facultés de l'UPL.",
    features: ["Collecte des informations de l'étudiant", "Modèle de classification d'orientation", 'Présentation des résultats'],
    stack: ['Python', 'Flask', 'SQLite', 'Scikit-learn', 'MLPClassifier', 'Tailwind CSS'], contribution: 'Backend, intégration du modèle ML, gestion des données.' },
  { slug: 'snipr-rdc', name: 'SNIPR RDC', category: 'IA · Prédiction de risques', status: 'En développement', mode: 'Équipe',
    summary: 'Système de prédiction et de prévention des risques en RDC, pour identifier les zones exposées.',
    features: ['Cartographie des zones à risque (envisagé)', 'Tableaux de bord (envisagé)', 'Prédiction des risques (envisagé)'],
    stack: ['Python', 'Machine Learning', 'API backend', 'Cartographie géospatiale'], contribution: "Développement backend au sein de l'équipe." },
  { slug: 'nova-ai-circuit-designer', name: 'NOVA AI Circuit Designer', category: 'IA · Électronique', status: 'En développement', mode: 'À préciser',
    summary: 'Concevoir un circuit électronique à partir d’une description en langage naturel.',
    features: ['Interprétation des instructions (envisagé)', 'Identification des composants (envisagé)', 'Vérification des connexions (envisagé)', 'Simulation (futur)'],
    stack: ['Python', 'IA générative', 'NLP', 'Arduino', 'ESP32'], contribution: 'Conception du système et développement progressif jusqu’à la version NOVA-09.', image: 'nova.webp' },
  { slug: 'sos-connect', name: 'SOS-CONNECT.CD', category: 'Sécurité · Urgence', status: 'Site web et APK réalisés', mode: 'Équipe',
    summary: "Faciliter l'accès aux services d'urgence et la mise en relation avec des prestataires de sécurité et d'assistance.",
    features: ['Site web', 'Application mobile', "Demandes d'assistance", 'Mise en relation avec les prestataires'],
    stack: [TBD], contribution: 'Conception, développement technique et réflexion sur le modèle économique. Équipe : Junior Ngwej Mulap, Joy Lukojimbi Mbiya, Rémy Kapend Kakwat. Publication Play Store annoncée : lien à ajouter pour la confirmer.', image: 'sos-connect.webp' },
  { slug: 'kashflow', name: 'KASHFLOW', category: 'FinTech', status: 'En développement', mode: 'À préciser',
    summary: 'Projet du hackathon « Build What’s Next avec PayPal et l’IA » : relier PayPal et le Mobile Money.',
    features: ['Authentification et vérification des comptes', 'Portefeuilles et soldes', 'Registre comptable à double entrée', 'Webhooks PayPal', 'Historique des transactions'],
    stack: ['Node.js', 'JavaScript', 'SQLite', 'API PayPal', 'Resend'], contribution: 'Backend, transactions, architecture financière, intégrations.' },
  { slug: 'eny-pdf-manager', name: 'ENY PDF Manager', category: 'IA · Automatisation documentaire', status: 'En développement', mode: 'À préciser',
    summary: 'Modifier des factures et proformas PDF de structures variées sans reconstruire le document, en préservant la mise en page. Le fichier source n’est jamais modifié.',
    features: ['Analyse du PDF avec Gemini', 'Détection des champs modifiables', 'Recalcul automatique des montants', 'Historique et sauvegarde des modèles'],
    stack: ['Python', 'Django 5.2', 'PyMuPDF', 'SQLite', 'Pillow', 'Gemini API'], contribution: 'Conception, backend, intégration IA, traitement documentaire, données.' },
  { slug: 'counts-for-me', name: 'Counts_for_me', category: 'Vision par ordinateur · Agriculture', status: 'Expérimental', mode: 'À préciser',
    summary: "Comptage automatique d'animaux sur des images et vidéos de drone. Une expérimentation documentée porte sur un troupeau de 52 bovins.",
    features: ["Détection d'animaux", 'Comptage automatisé', 'Traitement des petits objets'],
    stack: ['Python', 'YOLO', 'SAHI', 'FastAPI', 'Docker'], contribution: 'Participation à la conception et à l’expérimentation.' },
  { slug: 'pierrette-mode', name: 'Pierrette Mode', category: 'E-commerce', status: 'Développé, en évolution', mode: 'À préciser',
    summary: 'Boutique en ligne de mode féminine avec catalogue, commandes et tableau de bord d’administration.',
    features: ['Catalogue et carrousels', 'Gestion des produits et commandes', 'Interface responsive'],
    stack: ['Python', 'Django', 'JavaScript', 'SQLite', 'Vite'], contribution: 'Plateforme, backend, données, interfaces, administration.' },
]
export const others = [
  ['Flow', 'Assistant personnel intelligent (Flask, SQLite).'], ['School Statistics', 'Gestion et analyse de statistiques scolaires.'],
  ['Education Management Platform', 'Gestion d’établissements scolaires.'], ['Pharmacy Management SaaS', 'Gestion pharmaceutique en SaaS.'],
  ['UniVote', 'Vote électronique.'], ['AUTOSCAN AI', 'Analyse automatisée par IA.'], ['PixelForge AI', 'IA générative et marketing.'],
  ['Portfolio / CV Builder', 'Création de portfolios et de CV.'], ['Arduino Projects', 'Expérimentations en électronique embarquée.'],
]
