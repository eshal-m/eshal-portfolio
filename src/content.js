// All of the words on the site live here. Edit this file to change the text.
// Photos go in src/assets/photos, paintings in src/assets/paintings (see README).

const GITHUB = 'https://github.com/eshal-m'

export const content = {
  name: { first: 'Eshal', last: 'Mirza' },
  tagline: 'Developer, researcher, painter',
  links: {
    resume: 'https://drive.google.com/file/d/1N4SZK-wDrCYv8N26i-gktE1QgY6iHLYo/view?usp=sharing',
    email: 'eshalmirza@gmail.com',
    linkedin: 'https://www.linkedin.com/in/eshal-mirza-245b3423a',
    github: GITHUB,
  },
  about: {
    eyebrow: 'About',
    heading: 'Hello, I\u2019m Eshal',
    paragraphs: [
      'I\u2019m a Computing student at Queen\u2019s University. I love using my creativity to build software, from personal projects to tools that support my research.',
      'Outside of code, I paint, sell my artwork, and love working with my community. Scroll down for more details!',
    ],
    photoAlts: [
      'Eshal standing outside in autumn leaves, wearing an I love QU shirt',
      'Eshal reading an old book between library shelves',
      'Close-up portrait of Eshal',
    ],
    cta: 'View r\u00e9sum\u00e9',
    facts: [
      { label: 'Studying', value: 'Computing at Queen\u2019s' },
      { label: 'Building', value: 'Software and research tools' },
      { label: 'Painting', value: 'Acrylic and watercolour, and I sell my work' },
    ],
  },
  experience: {
    eyebrow: 'Experience',
    heading: 'Where I\u2019ve worked and led',
    items: [
      {
        dates: 'August 2026 \u2013 Present',
        role: 'Undergraduate Research Assistant',
        org: 'Berman Lab, Queen\u2019s University',
        summary:
          'I develop, train and evaluate an AI model that classifies bladder cancer subtypes from histology images, intended for deployment on Visiopharm, a platform used by 1,500+ pathologists. I also build Python, R and MATLAB workflows that turn clinical data into clean datasets for analysis.',
      },
      {
        dates: 'Summer 2026',
        role: 'Senior Counsellor',
        org: 'The Steam Project, Toronto',
        summary:
          'I co-led a classroom of 15\u201320 children and helped them build STEM projects, adapting activities to different learning styles.',
      },
      {
        dates: '2022 \u2013 2025',
        role: 'Software Developer and Teacher',
        org: 'Montessori Experience Inc., Richmond Hill',
        summary:
          'I taught English, math and coding to students aged 3\u201316, and wrote Python and SQL tools for file organization and progress tracking that streamlined lesson planning for 80+ students.',
      },
      {
        dates: 'Summer 2024',
        role: 'Parliamentary Intern',
        org: 'Office of Leah Taylor Roy, MP, Richmond Hill',
        summary:
          'I supported policy research and community events, and spoke with 500+ constituents in person to connect them with resources. I also worked as a youth activist for UNU-INWEH, a United Nations branch.',
      },
      {
        dates: 'September 2026 \u2013 Present',
        role: 'Vice President',
        org: 'Queen\u2019s Pakistani Student Association',
        summary:
          'I plan events with hundreds of attendees that bring a cultural community together. I help organize team meetings and planning, and the role relies heavily on communication.',
      },
      {
        dates: 'September 2026 \u2013 Present',
        role: 'Equity Relations and Outreach Coordinator',
        org: 'Queen\u2019s Computing Student Association',
        summary:
          'I help plan events that build relationships across the Queen\u2019s Computing community and make sure everyone has a voice. I also reach out to other clubs and professors and keep those connections going.',
      },
    ],
  },
  skills: {
    eyebrow: 'Technical skills',
    groups: [
      { title: 'Languages', items: ['Python', 'Java', 'JavaScript', 'R', 'MATLAB', 'Bash', 'C', 'C++', 'SQL'] },
      { title: 'Frameworks and libraries', items: ['React', 'Node.js', 'Express', 'FastAPI', 'Three.js', 'PyTorch', 'Pygame'] },
      { title: 'Tools and platforms', items: ['VS Code', 'Git', 'GitHub', 'Docker', 'vLLM', 'Google Gemini API', 'Google Cloud Vision', 'ElevenLabs'] },
    ],
  },
  projects: {
    eyebrow: 'Selected work',
    heading: 'Projects',
    paintMixer: {
      label: 'Project 01',
      title: 'Paint Mixer',
      description:
        'I\u2019m a painter, so I built the tool I wished I had. I mapped the colour codes of six acrylic paints, and Paint Mixer lets you pick any colour from a photo and tells you how to mix it from them. Instead of averaging RGB values, it models pigment mixing as a weighted geometric blend, which is closer to how real paint behaves, and uses a randomized local search to find the best combination. I tested it with 15+ people using real paint. The paintings here are some of mine.',
      tags: 'Python, Pygame',
      cta: 'Check GitHub',
      href: GITHUB,
    },
    paintingAlts: [
      'Painting of a person sitting on a bench by a sparkling lake, framed by sunlit trees',
      'Painting of a sunset over blue mountains above a hillside of pink flowers',
      'Painting of a stone archway opening onto a balcony with flowers and the sea beyond',
      'Painting of a person in a blue turban looking across the water at a golden temple',
      'Painting of a pomegranate and a cut wedge on a soft teal background',
      'Ink and watercolour sketch of a yellow scooter parked by a blue door and a stone wall',
    ],
  },
  room: {
    label: 'Project 02',
    title: 'Room Designer',
    description:
      'I built Room Designer to picture a room before moving into university. You place furniture in an interactive 3D room with drag and drop. Describe a layout in plain language and Google Gemini arranges it, upload a photo and Google Cloud Vision finds the furniture, or just speak your request using ElevenLabs voice input. It is a full-stack app, and the API keys stay on the backend server for security.',
    tags: 'React, Three.js, Node.js, Express',
    cta: 'Check GitHub',
    href: GITHUB,
  },
  contact: {
    eyebrow: 'Contact',
    heading: 'Let\u2019s talk',
    message: 'My inbox is always open.',
    footer: '\u00a9 2026 Eshal Mirza',
  },
}
