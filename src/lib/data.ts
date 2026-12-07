// ============================================================
// © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
// Licence : PROPRIETARY — voir fichier LICENSE
// ============================================================

// Toutes les données du CV centralisées ici.
// Si quelque chose change (nouvelle expérience, diplôme, etc.), c'est ici qu'on touche,
// nulle part ailleurs. Les sections ne hardcodent rien.

export const identity = {
  name: 'Louis Guillory',
  alias: 'Silence Wolf',
  tagline: 'Apprenti Ingénieur · Dev & Créatif · CY Tech',
  location: 'Roissy-en-France (95)',
  email: 'louis.guillory.0904@gmail.com',
  // adresse CY Tech, pour les contacts côté école
  email_school: 'louis.guillory@etu.cyu.fr',
}

export interface ExperienceItem {
  id: string
  company: string
  location: string
  period: string
  role: string
  tasks: string[]
  tags: string[]
}

export const experiences: ExperienceItem[] = [
  {
    id: 'thales',
    company: 'Thales AVS',
    location: 'Osny',
    period: '2025 – 2026',
    role: 'Apprenti Ingénieur IVVQ',
    tasks: [
      "Système de test automatique ATK (no code)",
      "Développement IHM pour ATK",
      "Intégration, maintenance",
    ],
    tags: ['Python', 'Tests', 'No-code', 'IHM'],
  },
  {
    id: 'agglo-roissy',
    company: 'Agglomération Roissy-pays-de-France',
    location: 'Roissy',
    period: 'Jan – Mars 2024',
    role: 'Stage technicien support',
    tasks: [
      'Déploiement postes réseau',
      'Gestion serveurs physiques et virtuels',
      'Support IT, téléphonie locale',
    ],
    tags: ['Réseau', 'Windows Server', 'Support', 'Virtualisation'],
  },
  {
    id: 'ibis',
    company: 'Hôtel Ibis Paris CDG',
    location: 'Roissy',
    period: 'Juil – Août 2023',
    role: 'Stage service technique',
    tasks: ["Plan de sobriété énergétique"],
    tags: ['Gestion technique', 'Énergie'],
  },
  {
    id: 'mairie',
    company: 'Mairie de Roissy-en-France',
    location: 'Roissy',
    period: 'Août 2022',
    role: "Job d'été",
    tasks: ['Service technique municipal'],
    tags: ['Technique'],
  },
  {
    id: 'fsi',
    company: 'Flight Safety International',
    location: 'Le Bourget',
    period: 'Stage de 3ème',
    role: 'Stagiaire découverte',
    tasks: ["Simulateur de vol, échanges internationaux"],
    tags: ['Aéronautique', 'International'],
  },
]

export type ProjectStatus = 'en cours' | 'planifié' | 'terminé'

export interface ProjectItem {
  id: string
  name: string
  description: string
  tags: string[]
  year: string
  status: ProjectStatus
  link?: string // dépôt public, quand il y en a un (le monorepo est privé)
  team?: string // projets de groupe : on crédite tout le monde
}

