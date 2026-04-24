// Chapter-wise course content structure
export const chapters = [
  {
    id: 1,
    title: 'Introduction to Environmental Science',
    description: 'Learn the fundamentals of environmental science and sustainability',
    order: 1,
    lessons: [
      {
        id: 1,
        type: 'video',
        title: 'What is Environmental Science?',
        duration: '15 min',
        videoUrl: '#',
        description: 'Introduction to the field of environmental science and its importance',
        completed: false,
      },
      {
        id: 2,
        type: 'notes',
        title: 'Key Concepts Summary',
        duration: '5 min',
        content: `
# Key Concepts in Environmental Science

## What is Environmental Science?
Environmental science is an interdisciplinary field that integrates physical, biological, and information sciences to study the environment and solve environmental problems.

## Core Principles:
1. **Sustainability**: Meeting present needs without compromising future generations
2. **Ecosystem Balance**: Understanding how natural systems work
3. **Conservation**: Protecting natural resources
4. **Pollution Control**: Reducing harmful impacts on the environment

## Important Terms:
- **Ecosystem**: A community of living organisms interacting with their environment
- **Biodiversity**: Variety of life in a particular habitat
- **Carbon Footprint**: Total greenhouse gas emissions caused by an individual
        `,
        completed: false,
      },
      {
        id: 3,
        type: 'quiz',
        title: 'Chapter 1 Quiz',
        duration: '10 min',
        questions: [
          {
            id: 1,
            question: 'What is the main goal of environmental science?',
            options: [
              'To study only plants and animals',
              'To understand and solve environmental problems',
              'To focus only on pollution',
              'To study weather patterns'
            ],
            correct: 1,
          },
          {
            id: 2,
            question: 'What does sustainability mean?',
            options: [
              'Using all resources immediately',
              'Meeting present needs without compromising future generations',
              'Only using renewable energy',
              'Stopping all development'
            ],
            correct: 1,
          },
          {
            id: 3,
            question: 'What is biodiversity?',
            options: [
              'The number of trees in a forest',
              'Variety of life in a particular habitat',
              'The amount of water in an ecosystem',
              'The temperature of the environment'
            ],
            correct: 1,
          },
        ],
        completed: false,
      },
    ],
    game: 'resource-tycoon',
    xpReward: 100,
  },
  {
    id: 2,
    title: 'Pollution and Its Effects',
    description: 'Understand different types of pollution and their impact on the environment',
    order: 2,
    lessons: [
      {
        id: 4,
        type: 'video',
        title: 'Air Pollution Explained',
        duration: '20 min',
        videoUrl: '#',
        description: 'Learn about air pollution sources, effects, and solutions',
        completed: false,
      },
      {
        id: 5,
        type: 'video',
        title: 'Water Pollution',
        duration: '18 min',
        videoUrl: '#',
        description: 'Understanding water pollution and its consequences',
        completed: false,
      },
      {
        id: 6,
        type: 'notes',
        title: 'Pollution Types',
        duration: '8 min',
        content: `
# Types of Pollution

## 1. Air Pollution
- **Sources**: Vehicle emissions, industrial processes, burning fossil fuels
- **Effects**: Respiratory diseases, climate change, acid rain
- **Solutions**: Use renewable energy, reduce vehicle use, plant trees

## 2. Water Pollution
- **Sources**: Industrial waste, agricultural runoff, sewage
- **Effects**: Contaminated drinking water, harm to aquatic life
- **Solutions**: Proper waste treatment, reduce chemical use

## 3. Soil Pollution
- **Sources**: Pesticides, industrial waste, improper disposal
- **Effects**: Reduced soil fertility, contaminated crops
- **Solutions**: Organic farming, proper waste management

## 4. Noise Pollution
- **Sources**: Traffic, construction, industrial activities
- **Effects**: Hearing loss, stress, sleep disturbance
- **Solutions**: Noise barriers, quieter equipment
        `,
        completed: false,
      },
      {
        id: 7,
        type: 'quiz',
        title: 'Pollution Quiz',
        duration: '12 min',
        questions: [
          {
            id: 4,
            question: 'What is the main source of air pollution in cities?',
            options: [
              'Trees',
              'Vehicle emissions',
              'Rain',
              'Birds'
            ],
            correct: 1,
          },
          {
            id: 5,
            question: 'How can we reduce water pollution?',
            options: [
              'Dump waste in rivers',
              'Proper waste treatment',
              'Use more chemicals',
              'Ignore the problem'
            ],
            correct: 1,
          },
        ],
        completed: false,
      },
    ],
    game: 'pollution-lab',
    xpReward: 150,
  },
  {
    id: 3,
    title: 'Ecosystems and Biodiversity',
    description: 'Explore ecosystems and the importance of biodiversity',
    order: 3,
    lessons: [
      {
        id: 8,
        type: 'video',
        title: 'Ecosystem Basics',
        duration: '18 min',
        videoUrl: '#',
        description: 'Understanding how ecosystems function',
        completed: false,
      },
      {
        id: 9,
        type: 'notes',
        title: 'Biodiversity Notes',
        duration: '6 min',
        content: `
# Ecosystems and Biodiversity

## What is an Ecosystem?
An ecosystem is a community of living organisms (plants, animals, microbes) interacting with their non-living environment (air, water, soil).

## Types of Ecosystems:
1. **Forest Ecosystems**: Dense tree cover, high biodiversity
2. **Aquatic Ecosystems**: Oceans, rivers, lakes
3. **Grassland Ecosystems**: Open areas with grasses
4. **Desert Ecosystems**: Low rainfall, adapted species

## Importance of Biodiversity:
- **Ecosystem Stability**: More diverse ecosystems are more stable
- **Medical Benefits**: Many medicines come from plants
- **Food Security**: Diverse crops ensure food supply
- **Climate Regulation**: Forests absorb CO2

## Threats to Biodiversity:
- Habitat destruction
- Climate change
- Pollution
- Overexploitation
        `,
        completed: false,
      },
      {
        id: 10,
        type: 'quiz',
        title: 'Ecosystem Quiz',
        duration: '15 min',
        questions: [
          {
            id: 6,
            question: 'What is an ecosystem?',
            options: [
              'Only plants',
              'Community of living and non-living things',
              'Only animals',
              'Just the weather'
            ],
            correct: 1,
          },
        ],
        completed: false,
      },
    ],
    game: 'ecosystem-builder',
    xpReward: 200,
  },
  {
    id: 4,
    title: 'Climate Change',
    description: 'Understanding climate change causes, effects, and solutions',
    order: 4,
    lessons: [
      {
        id: 11,
        type: 'video',
        title: 'Climate Change Basics',
        duration: '22 min',
        videoUrl: '#',
        description: 'Introduction to climate change and global warming',
        completed: false,
      },
      {
        id: 12,
        type: 'notes',
        title: 'Climate Change Notes',
        duration: '10 min',
        content: `
# Climate Change

## What is Climate Change?
Long-term changes in temperature and weather patterns, primarily caused by human activities.

## Causes:
- Burning fossil fuels (coal, oil, gas)
- Deforestation
- Industrial processes
- Agriculture

## Effects:
- Rising sea levels
- Extreme weather events
- Melting ice caps
- Species extinction

## Solutions:
- Use renewable energy
- Reduce carbon footprint
- Plant trees
- Support green policies
        `,
        completed: false,
      },
    ],
    game: 'disaster-simulator',
    xpReward: 180,
  },
];

export const getChapterById = (id) => {
  return chapters.find(chapter => chapter.id === id);
};

export const getLessonById = (chapterId, lessonId) => {
  const chapter = getChapterById(chapterId);
  if (!chapter) return null;
  return chapter.lessons.find(lesson => lesson.id === lessonId);
};

