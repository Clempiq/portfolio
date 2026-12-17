export const contact = {
  email: 'clement.piquenet@gmail.com',
  linkedin: 'https://www.linkedin.com/in/clementpiquenet/',
  github: 'https://github.com/Clempiq',
}

// Le format des niveaux reprend celui de Pikool : le niveau 1 se trouve sans rien savoir,
// le niveau 10 demande d'avoir lu le portfolio.
export const levels = [
  {
    q: 'Clément cherche-t-il une alternance ?',
    choices: ['Oui', 'Non'],
    correct: 0,
    a: 'Oui : un contrat de professionnalisation de 12 mois, à partir de fin janvier 2027, comme Product Owner ou consultant AMOA.',
  },
  {
    q: 'Avant la tech, Clément servait des cocktails ou pilotait des avions ?',
    choices: ['Des cocktails', 'Des avions'],
    correct: 0,
    a: 'Des cocktails. Sept ans en restauration et en bar management, à Center Parcs et chez Belambra notamment.',
  },
  {
    q: 'Avec quelle bibliothèque a-t-il codé pendant un an en agence ?',
    choices: ['React', 'jQuery'],
    correct: 0,
    a: 'React, en alternance à l’Agence des Monstres. L’année suivante, il y était UI/UX designer.',
  },
  {
    q: 'Quel titre RNCP a-t-il déjà obtenu ?',
    choices: ['Concepteur Designer UI/UX', 'Chef de cuisine'],
    correct: 0,
    a: 'Concepteur Designer UI/UX, niveau 6, à la Wild Code School.',
  },
  {
    q: 'Combien de questions contient Pikool, son application de quiz ?',
    choices: ['Environ 600', 'Plus de 6 500'],
    correct: 1,
    a: '6 570 questions, réparties en 657 catégories de 10 niveaux chacune.',
  },
  {
    q: 'Quelle certification Scrum prépare-t-il à l’EQL ?',
    choices: ['PSM I', 'PSPO I'],
    correct: 1,
    a: 'La PSPO I (Professional Scrum Product Owner), avec le titre de Consultant AMOA, niveau 7.',
  },
  {
    q: 'Quel était le thème d’origine de Pikool ?',
    choices: ['Un jeu à boire', 'Un quiz pour enfants'],
    correct: 0,
    a: 'Un jeu à boire. Il l’a repositionné en quiz tout public, plus facile à promouvoir et à vendre.',
  },
  {
    q: 'Qui publie Le Fil IA chaque dimanche ?',
    choices: ['Clément, à la main', 'Un agent IA qu’il a conçu'],
    correct: 1,
    a: 'Un agent planifié : il cherche l’actualité, rédige, passe un contrôle qualité et publie seul sur le site.',
  },
  {
    q: 'Combien de questions compte chaque catégorie de Pikool ?',
    choices: ['Exactement 10', 'Entre 5 et 20'],
    correct: 0,
    a: 'Exactement 10, de la plus facile à la plus dure. C’est la règle qui donne son format à ce portfolio.',
  },
  {
    q: 'Combien de packs le parrainage Pikool offre-t-il au maximum ?',
    choices: ['3', 'Illimité'],
    correct: 0,
    a: 'Trois : un ami validé donne un pack, dans la limite de trois par compte, pour que le parrainage reste discret.',
  },
]