// Du plus actif au plus ancien. Les projets « en cours » passent devant,
// c'est ce qu'un recruteur veut voir en premier.
export const projects: ProjectItem[] = [
  {
    id: 'babel',
    name: 'Babel',
    description:
      "App Flutter multiplateforme qui suit automatiquement mes lectures de scans et mes anime, quel que soit le site : webview incrustée avec interception de navigation, base locale chiffrée (SQLCipher, Argon2id, AES-256-GCM), récolte de catalogues multi-sites et export chiffré entre appareils.",
    tags: ['Flutter', 'Dart', 'SQLCipher', 'Cryptographie', 'Riverpod', 'Android'],
    year: '2026',
    status: 'en cours',
  },
  {
    id: 'syntaxe-sortileges',
    name: 'Syntaxe & Sortilèges',
    description:
      "Jeu narré pour apprendre un langage de programmation ou une langue vivante : un monde par piste, mini-jeux variés dont un mode rythmique façon Guitar Hero, répétition espacée et niveau adapté. En phase de conception, plan maître et ateliers de design en cours.",
    tags: ['Game design', 'Pédagogie', 'Web', 'Narration'],
    year: '2026',
    status: 'planifié',
  },
  {
    id: 'claude-agents',
    name: 'Écosystème d\'agents IA',
    description:
      "Une centaine d'agents experts pour Claude Code, organisés en pôles (dev par langage, UX, cybersécurité, infra, data/IA, compta, RGPD…) avec un pipeline d'orchestration : cadrage de la demande, composition de l'équipe, dispatch et synthèse. Conventions par langage et skills versionnés.",
    tags: ['IA', 'Agents', 'Claude Code', 'Automatisation', 'Markdown'],
    year: '2026',
    status: 'en cours',
  },
  {
    id: 'guitarholic',
    name: 'Six-String Hangover',
    description:
      "Jeu d'aventure rythmique en Python/Pygame : on incarne une rockstar sur le déclin qui enchaîne concerts en mode rythme à 4 lanes, combats au tour par tour, exploration d'une ville, dialogues à choix et boutique. Architecture MVC, sauvegarde de progression.",
    tags: ['Python', 'Pygame', 'MVC', 'Game design'],
    year: '2026',
    status: 'en cours',
  },
  {
    id: 'crawler',
    name: 'Web Crawler Toolbox',
    description:
      "Crawler Python généraliste : une URL et une classe CSS suffisent pour extraire textes, liens, tableaux, médias et formulaires en CSV. Extracteurs pluggables (pattern Strategy), bascule automatique sur Playwright pour les sites JavaScript, API FastAPI + WebSocket pour suivre un crawl en direct.",
    tags: ['Python', 'Playwright', 'FastAPI', 'WebSocket', 'Scraping'],
    year: '2026',
    status: 'terminé',
  },
  {
    id: 'tools-dashboard',
    name: 'Tools Dashboard',
    description:
      "Interface web unifiée de mes outils, à commencer par le crawler : assistant en 5 étapes (URL, détection des champs, sélecteurs, répétition, suivi en direct), logs en streaming, sessions sauvegardées et rejouables, fond 3D en React Three Fiber.",
    tags: ['Next.js', 'TypeScript', 'React Three Fiber', 'Tailwind', 'zustand'],
    year: '2026',
    status: 'terminé',
  },
  {
    id: 'portfolio',
    name: 'Ce portfolio',
    description:
      "Site que vous lisez : Next.js 15 en export statique, Three.js, GSAP et Framer Motion, huit thèmes visuels qui s'enchaînent au scroll, architecture MVC. Publié sur GitHub Pages par une chaîne monorepo privé → dépôt public → workflow de déploiement.",
    tags: ['Next.js', 'TypeScript', 'Three.js', 'GSAP', 'GitHub Actions'],
    year: '2026',
    status: 'en cours',
    link: 'https://github.com/SilenceWolf/portfolio',
  },
  {
    id: 'macrostudio',
    name: 'MacroStudio',
    description:
      "Enregistreur et lecteur de macros souris + clavier avec le timing réel (trajets, clics, molette, touches), interface Tkinter, gestion de la mise à l'échelle Windows pour des coordonnées exactes.",
    tags: ['Python', 'Tkinter', 'pynput', 'Automatisation'],
    year: '2026',
    status: 'terminé',
  },
  {
    id: 'equirank',
    name: 'EquiRank Elite',
    description:
      "Projet de fin d'études mené à six : plateforme de classement équestre construite sur les données publiques de la Fédération Française d'Équitation, collectées avec mon crawler puis consolidées et visualisées.",
    tags: ['Python', 'Scraping', 'Web', 'Data', 'Travail d\'équipe'],
    year: '2026',
    status: 'terminé',
    team: "Karlotta Martin · Mathéo Isidoro · Mattéo D'Andrea · Melvin Bandeira · Yohan Cana",
  },
  {
    id: 'chip8',
    name: 'Interpréteur Chip-8',
    description: 'Émulateur de la machine virtuelle Chip-8 écrit en Python.',
    tags: ['Python', 'Émulation'],
    year: '2024',
    status: 'terminé',
  },
  {
    id: 'recrutement',
    name: 'Plateforme de recrutement web',
    description: 'Auth avec hachage, base de données relationnelle, upload de fichiers.',
    tags: ['Web', 'Auth', 'BDD', 'Upload'],
    year: '2024',
    status: 'terminé',
  },
]

export interface FormationItem {
  id: string
  period: string
  school: string
  diploma: string
  details: string[]
}

