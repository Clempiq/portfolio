// Tout le texte du site est ici. Les composants ne contiennent pas de contenu.

export const contact = {
  email: 'clement.piquenet@gmail.com',
  linkedin: 'https://www.linkedin.com/in/clementpiquenet/',
  github: 'https://github.com/Clempiq',
}

// Les dix niveaux de Pikool, avec leurs noms et leurs couleurs dans l'app.
// Chaque niveau correspond à une partie de la page, de la plus simple à la plus pointue.
// « on » donne la couleur du texte posé sur la couleur du niveau (contraste vérifié).
export const levels = [
  {
    n: 1, name: 'Facile', color: '#64d0ea', on: '#1c1631', id: 'en-bref', title: 'En bref',
    q: 'Clément cherche-t-il une alternance ?',
    choices: ['Oui', 'Non'], correct: 0,
    a: 'Oui : un contrat de professionnalisation de 12 mois, à partir de fin janvier 2027.',
  },
  {
    n: 2, name: 'Cool', color: '#68d1c0', on: '#1c1631', id: 'parcours', title: 'Mon parcours',
    q: 'Avant la tech, Clément servait des cocktails ou pilotait des avions ?',
    choices: ['Des cocktails', 'Des avions'], correct: 0,
    a: 'Des cocktails : sept ans en restauration et en bar management.',
  },
  {
    n: 3, name: 'Tranquille', color: '#6ad09e', on: '#1c1631', id: 'pikool', title: 'Pikool',
    q: 'Combien de questions contient Pikool ?',
    choices: ['Environ 600', 'Plus de 6 500'], correct: 1,
    a: '6 570 questions, réparties en 657 catégories de 10 niveaux.',
  },
  {
    n: 4, name: 'Costaud', color: '#b1e457', on: '#1c1631', id: 'le-fil-ia', title: 'Le Fil IA',
    q: 'Qui publie Le Fil IA chaque dimanche ?',
    choices: ['Clément, à la main', 'Un agent IA'], correct: 1,
    a: 'Un agent planifié qu’il a conçu : il cherche, rédige, passe un contrôle qualité et publie seul.',
  },
  {
    n: 5, name: 'Solide', color: '#f3ce49', on: '#1c1631', id: 'revisions', title: 'Le site de révision',
    q: 'Qu’affiche le site de révision après chaque réponse ?',
    choices: ['Juste le score', 'Une explication'], correct: 1,
    a: 'Une explication, que la réponse soit juste ou fausse : c’est ce qui fait retenir.',
  },
  {
    n: 6, name: 'Chaud', color: '#f2c14b', on: '#1c1631', id: 'songe', title: 'Songe',
    q: 'En combien de langues peut-on jouer à Songe ?',
    choices: ['Une seule', 'Trois'], correct: 1,
    a: 'Trois : le français, l’anglais et l’espagnol.',
  },
  {
    n: 7, name: 'Brûlant', color: '#ee984f', on: '#1c1631', id: 'methode', title: 'Ma façon de travailler',
    q: 'Que fait Clément avant chaque mise en production ?',
    choices: ['Il croise les doigts', 'Une recette'], correct: 1,
    a: 'Une recette : chaque version passe par la piste de test de Google Play, avec un cahier de tests.',
  },
  {
    n: 8, name: 'Kamikaze', color: '#e67974', on: '#1c1631', id: 'ia', title: 'L’IA au quotidien',
    q: 'Qui écrit le code de Pikool ?',
    choices: ['Clément, seul', 'Clément et Claude'], correct: 1,
    a: 'Claude écrit l’essentiel du code. Clément décide quoi construire, relit et teste.',
  },
  {
    n: 9, name: 'Extrême', color: '#e25b55', on: '#1c1631', id: 'competences', title: 'Compétences',
    q: 'Quelle certification Scrum prépare-t-il ?',
    choices: ['PSM I', 'PSPO I'], correct: 1,
    a: 'La PSPO I, Professional Scrum Product Owner, avec son titre de niveau 7.',
  },
  {
    n: 10, name: 'Légende', color: '#ca3a31', on: '#ffffff', id: 'contact', title: 'Contact',
    q: 'Combien de jours de formation compte son année de contrat pro ?',
    choices: ['38 jours', '120 jours'], correct: 0,
    a: '38 jours seulement. Tout le reste de l’année, il est en entreprise.',
  },
]

