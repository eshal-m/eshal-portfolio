// All of the words on the site live here. Edit this file to change the text.
// Photos go in src/assets/photos, paintings in src/assets/paintings (see README).

export const content = {
  name: { first: 'Eshal', last: 'Mirza' },
  tagline: 'Developer, researcher, painter',
  links: {
    resume: '#',
    email: 'you@example.com',
    linkedin: '#',
    github: '#',
  },
  about: {
    eyebrow: 'About',
    heading: 'Hello, I\u2019m Eshal',
    paragraphs: [
      'Placeholder text. This is where a short, warm introduction goes: what you study, what you build, and what you paint when the laptop is closed.',
      'The rest of the journey (projects, gallery, experience, contact) will unfold below this scene.',
    ],
    cta: 'View r\u00e9sum\u00e9',
    facts: [
      { label: 'Studying', value: 'Your program here' },
      { label: 'Building', value: 'What you make' },
      { label: 'Painting', value: 'Acrylic on canvas' },
    ],
  },
  experience: {
    eyebrow: 'Experience',
    heading: 'Where I\u2019ve worked and led',
    items: [1, 2, 3, 4].map(() => ({
      dates: 'Dates here',
      role: 'Role title',
      org: 'Organization name',
      summary: 'A short line about what you did and what you achieved. Two sentences is plenty.',
    })),
  },
  skills: {
    eyebrow: 'Technical skills',
    groups: [
      { title: 'Languages', items: ['Language one', 'Language two', 'Language three', 'Language four', 'Language five'] },
      { title: 'Frameworks and libraries', items: ['Framework one', 'Framework two', 'Framework three', 'Framework four', 'Framework five'] },
      { title: 'Tools and platforms', items: ['Tool one', 'Tool two', 'Tool three', 'Tool four', 'Tool five'] },
    ],
  },
  projects: {
    eyebrow: 'Selected work',
    heading: 'Projects',
    paintMixer: {
      label: 'Project 01',
      title: 'Paint Mixer',
      description:
        'Placeholder description. Explain what the project is, who it is for, and how it works. A short paragraph about the problem it solves and what you enjoyed most about building it.',
      tags: 'Language, framework, tools',
    },
  },
  room: {
    label: 'Project 02',
    title: 'Room Designer',
    description:
      'Placeholder description. Explain what the project is, who it is for, and how it works. Share the idea behind it and the part you are proudest of.',
    tags: 'Language, framework, tools',
    cta: 'View project',
    href: '#',
  },
  contact: {
    eyebrow: 'Contact',
    heading: 'Let\u2019s talk',
    message: 'Whether it\u2019s an internship, a project, or just to say hello, my inbox is always open.',
    footer: '\u00a9 2026 Eshal Mirza',
  },
}
