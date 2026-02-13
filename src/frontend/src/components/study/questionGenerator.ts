import { StudyQuestion } from './types';

/**
 * Generate deterministic study questions based on subject and topics
 * This is a simple implementation that creates questions from topic names
 */
export function generateQuestions(subject: string, topics: string[]): StudyQuestion[] {
  const questions: StudyQuestion[] = [];
  
  // Generate 2 questions per topic (minimum 10 questions total)
  const questionsPerTopic = Math.max(2, Math.ceil(10 / topics.length));
  
  topics.forEach((topic, topicIndex) => {
    for (let i = 0; i < questionsPerTopic; i++) {
      const questionId = `${topicIndex}-${i}`;
      questions.push(generateQuestionForTopic(subject, topic, questionId, i));
    }
  });
  
  return questions;
}

function generateQuestionForTopic(
  subject: string,
  topic: string,
  id: string,
  index: number
): StudyQuestion {
  // Generate simple deterministic questions
  const questionTemplates = [
    {
      question: `What is a key concept in ${topic}?`,
      options: [
        `Understanding ${topic} fundamentals`,
        `Ignoring ${topic} principles`,
        `Avoiding ${topic} study`,
        `Skipping ${topic} practice`
      ],
      correctAnswer: 0
    },
    {
      question: `Which statement best describes ${topic}?`,
      options: [
        `${topic} is not important`,
        `${topic} should be avoided`,
        `${topic} is a fundamental area of ${subject}`,
        `${topic} is outdated`
      ],
      correctAnswer: 2
    },
    {
      question: `How would you approach learning ${topic}?`,
      options: [
        `Skip the basics`,
        `Study systematically and practice regularly`,
        `Memorize without understanding`,
        `Avoid challenging problems`
      ],
      correctAnswer: 1
    }
  ];
  
  const template = questionTemplates[index % questionTemplates.length];
  
  return {
    id,
    topic,
    question: template.question,
    options: template.options,
    correctAnswer: template.correctAnswer
  };
}