export const hero = {
  status: 'Disponible en contrat pro dès fin janvier 2027',
  lead:
    'Je deviens Product Owner. J’arrive avec sept ans de service en salle, un an de code React, un an de design d’interfaces et une app à moi sur le Play Store.',
  rules:
    'Ce portfolio se parcourt comme une partie de Pikool, mon app de quiz : dix niveaux, du plus facile au plus pointu. Réponds aux questions en chemin, ou lis simplement.',
}

export const enBref = {
  facts: [
    { k: 'Je cherche', v: 'Un contrat de professionnalisation de 12 mois, comme Product Owner, consultant AMOA ou Business Analyst.' },
    { k: 'À partir de', v: 'Fin janvier 2027.' },
    { k: 'Rythme', v: '38 jours de formation sur l’année. Le reste du temps, je suis en entreprise.' },
    { k: 'Où', v: 'En Île-de-France ou dans la région d’Orléans.' },
    { k: 'Formation', v: 'Titre RNCP niveau 7 Consultant AMOA et certification PSPO I, à l’EQL (École de la Qualité Logicielle).' },
  ],
  strengths: [
    { t: 'Le terrain', d: 'Sept ans face aux clients en restauration. Je sais ce qu’est un utilisateur pressé, et une équipe en plein rush.' },
    { t: 'La technique', d: 'Un an de développement React, un an de design d’interfaces. Je parle le langage des développeurs et des designers.' },
    { t: 'Le produit', d: 'Une app à moi en production. J’y ai appris à prioriser, à recetter et à décider avec des chiffres.' },
  ],
}

export const parcours = [
  {
    when: '2014 à 2021', title: 'En salle',
    d: 'Restauration et bar management, notamment à Center Parcs et chez Belambra. Tenir un rush, une équipe et des clients exigeants.',
  },
  {
    when: 'Après 2021', title: 'Le code, puis le design',
    d: 'Via Formation et Wild Code School, puis deux ans d’alternance à l’Agence des Monstres : un an développeur React, un an UI/UX designer. Titre RNCP 6 Concepteur Designer UI/UX.',
  },
  {
    when: 'Depuis fin 2025', title: 'Mes propres produits',
    d: 'Pikool d’abord, puis Le Fil IA, Songe et un site de révision pour ma promo. Conçus, livrés et suivis en solo, avec l’IA.',
  },
  {
    when: 'Depuis octobre 2026', title: 'Le métier de Product Owner',
    d: 'Formation Consultant AMOA / Product Owner à l’EQL : exigences, recette, UML, processus métier, choix de solution.',
  },
]

export const pikool = {
  pitch: 'Un quiz de soirée pour 2 à 8 joueurs sur Android. Avant chaque question, chacun choisit son niveau de 1 à 10 : plus on vise haut, plus on marque.',
  url: 'https://play.google.com/store/apps/details?id=com.pikool.app',
  stats: [
    { v: '6\u202f570', l: 'questions' },
    { v: '657', l: 'catégories' },
    { v: '100+', l: 'téléchargements' },
    { v: '282', l: 'parties lancées depuis octobre' },
  ],
  role: 'Mon rôle : tout, de la vision à la mise en production. Claude écrit le code ; moi, je décide, je relis et je recette.',
  problem: 'Pikool est né comme un jeu à boire. Le thème bloquait la promotion sur les réseaux, et l’app ne se vendait pas.',
  decisions: [
    'Repositionner l’app en quiz tout public : garder les questions, retirer gorgées, gages et cartes événements.',
    'Passer en freemium : des catégories gratuites, puis Premium à 2,99 € par an.',
    'Ajouter un parrainage discret : un ami validé, un pack offert, trois au maximum.',
    'Corriger d’après les retours de joueurs : confirmation avant de quitter, niveaux déjà joués grisés.',
  ],
  result: 'Une app en production sur Google Play, recettée avant chaque version, avec ses premières ventes depuis octobre 2026.',
}