export const formations: FormationItem[] = [
  {
    id: 'cytech',
    period: '2026 – 2029',
    school: 'CY Tech',
    diploma: 'Ingénieur — Spécialité Informatique (en cours)',
    details: ['Web', 'C++', 'Intelligence Artificielle'],
  },
  {
    id: 'esiee',
    period: '2023 – 2026',
    school: 'ESIEE-IT + Licence CNAM',
    diploma: 'Bachelor — Développeur solutions numériques sécurisées',
    details: [],
  },
  {
    id: 'polytech',
    period: '2022 – 2023',
    school: 'Polytech Nancy',
    diploma: 'Prépa intégrée',
    details: [],
  },
  {
    id: 'bac',
    period: '2019 – 2022',
    school: 'Lycée Léonard de Vinci, Saint-Witz',
    diploma: 'Bac Maths / Physique-Chimie — Mention Bien',
    details: [],
  },
]

export interface LanguageItem {
  name: string
  level: string
  score: number // score sur 100 pour la barre de progression
  detail?: string
}

export const languages: LanguageItem[] = [
  { name: 'Anglais', level: 'B2', score: 83, detail: 'TOEIC 830' },
  { name: 'Allemand', level: 'A2', score: 25 },
  { name: 'Japonais', level: 'Notions orales', score: 10 },
]

export interface SkillCategory {
  id: string
  label: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'langages',
    label: 'Langages',
    skills: ['Python', 'Java', 'C', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'PowerShell'],
  },
  {
    id: 'web',
    label: 'Web',
    skills: ['HTML', 'CSS', 'React', 'Node.js'],
  },
  {
    id: 'outils',
    label: 'Outils',
    skills: ['Git', 'Docker', 'Azure', 'Figma', 'Trello', 'Miro'],
  },
  {
    id: 'bdd',
    label: 'Bases de données',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'],
  },
  {
    id: 'infra',
    label: 'Infra / Réseau',
    skills: ['TCP/IP', 'DNS', 'SSH', 'VPN', 'Firewall', 'Virtualisation'],
  },
  {
    id: 'ia',
    label: 'IA / ML',
    skills: ['TensorFlow', 'PyTorch', 'Machine Learning'],
  },
  {
    id: 'securite',
    label: 'Sécurité',
    skills: ['Hashing', 'Cryptographie', 'Pentesting (notions)'],
  },
  {
    id: 'domaines',
    label: 'Domaines',
    skills: ['VR/AR', 'Cybersécurité', 'CI/CD', 'Cloud'],
  },
]

export const musicData = {
  // Exactement ce qui est sur le CV — rien de plus
  instruments: [
    { name: 'Piano', years: null, icon: '🎹' },
    { name: 'Orgue', years: 6, icon: '🎼' },
    { name: 'Saxophone', years: 5, icon: '🎷' },
  ],
  activities: [
    'Composition',
    'Éducation musicale — 6 ans',
  ],
}

export interface SportItem {
  id: string
  name: string
  name_jp: string
  detail: string
  belt_color: string | null
  belt_label: string | null
  icon: string
}

export const sportData: SportItem[] = [
  {
    id: 'judo',
    name: 'Judo',
    name_jp: '柔道',
    detail: 'Ceinture verte — Compétition',
    belt_color: '#2d6a4f',
    belt_label: 'Ceinture verte',
    icon: '🥋',
  },
  {
    id: 'tennis-table',
    name: 'Tennis de table',
    name_jp: '卓球',
    detail: '2 ans — Compétition',
    belt_color: null,
    belt_label: null,
    icon: '🏓',
  },
  {
    id: 'tennis',
    name: 'Tennis',
    name_jp: 'テニス',
    detail: '1 an',
    belt_color: null,
    belt_label: null,
    icon: '🎾',
  },
  {
    id: 'tir',
    name: 'Tir en stand',
    name_jp: '射撃',
    detail: '1 an',
    belt_color: null,
    belt_label: null,
    icon: '🎯',
  },
]

export interface InterestItem {
  id: string
  title: string
  title_jp: string
  // Sous-éléments tels qu'écrits sur le CV
  items: string[]
  icon: string
  preview?: string // chemin vers une image d'illustration (optionnel)
}

export const interestData: InterestItem[] = [
  {
    id: 'japon',
    title: 'Culture Japonaise',
    title_jp: '日本文化',
    items: ['Animé', 'Manga', 'Autre'],
    icon: '⛩️',
  },
  {
    id: 'dessin',
    title: 'Dessin',
    title_jp: '絵画',
    items: [],
    icon: '✏️',
    preview: '/StarNaute.png',
  },
]
