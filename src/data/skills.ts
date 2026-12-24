export interface SkillItem {
  name: string
  note?: string
  primary?: boolean
}

export interface SkillGroup {
  id: string
  index: string
  category: string
  summary: string
  items: SkillItem[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend-mobile',
    index: '01',
    category: 'Frontend',
    summary: 'Building structured, styled, and interactive web interfaces.',
    items: [
      { name: 'HTML', note: 'Markup', primary: true },
      { name: 'CSS', note: 'Styling', primary: true },
      { name: 'JavaScript', note: 'Primary', primary: true },
      { name: 'React', note: 'Primary', primary: true },
      { name: 'Tailwind', note: 'CSS framework' },
      { name: 'Bootstrap', note: 'CSS framework' },
    ],
  },
  {
    id: 'backend-data',
    index: '02',
    category: 'Backend & Systems',
    summary: 'Building applications, APIs, and data-backed systems.',
    items: [
      { name: '.NET', note: 'Framework', primary: true },
      { name: 'C#', note: 'Primary', primary: true },
      { name: 'Python', note: 'Programming' },
      { name: 'SQL', note: 'Database' },
      { name: 'API', note: 'REST services' },
      { name: 'Machine Learning', note: 'AI' },
      { name: 'Deep Learning', note: 'AI' },
    ],
  },
  {
    id: 'tooling-craft',
    index: '03',
    category: 'Tooling & Craft',
    summary: 'Version control, workflows, and JavaScript tooling.',
    items: [
      { name: 'Git', note: 'Version control', primary: true },
      { name: 'GitHub', note: 'Workflow', primary: true },
      { name: 'Node.js', note: 'Runtime', primary: true },
      { name: 'Vite', note: 'Build tool' },
      { name: 'VS Code', note: 'Editor' },
      { name: 'Microsoft Visual Studio', note: 'IDE' },
      { name: 'Cursor', note: 'AI editor' },
    ],
  },
]
