export interface Subject {
  id: string;
  label: string;
  description: string;
  topics: string[];
  icon: string;
}

export const SUBJECTS: Subject[] = [
  {
    id: 'math',
    label: 'Math',
    description: 'Numbers, equations, and problem solving',
    icon: '📐',
    topics: [
      'Algebra',
      'Geometry',
      'Trigonometry',
      'Calculus',
      'Statistics',
      'Probability',
      'Linear Equations',
      'Quadratic Equations',
      'Functions',
      'Graphing'
    ]
  },
  {
    id: 'social-studies',
    label: 'Social Studies',
    description: 'History, geography, and cultures',
    icon: '🌍',
    topics: [
      'World History',
      'US History',
      'Geography',
      'Civics',
      'Economics',
      'Government',
      'Ancient Civilizations',
      'Modern History',
      'Cultural Studies',
      'Political Science'
    ]
  },
  {
    id: 'english-lit',
    label: 'English Lit.',
    description: 'Literature, writing, and analysis',
    icon: '📚',
    topics: [
      'Poetry Analysis',
      'Novel Study',
      'Shakespeare',
      'Literary Devices',
      'Essay Writing',
      'Grammar',
      'Vocabulary',
      'Reading Comprehension',
      'Creative Writing',
      'Critical Analysis'
    ]
  },
  {
    id: 'science',
    label: 'Science',
    description: 'Biology, chemistry, physics, and more',
    icon: '🔬',
    topics: [
      'Biology',
      'Chemistry',
      'Physics',
      'Earth Science',
      'Astronomy',
      'Ecology',
      'Human Body',
      'Scientific Method',
      'Lab Safety',
      'Environmental Science'
    ]
  }
];

export const GRADE_LEVELS = [
  { value: '6', label: '6th Grade' },
  { value: '7', label: '7th Grade' },
  { value: '8', label: '8th Grade' },
  { value: '9', label: '9th Grade' },
  { value: '10', label: '10th Grade' },
  { value: '11', label: '11th Grade' },
  { value: '12', label: '12th Grade' },
  { value: 'college', label: 'College' }
];

export function getSubjectById(id: string): Subject | undefined {
  return SUBJECTS.find(s => s.id === id);
}
