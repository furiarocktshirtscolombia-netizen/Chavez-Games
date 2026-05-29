export interface Question {
  id: number;
  textParts: [string, string];
  infinitive: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  encouragement: string;
}

export const level1Questions: Question[] = [
  {
    id: 1,
    textParts: ["Hier, je", "une pomme."],
    infinitive: "manger",
    options: ["ai mangé", "suis mangé", "a mangé", "est mangé"],
    correctAnswer: 0,
    explanation: "Le verbe 'manger' utilise l'auxiliaire 'avoir' au passé composé. Son participe passé est 'mangé'.",
    encouragement: "Continue comme ça ! Tu progresses.",
  },
  {
    id: 2,
    textParts: ["Nous", "au cinéma samedi soir."],
    infinitive: "aller",
    options: ["avons allé", "sommes allés", "avons allés", "sommes allé"],
    correctAnswer: 1,
    explanation: "'Aller' est un verbe de mouvement. Il utilise l'auxiliaire 'être'. N'oublie pas d'accorder avec 'Nous' (ajouter un 's' car c'est pluriel).",
    encouragement: "Très bien ! Les verbes avec 'être' demandent plus d'attention."
  },
  {
    id: 3,
    textParts: ["Elle", "ses devoirs."],
    infinitive: "finir",
    options: ["est fini", "a fini", "a finie", "est finie"],
    correctAnswer: 1,
    explanation: "Le verbe 'finir' utilise l'auxiliaire 'avoir'. Le participe passé se termine par 'i'.",
    encouragement: "Parfait ! Tu maîtrises les verbes du deuxième groupe."
  },
  {
    id: 4,
    textParts: ["Vous", "le match à la télé ?"],
    infinitive: "voir",
    options: ["avez vu", "êtes vus", "avez vué", "êtes vu"],
    correctAnswer: 0,
    explanation: "'Voir' est irrégulier. Son participe passé est 'vu', et il utilise 'avoir'.",
    encouragement: "Excellent ! Les verbes irréguliers sont la clé."
  },
  {
    id: 5,
    textParts: ["Ils", "rester à la maison hier."],
    infinitive: "vouloir",
    options: ["ont voulu", "sont voulus", "ont voulué", "sont voulu"],
    correctAnswer: 0,
    explanation: "'Vouloir' est irrégulier. Le participe passé est 'voulu', avec l'auxiliaire 'avoir'.",
    encouragement: "Bravo ! L'effort porte ses fruits."
  },
];
