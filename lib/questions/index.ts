import type { Question } from "../types";
import { lenguaje } from "./lenguaje";
import { matematicas } from "./matematicas";
import { sistema } from "./sistema";
import { tecnicos } from "./tecnicos";

export const QUESTION_BANK: Question[] = [
  ...lenguaje,
  ...matematicas,
  ...sistema,
  ...tecnicos,
];

export const BANK_BY_AREA = {
  lenguaje,
  matematicas,
  sistema_electoral: sistema,
  tecnicos,
} as const;

export const EXAM_DISTRIBUTION = {
  lenguaje: 60,
  matematicas: 30,
  sistema_electoral: 40,
  tecnicos: 40,
} as const;

export const EXAM_TOTAL = 170;
export const EXAM_DURATION_MIN = 300;