export const pikool = {
  name: 'Pikool',
  pitch: 'Un quiz de 2 à 8 joueurs sur Android, où chacun choisit son niveau de 1 à 10 sur chaque thème.',
  url: 'https://play.google.com/store/apps/details?id=com.pikool.app',
  urlLabel: 'Voir sur Google Play',
  stats: [
    { value: '6 570', label: 'questions' },
    { value: '99', label: 'appareils depuis octobre' },
    { value: '282', label: 'parties lancées' },
    { value: '4 452', label: 'réponses données' },
  ],
  problem:
    'Au départ, Pikool était un jeu à boire. Le thème limitait la promotion, et l’app ne se vendait pas.',
  decisions: [
    'Repositionner l’app en quiz tout public, en gardant les questions et en retirant gorgées, gages et cartes événements.',
    'Passer en freemium : des catégories gratuites, puis un paywall avec Premium à 2,99 € par an et Premium++.',
    'Ajouter un mode solo et une confirmation avant de quitter une partie, à partir des retours de vrais joueurs.',
    'Tester chaque version sur la piste de test Google Play avec un cahier de recette avant la mise en production.',
    'Mesurer l’usage avec des événements anonymes, sans identifiant publicitaire, email ni localisation.',
  ],
  result:
    'Une app en production sur Google Play, avec ses premières ventes depuis octobre 2026. Je la conçois, je priorise et je recette ; le code est écrit avec Claude.',
}

export const projects = [
  {
    name: 'Le Fil IA',
    pitch: 'Une veille IA en français, publiée chaque dimanche sans intervention humaine.',
    url: 'https://le-fil-ia.vercel.app',
    urlLabel: 'Lire la dernière édition',
    problem:
      'Suivre l’actualité de l’IA prend du temps, et l’essentiel est en anglais.',
    decisions: [
      'Confier la recherche, la rédaction et la publication à un agent planifié, guidé par des règles que je maintiens.',
      'Bloquer toute édition qui contient un doublon, un lien douteux ou un résumé trop long, avant sa mise en ligne.',
      'Passer d’une édition quotidienne à une édition hebdomadaire, plus riche et moins coûteuse.',
    ],
    result: 'Une quinzaine de sujets par édition, publiés tous les dimanches depuis octobre 2026.',
  },
  {
    name: 'Site de révision de ma promo',
    pitch: 'Des QCM et des fiches pour chaque cours de la formation AMOA de l’EQL.',
    url: 'https://eql-amoa33.vercel.app',
    urlLabel: 'Ouvrir le site',
    problem:
      'Nos supports de cours font souvent plus de 60 diapositives, sans exercice pour vérifier ce qu’on a retenu.',
    decisions: [
      'Une explication sous chaque réponse, juste ou fausse : c’est ce qui fait retenir.',
      'Aucun compte à créer : les résultats restent dans le navigateur.',
      'Refaire l’accueil avec recherche et filtres par module quand la liste de cours est devenue trop longue.',
    ],
    result: '25 QCM et 878 questions, mis à jour à chaque nouveau cours et utilisés par la promo.',
  },
  {
    name: 'Songe',
    pitch: 'Un jeu d’indices et d’images pour 3 à 6 joueurs, chacun sur son téléphone.',
    url: 'https://songe-jeu.vercel.app',
    urlLabel: 'Lancer une partie',
    problem:
      'Les jeux d’ambiance de ce genre demandent d’avoir la boîte et d’être autour d’une table.',
    decisions: [
      'Jouer dans le navigateur, sans compte ni installation : on rejoint un salon avec un code.',
      'Des cartes au format du téléphone, chacune avec sa propre direction artistique.',
    ],
    result: 'Un prototype jouable entre amis. Prochaine étape : des packs de cartes payants.',
  },
]

export const path = [
  {
    when: '2014 à 2021',
    what: 'Restauration et bar management',
    detail: 'Center Parcs, Belambra, Les Arcades. Gérer une équipe, un rush et des clients exigeants.',
  },
  {
    when: 'Reconversion',
    what: 'Développement web',
    detail: 'Via Formation, puis Wild Code School : titre RNCP 6 Concepteur Designer UI/UX.',
  },
  {
    when: 'Deux ans',
    what: 'Agence des Monstres, en alternance',
    detail: 'Un an développeur front-end React, un an UI/UX designer.',
  },
  {
    when: 'Depuis octobre 2026',
    what: 'EQL, Consultant AMOA / Product Owner',
    detail: 'Titre RNCP niveau 7 et certification PSPO I : exigences, recette, UML, choix de solution.',
  },
]