export const filIa = {
  pitch: 'Une veille IA en français, publiée chaque dimanche sans intervention humaine.',
  url: 'https://le-fil-ia.vercel.app',
  problem: 'Suivre l’actualité de l’IA prend du temps, et l’essentiel est en anglais.',
  decisions: [
    'Confier la recherche, la rédaction et la publication à un agent planifié, guidé par des règles que je maintiens.',
    'Bloquer automatiquement toute édition qui contient un doublon, un lien douteux ou un résumé trop long.',
    'Passer d’une édition quotidienne à une édition hebdomadaire, plus riche et moins coûteuse.',
  ],
  result: 'Jusqu’à 15 actus par édition, classées en trois thèmes, chaque dimanche depuis fin octobre 2026.',
}

export const revisions = {
  pitch: 'Une fiche et un QCM pour chaque cours de ma formation, partagés avec toute ma promo.',
  url: 'https://eql-amoa33.vercel.app',
  problem: 'Nos supports de cours dépassent souvent 60 diapositives, sans exercice pour vérifier ce qu’on a retenu.',
  decisions: [
    'Une explication sous chaque réponse, juste ou fausse : c’est ce qui fait retenir.',
    'Aucun compte à créer : les résultats restent sur l’appareil.',
    'Une recherche et des filtres par module, quand la liste de cours est devenue longue.',
    'Une mise à jour en une demande : l’IA lit le nouveau support et rédige la fiche et le QCM.',
  ],
  result: '25 QCM et 878 questions sur 3 modules, mis à jour à chaque nouveau cours.',
}

export const songe = {
  pitch: 'Un jeu d’indices et d’images pour 3 à 6 joueurs, chacun sur son téléphone.',
  url: 'https://songe-jeu.vercel.app',
  problem: 'Les jeux d’ambiance de ce genre demandent la boîte et une table. Je voulais pouvoir lancer une partie n’importe où.',
  decisions: [
    'Ni compte ni installation : on crée un salon et on partage son code.',
    'Des cartes au format du téléphone, chacune avec sa propre direction artistique.',
    'Trois langues dès le départ, et un mode solo contre des bots.',
  ],
  result: '61 cartes, un carnet de collection et des succès. Prochaine étape : des packs de cartes payants.',
}

export const methode = [
  {
    t: 'Écouter',
    d: 'Les retours d’un collègue et de mon père ont donné trois correctifs de Pikool 1.4.3 : confirmation avant de quitter, catégories qui ne reviennent pas trop tôt, niveaux déjà joués grisés.',
  },
  {
    t: 'Prioriser',
    d: 'Dire non, souvent. J’ai mis en pause un projet de chaîne YouTube pour rester concentré sur Pikool.',
  },
  {
    t: 'Recetter',
    d: 'Chaque version passe par la piste de test de Google Play avec un cahier de tests. Sur la 1.4.3 : 9 cas, un défaut trouvé, corrigé et retesté avant la sortie.',
  },
  {
    t: 'Mesurer',
    d: 'Des événements d’usage anonymes : parties lancées, réponses, paywall, achats. Pour décider sur des chiffres plutôt que sur des impressions.',
  },
]

export const ia = {
  intro:
    'Je travaille avec Claude comme avec une équipe : je rédige le besoin, je découpe, je relis et je recette. L’IA va vite ; à moi de savoir où aller.',
  items: [
    { t: 'Des agents planifiés', d: 'Ils tournent seuls dans le cloud : l’édition du dimanche du Fil IA, ou mon récap d’offres d’alternance trois matins par semaine.' },
    { t: 'Des connecteurs', d: 'Supabase, GitHub, Vercel, Google Drive, Gmail : l’IA lit mes données et agit dans mes outils, avec mon accord.' },
    { t: 'Des skills', d: 'Des procédures écrites une fois et rejouées à la demande : mettre à jour le site de révision, rédiger un cahier de recette.' },
  ],
}

export const competences = [
  { t: 'Produit et AMOA', items: ['User stories', 'Critères d’acceptation', 'Priorisation MoSCoW', 'Recette et cas de test', 'Squash TM', 'UML', 'Processus métier', 'Scrum'] },
  { t: 'Design', items: ['Parcours utilisateur', 'Maquettes et prototypes', 'Figma', 'Accessibilité'] },
  { t: 'Technique', items: ['React', 'React Native avec Expo', 'Vite et Tailwind', 'Supabase et SQL', 'Git et GitHub', 'Vercel', 'Python'] },
  { t: 'IA', items: ['Claude', 'Agents planifiés', 'Connecteurs MCP', 'ElevenLabs'] },
]

export const langue = 'Anglais : niveau B2, en progression.'
