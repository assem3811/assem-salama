export const brand = {
  name: '3asemTech',
  tagline: 'Engineering Digital Solutions. Building Intelligent Businesses.',
  email: 'assem.salama@icloud.com',
  phone: '+201277859970',
  location: 'Alexandria, Egypt',
  availability: 'Availability upon inquiry',
  linkedin: 'https://linkedin.com/in/assem-salama',
  github: 'https://github.com/assem3811',
  whatsappNumber: '', // Add country code and digits only when ready to publish WhatsApp.
  siteUrl: '', // Add the canonical domain before publishing sitemap metadata.
};

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const services = [
  {
    number: '01', title: 'Software Engineering', key: 'engineering',
    description: 'Build reliable, scalable, and maintainable software applications designed around your business requirements.',
    items: ['Backend development', 'Spring Boot development', 'Node.js development', 'React.js development', 'Full-stack web applications', 'REST API development', 'Third-party integrations', 'Custom software solutions'],
  },
  {
    number: '02', title: 'Business & E-commerce', key: 'commerce',
    description: 'Build and connect the digital systems that help your business operate efficiently and deliver better customer experiences.',
    items: ['WordPress development', 'E-commerce solutions', 'WooCommerce where applicable', 'CRM implementation', 'CRM customization', 'Business system integrations', 'Workflow optimization'],
  },
  {
    number: '03', title: 'AI & Intelligent Automation', key: 'ai',
    description: 'Explore practical AI and automation opportunities to reduce repetitive work and create smarter customer experiences.',
    items: ['AI agent development', 'AI chatbots', 'RAG-powered knowledge assistants', 'Intelligent workflow automation', 'CRM & AI integrations', 'Business process automation'],
  },
];

export const projects = [
  {
    id: 'farah-store', name: 'Farah Store E-commerce Website', category: 'Client project',
    type: 'client', url: 'https://farahstore.shop/', description: 'A WordPress e-commerce website developed for a client, now live at Farah Store.',
    details: 'A client e-commerce project built with WordPress. The live store includes a searchable product catalog, category and price filters, and shopping cart. Visit the site to see the current storefront.',
    technologies: ['WordPress', 'WooCommerce', 'E-commerce'], visual: 'screenshot',
  },
  // Add personal AI demos here after the implementations exist and are ready to show.
  // Keep experimental work labeled as a personal demo and list only implemented features.
];

export const technologyGroups = [
  { name: 'Backend', items: ['Java', 'Spring Boot', 'Node.js'] },
  { name: 'Frontend', items: ['React.js', 'JavaScript', 'TypeScript', 'Angular.js'] },
  { name: 'Data & messaging', items: ['MySQL', 'PostgreSQL', 'MSSQL', 'MongoDB', 'Redis', 'Firebase', 'Qdrant', 'RabbitMQ', 'Kafka'] },
  { name: 'AI & development', items: ['Spring AI', 'RAG', 'Model Context Protocol', 'Docker', 'Google Cloud Platform', 'Git', 'SonarQube'] },
  // Keep optional categories empty until the technologies are confirmed for public use.
  { name: 'CMS & commerce', items: ['WordPress'] },
  { name: 'Workflow automation', items: [] },
];

export const experience = [
  { company: 'Etisalat Egypt', role: 'Senior Software Engineer', dates: 'Oct 2026 — Present', place: 'Cairo, Egypt', summary: 'Revamped end-to-end customer subscription journeys, simplifying service flows and removing friction points for a smoother customer experience.' },
  { company: 'Professional Development', role: 'Career Break', dates: 'Apr 2026 — Oct 2026', place: 'Alexandria, Egypt', summary: 'Studied Spring AI and explored AI-powered application development, modern engineering practices, and emerging technologies.' },
  { company: 'BitBang LLC.', role: 'Mid-Level Software Engineer', dates: 'May 2025 — Apr 2026', place: 'Cairo, Egypt', summary: 'Built Spring Boot APIs for a digital invoicing product supporting 50,000+ active users; improved transaction accuracy to 99.8% and delivered RabbitMQ payment processing for 5,000+ transactions per minute.' },
  { company: 'Brightskies Inc.', role: 'Software Engineer', dates: 'Jan 2023 — Apr 2025', place: 'Alexandria, Egypt', summary: 'Worked across EV charging, telecom, healthcare, e-commerce, and customer support products, including an EV charging system serving 10,000+ monthly sessions.' },
  { company: 'Encopedia Solutions', role: 'Software Engineering Intern', dates: 'Jul 2020 — Sep 2021', place: 'Alexandria, Egypt', summary: 'Contributed to Android and Flutter mobile applications, including attendance management and an online coffee store.' },
];

export const processSteps = [
  ['01', 'Discovery & understanding', 'Understand business goals, requirements, and operational challenges.'],
  ['02', 'Planning & architecture', 'Choose a suitable technology, system architecture, and development approach.'],
  ['03', 'Development & integration', 'Build, connect, and verify the solution around the agreed requirements.'],
  ['04', 'Deployment & delivery', 'Deliver a working solution and make sure it functions as intended.'],
  ['05', 'Optimization & growth', 'Improve and extend the solution as business needs evolve.'],
];

export const inquiryServices = ['Software Engineering', 'Business & E-commerce Solutions', 'AI & Automation', 'CRM & System Integrations', 'Other'];
