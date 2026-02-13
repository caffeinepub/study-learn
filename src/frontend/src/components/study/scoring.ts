import { StudyAnswer } from './types';

/**
 * Calculate the number of correct answers from a list of answers
 */
export function calculateCorrectCount(answers: StudyAnswer[]): number {
  return answers.filter(a => a.isCorrect).length;
}

/**
 * Calculate accuracy percentage rounded to nearest integer
 * Returns 0 if no questions were answered
 */
export function calculateAccuracyPercent(correctCount: number, totalCount: number): number {
  if (totalCount === 0) {
    return 0;
  }
  return Math.round((correctCount / totalCount) * 100);
}

/**
 * Check if an answer is correct
 */
export function isAnswerCorrect(selectedAnswer: number, correctAnswer: number): boolean {
  return selectedAnswer === correctAnswer;
}
