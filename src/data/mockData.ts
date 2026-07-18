export const roles = [
  {
    id: 'swe',
    name: 'SOFTWARE ENGINEER',
    question: 'How would you design a notification system that serves millions of users?',
    rubrics: [
      { name: 'Technical Depth', score: 88, status: 'Strong' },
      { name: 'Problem Solving', score: 82, status: 'Strong' },
      { name: 'Trade-offs', score: 65, status: 'Developing' },
      { name: 'Communication', score: 75, status: 'Improving' }
    ],
    feedback: [
      "Your problem decomposition is strong, but your answers often jump into implementation before clarifying constraints.",
      "Consider explicitly stating your assumptions about scale before diving into database choices."
    ],
    benchmark: 78,
    target: 85
  },
  {
    id: 'pm',
    name: 'PRODUCT MANAGER',
    question: 'Usage dropped 20% after a redesign. How would you investigate the problem?',
    rubrics: [
      { name: 'Product Thinking', score: 85, status: 'Strong' },
      { name: 'Structured Reasoning', score: 72, status: 'Improving' },
      { name: 'Prioritization', score: 68, status: 'Developing' },
      { name: 'Communication', score: 90, status: 'Exceptional' }
    ],
    feedback: [
      "Great structured approach, but ensure you segment the user base before forming hypotheses.",
      "Don't forget to tie the metric drop back to the core business objectives."
    ],
    benchmark: 81,
    target: 88
  },
  {
    id: 'data',
    name: 'DATA ANALYST',
    question: 'A company\'s conversion rate declined while traffic increased. How would you investigate?',
    rubrics: [
      { name: 'Analytical Thinking', score: 88, status: 'Strong' },
      { name: 'Hypothesis Formation', score: 76, status: 'Improving' },
      { name: 'Metrics', score: 82, status: 'Strong' },
      { name: 'Communication', score: 70, status: 'Developing' }
    ],
    feedback: [
      "You correctly identified the likely cause as low-quality top-of-funnel traffic.",
      "Improve your explanation of how you would validate this using cohort analysis."
    ],
    benchmark: 75,
    target: 80
  },
  {
    id: 'marketing',
    name: 'MARKETING',
    question: 'You have a limited budget to launch a new product among college students. How would you allocate it?',
    rubrics: [
      { name: 'Audience Insight', score: 92, status: 'Exceptional' },
      { name: 'Channel Strategy', score: 85, status: 'Strong' },
      { name: 'Creativity', score: 78, status: 'Improving' },
      { name: 'Measurement', score: 65, status: 'Developing' }
    ],
    feedback: [
      "Excellent understanding of the target demographic and creative grassroots strategies.",
      "Ensure you define clear KPIs for each channel to measure the ROI effectively."
    ],
    benchmark: 84,
    target: 85
  }
];
