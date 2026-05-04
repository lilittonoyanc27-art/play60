export interface MemoryPair {
  id: number;
  spanish: string;
  translation: string;
  category: string;
}

export const MEMORY_DATA: MemoryPair[] = [
  { id: 1, spanish: "Voy", translation: "Գնում եմ", category: "IR" },
  { id: 2, spanish: "Vas", translation: "Գնում ես", category: "IR" },
  { id: 3, spanish: "Va", translation: "Նա գնում է", category: "IR" },
  { id: 4, spanish: "Vamos", translation: "Գնում ենք", category: "IR" },
  { id: 5, spanish: "Vengo", translation: "Գալիս եմ", category: "VENIR" },
  { id: 6, spanish: "Vienes", translation: "Գալիս ես", category: "VENIR" },
  { id: 7, spanish: "Viene", translation: "Նա գալիս է", category: "VENIR" },
  { id: 8, spanish: "Vienen", translation: "Գալիս են", category: "VENIR" },
  { id: 9, spanish: "Suelo", translation: "Սովորաբար (ես)", category: "SOLER" },
  { id: 10, spanish: "Solemos", translation: "Սովորաբար (մենք)", category: "SOLER" },
  { id: 11, spanish: "Casa", translation: "Տուն", category: "NOUNS" },
  { id: 12, spanish: "Cine", translation: "Կինոթատրոն", category: "NOUNS" },
  { id: 13, spanish: "Comer", translation: "Ուտել", category: "VERBS" },
  { id: 14, spanish: "Correr", translation: "Վազել", category: "VERBS" },
  { id: 15, spanish: "Tarde", translation: "Ուշ / Երեկո", category: "ADV" },
  { id: 16, spanish: "Ahora", translation: "Հիմա", category: "ADV" }
];

export interface MemoryLevel {
  level: number;
  pairsCount: number;
}

export const MEMORY_LEVELS: MemoryLevel[] = [
  { level: 1, pairsCount: 3 },
  { level: 2, pairsCount: 6 },
  { level: 3, pairsCount: 8 },
  { level: 4, pairsCount: 12 },
  { level: 5, pairsCount: 15 }
];
