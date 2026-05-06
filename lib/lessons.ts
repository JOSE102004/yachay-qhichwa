export interface VocabularyItem {
  quechua: string;
  spanish: string;
  pronunciation?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  level: "Básico" | "Intermedio";
  category: "Saludos" | "Números" | "Frases" | "Vocabulario";
  vocabulary: VocabularyItem[];
  culturalNotes: string;
  quiz: QuizQuestion[];
}

export const lessons: Lesson[] = [
  {
    id: "1",
    title: "Saludos Básicos",
    description: "Aprende a decir hola y los saludos fundamentales en Quechua.",
    level: "Básico",
    category: "Saludos",
    vocabulary: [
      { quechua: "Rimaykullayki", spanish: "Hola / Te saludo", pronunciation: "ree-my-koo-yay-kee" },
      { quechua: "Allin p'unchay", spanish: "Buenos días", pronunciation: "ah-yeen poon-chai" },
      { quechua: "Allin suka", spanish: "Buenas tardes", pronunciation: "ah-yeen soo-ka" },
      { quechua: "Allin tuta", spanish: "Buenas noches", pronunciation: "ah-yeen too-ta" },
      { quechua: "Añay", spanish: "Gracias", pronunciation: "ah-nyai" },
    ],
    culturalNotes: "En la cultura Quechua, los saludos son profundamente respetuosos. 'Rimaykullayki' significa literalmente 'Te hablo con respeto'.",
    quiz: [
      {
        id: "q1",
        question: "¿Cómo se dice 'Buenos días' en Quechua?",
        options: ["Allin tuta", "Allin p'unchay", "Añay", "Rimaykullayki"],
        correctAnswer: "Allin p'unchay",
      },
    ],
  },
  {
    id: "2",
    title: "Números del 1 al 10",
    description: "Domina el conteo básico en Quechua.",
    level: "Básico",
    category: "Números",
    vocabulary: [
      { quechua: "Huk", spanish: "Uno" },
      { quechua: "Iskay", spanish: "Dos" },
      { quechua: "Kimsa", spanish: "Tres" },
      { quechua: "Tawa", spanish: "Cuatro" },
      { quechua: "Pichqa", spanish: "Cinco" },
      { quechua: "Suqta", spanish: "Seis" },
      { quechua: "Qanchis", spanish: "Siete" },
      { quechua: "Pusaq", spanish: "Ocho" },
      { quechua: "Isqon", spanish: "Nueve" },
      { quechua: "Chunka", spanish: "Diez" },
    ],
    culturalNotes: "El sistema de conteo andino se registraba históricamente mediante Quipus (cuerdas con nudos).",
    quiz: [
      {
        id: "q2",
        question: "¿Qué número es 'Kimsa' en Quechua?",
        options: ["Uno", "Dos", "Tres", "Cuatro"],
        correctAnswer: "Tres",
      },
    ],
  },
];

export async function getLessons() {
  // Simulate API delay
  return new Promise<Lesson[]>((resolve) => {
    setTimeout(() => resolve(lessons), 100);
  });
}

export async function getLessonById(id: string) {
  const lesson = lessons.find((l) => l.id === id);
  return new Promise<Lesson | undefined>((resolve) => {
    setTimeout(() => resolve(lesson), 100);
  });
}
