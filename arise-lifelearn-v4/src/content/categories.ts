// The 11 main LifeLearn categories. Lessons live in content/lessons/ and link by categoryId and topicId.
import type { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'home-daily-skills', title: 'Home & Daily Skills', icon: '🏠', difficulty: 'Beginner', estimatedMinutes: 150,
    description: 'Manage your time, keep your home clean and handle everyday tasks with confidence.',
    topics: [
      { id: 'time-management', title: 'Time management', subtopics: ['Setting priorities', 'Daily planning', 'Avoiding procrastination'] },
      { id: 'cleaning-organizing', title: 'Cleaning and organizing', subtopics: ['Cleaning order', 'Decluttering', 'Storage basics'] },
      { id: 'home-maintenance', title: 'Basic home maintenance', subtopics: ['Monthly home checks', 'Simple repairs', 'When to call a professional'] },
      { id: 'laundry-clothing-care', title: 'Laundry and clothing care', subtopics: ['Care labels', 'Sorting laundry', 'Drying and storing'] },
      { id: 'grocery-shopping', title: 'Grocery shopping', subtopics: ['Meal planning', 'Comparing prices', 'Avoiding food waste'] },
    ],
  },
  {
    id: 'cooking-skills', title: 'Cooking Skills', icon: '🍳', difficulty: 'Beginner', estimatedMinutes: 180,
    description: 'Cook safe, simple meals and store food properly.',
    topics: [
      { id: 'kitchen-safety', title: 'Kitchen safety', subtopics: ['Safe knife use', 'Hot surfaces', 'Kitchen fire safety'] },
      { id: 'ingredients', title: 'Understanding ingredients', subtopics: ['Basic pantry items', 'Fresh vs packaged', 'Reading food labels'] },
      { id: 'cooking-methods', title: 'Basic cooking methods', subtopics: ['Boiling', 'Frying', 'Baking'] },
      { id: 'simple-meals', title: 'Preparing simple meals', subtopics: ['One-pan meals', 'Breakfast ideas', 'Simple salads'] },
      { id: 'food-storage', title: 'Food storage and hygiene', subtopics: ['Fridge temperatures', 'Leftovers', 'Food hygiene'] },
    ],
  },
  {
    id: 'money-financial-basics', title: 'Money & Financial Basics', icon: '💰', difficulty: 'Intermediate', estimatedMinutes: 210,
    description: 'Understand money, build a budget, save and avoid debt traps.',
    topics: [
      { id: 'understanding-money', title: 'Understanding money', subtopics: ['Income and expenses', 'Needs and wants', 'Cash flow'] },
      { id: 'monthly-budget', title: 'Creating a monthly budget', subtopics: ['Making a budget', 'Tracking spending', 'Adjusting the plan'] },
      { id: 'saving-money', title: 'Saving money', subtopics: ['Emergency fund', 'Saving goals', 'Automatic saving'] },
      { id: 'bank-accounts', title: 'Understanding bank accounts', subtopics: ['Opening an account', 'Debit and credit cards', 'Reading statements'] },
      { id: 'interest-loans', title: 'Understanding interest and loans', subtopics: ['Simple interest', 'Loan repayments', 'Avoiding debt traps'] },
    ],
  },
  {
    id: 'health-first-aid', title: 'Health & First Aid', icon: '❤️', difficulty: 'Beginner', estimatedMinutes: 170,
    description: 'Build healthy habits and learn how to respond to common injuries and emergencies.',
    topics: [
      { id: 'personal-hygiene', title: 'Personal hygiene', subtopics: ['Handwashing', 'Oral care', 'Sleep hygiene'] },
      { id: 'healthy-eating', title: 'Healthy eating basics', subtopics: ['Balanced plate', 'Water intake', 'Reading food labels'] },
      { id: 'physical-activity', title: 'Physical activity', subtopics: ['Daily movement', 'Stretching', 'Starting safely'] },
      { id: 'first-aid-awareness', title: 'Basic first-aid awareness', subtopics: ['Cuts and burns', 'Choking basics', 'First-aid kit'] },
      { id: 'medical-emergencies', title: 'Recognizing medical emergencies', subtopics: ['Warning signs', 'Calling for help', 'Information to share'] },
    ],
  },
  {
    id: 'education-study-skills', title: 'Education & Study Skills', icon: '📚', difficulty: 'Beginner', estimatedMinutes: 160,
    description: 'Take better notes, study with a plan and prepare well for exams.',
    topics: [
      { id: 'note-taking', title: 'Effective note-taking', subtopics: ['Cornell method', 'Summaries', 'Key words'] },
      { id: 'study-time', title: 'Time management for studying', subtopics: ['Study schedules', 'Focus breaks', 'Avoiding distractions'] },
      { id: 'memory-techniques', title: 'Memory techniques', subtopics: ['Spaced repetition', 'Mnemonics', 'Active recall'] },
      { id: 'exam-preparation', title: 'Exam preparation', subtopics: ['Revision plans', 'Practice tests', 'Exam day routine'] },
      { id: 'research-skills', title: 'Research skills', subtopics: ['Reliable sources', 'Notes from sources', 'Citing sources'] },
    ],
  },
  {
    id: 'career-workplace', title: 'Career & Workplace Skills', icon: '💼', difficulty: 'Intermediate', estimatedMinutes: 200,
    description: 'Prepare a resume, handle interviews and act professionally at work.',
    topics: [
      { id: 'resume', title: 'Resume preparation', subtopics: ['Structure', 'Action verbs', 'Tailoring to a job'] },
      { id: 'interview', title: 'Interview preparation', subtopics: ['Common questions', 'STAR method', 'Follow-up'] },
      { id: 'workplace-professionalism', title: 'Workplace professionalism', subtopics: ['Punctuality', 'Dress code', 'Professional communication'] },
      { id: 'teamwork', title: 'Teamwork', subtopics: ['Sharing tasks', 'Giving feedback', 'Listening to others'] },
      { id: 'professional-email', title: 'Email writing', subtopics: ['Subject lines', 'Tone', 'Closing politely'] },
    ],
  },
  {
    id: 'communication-skills', title: 'Communication Skills', icon: '🗣️', difficulty: 'Intermediate', estimatedMinutes: 170,
    description: 'Listen well, speak with confidence and handle disagreements calmly.',
    topics: [
      { id: 'active-listening', title: 'Active listening', subtopics: ['Paraphrasing', 'Asking good questions', 'Avoiding interruptions'] },
      { id: 'public-speaking', title: 'Public speaking', subtopics: ['Preparing a talk', 'Managing nerves', 'Structuring ideas'] },
      { id: 'body-language', title: 'Body language', subtopics: ['Eye contact', 'Posture', 'Gestures'] },
      { id: 'conflict-resolution', title: 'Conflict resolution', subtopics: ['Staying calm', 'Using I statements', 'Finding compromise'] },
      { id: 'effective-conversation', title: 'Effective conversation', subtopics: ['Starting talks', 'Small talk', 'Ending politely'] },
    ],
  },
  {
    id: 'languages', title: 'Languages', icon: '🌍', difficulty: 'Beginner', estimatedMinutes: 200,
    description: 'Build English vocabulary, grammar and everyday conversation skills.',
    topics: [
      { id: 'english-vocabulary', title: 'English vocabulary', subtopics: ['Word families', 'Context clues', 'Flashcards'] },
      { id: 'basic-grammar', title: 'Basic grammar', subtopics: ['Simple tenses', 'Articles', 'Sentence structure'] },
      { id: 'everyday-conversations', title: 'Everyday conversations', subtopics: ['Greetings', 'Shopping', 'Asking directions'] },
      { id: 'pronunciation', title: 'Pronunciation', subtopics: ['Word stress', 'Common sounds', 'Practice with audio'] },
      { id: 'reading-writing', title: 'Reading and writing', subtopics: ['Short texts', 'Short messages', 'Proofreading'] },
    ],
  },
  {
    id: 'creative-skills', title: 'Creative Skills', icon: '🎨', difficulty: 'Beginner', estimatedMinutes: 180,
    description: 'Explore drawing, writing, photography, design and creative thinking.',
    topics: [
      { id: 'drawing-basics', title: 'Drawing basics', subtopics: ['Lines and shapes', 'Shading', 'Perspective basics'] },
      { id: 'creative-writing', title: 'Creative writing', subtopics: ['Story structure', 'Describing scenes', 'Editing'] },
      { id: 'photography-basics', title: 'Photography basics', subtopics: ['Framing', 'Light', 'Composition'] },
      { id: 'design-fundamentals', title: 'Design fundamentals', subtopics: ['Colour', 'Balance', 'Contrast'] },
      { id: 'creative-thinking', title: 'Creative thinking', subtopics: ['Brainstorming', 'Idea mapping', 'Small experiments'] },
    ],
  },
  {
    id: 'safety-emergency', title: 'Safety & Emergency Skills', icon: '🚨', difficulty: 'Beginner', estimatedMinutes: 150,
    description: 'Stay safe at home, on the road and in an emergency.',
    topics: [
      { id: 'home-safety', title: 'Home safety', subtopics: ['Locks', 'Electrical safety', 'Child-proofing basics'] },
      { id: 'road-safety', title: 'Road safety', subtopics: ['Crossing roads', 'Helmets', 'Avoiding distractions'] },
      { id: 'fire-safety', title: 'Fire safety', subtopics: ['Smoke alarms', 'Escape plans', 'Extinguisher basics'] },
      { id: 'emergency-preparedness', title: 'Emergency contacts and preparedness', subtopics: ['Emergency contacts', 'Emergency kit', 'Family meeting point'] },
      { id: 'emergency-response', title: 'Emergency response awareness', subtopics: ['Staying calm', 'Calling for help', 'Following instructions'] },
    ],
  },
  {
    id: 'digital-cyber-safety', title: 'Digital & Cyber Safety', icon: '🔐', difficulty: 'Beginner', estimatedMinutes: 140,
    description: 'Protect your passwords, spot scams and keep your online life private.',
    topics: [
      { id: 'password-security', title: 'Password security', subtopics: ['Strong passwords', 'Password managers', 'Two-factor authentication'] },
      { id: 'phishing', title: 'Identifying phishing messages', subtopics: ['Suspicious links', 'Urgent messages', 'Checking senders'] },
      { id: 'safe-browsing', title: 'Safe internet browsing', subtopics: ['Secure websites', 'Downloads', 'Public Wi-Fi'] },
      { id: 'social-media-privacy', title: 'Social media privacy', subtopics: ['Privacy settings', 'Sharing personal details', 'Tagging'] },
      { id: 'online-scams', title: 'Recognizing online scams', subtopics: ['Fake offers', 'Payment scams', 'Reporting scams'] },
    ],
  },
];
