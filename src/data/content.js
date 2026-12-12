// ALL your portfolio text lives in this one file.
// Edit the values below and the whole site updates. Nothing else needs to change.

export const profile = {
  name: 'Saumya Mallelwar',
  first: 'Saumya',
  last: 'Mallelwar',
  title: 'Software Developer',
  location: 'Chandrapur, Maharashtra, India', // add your city if you like, e.g. 'Nagpur, Maharashtra'
  email: 'saumyamallelwar28@gmail.com',
  phone: '+91 77759 65509',
  linkedin: 'https://www.linkedin.com/in/saumyamallelwar/',
  github: 'https://github.com/saumyamallelwar1',
  resume: '/Saumya_Resume.pdf', // file lives in the public/ folder
  intro:
    'I finished my B.Tech in Computer Science in 2026 and I build full stack web projects. One of them is a live village governance portal. I am looking for a Software Developer or Full Stack Developer role.',
}


export const about = [
  'I am a Computer Science graduate from Nagpur who learns by building. My internships taught me how real web projects are planned, written and shipped, and my favourite part so far was seeing a project I worked on go live for real users.',
  'I work with Java and C for programming fundamentals, and with HTML, CSS, JavaScript, React and Node.js for the web. I am comfortable with SQL and use Git and GitHub every day.',
  'Away from the screen I paint, sing, read and make things by hand. I like carrying that habit of careful, patient work into my code.',
]

export const facts = [
  ['Degree', 'B.Tech, Computer Science & Engineering (2026)'],
  ['Internships', '2'],
  ['Live project', 'Gram Panchayat Digital Portal'],
  ['Looking for', 'Software Developer and Full Stack Developer roles'],
  ['Outside code', 'Painting, singing, reading, art & craft'],
]

// Each group becomes a row in the Skills section.
export const skills = [
  { group: 'Programming', icon: 'Code2', items: ['C', 'Java'] },
  { group: 'Web', icon: 'Globe', items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js'] },
  { group: 'Databases', icon: 'Database', items: ['SQL', 'MySQL'] },
  { group: 'Frameworks and tools', icon: 'Wrench', items: ['Spring Boot (basics)', 'Git', 'GitHub', 'Vercel'] },
  { group: 'Working style', icon: 'Users', items: ['Problem solving', 'Team collaboration', 'Communication', 'Time management', 'Quick learner'] },
]

export const internships = [
  {
    role: 'Full Stack Developer Intern',
    company: 'S S Infotech',
    place: 'Nagpur',
    period: 'Dec 2025 – Mar 2026',
    points: [
      'Built basic web pages using HTML and CSS.',
      'Used Java and SQL to write programming logic and database operations.',
      'Used Git and GitHub for version control and code management.',
    ],
  },
  {
    role: 'Web Developer Intern',
    company: 'First Impression Technology',
    place: 'Nagpur',
    period: 'Feb 2025 – May 2025',
    points: ['Learned the basics of frontend development and worked on C language fundamentals.'],
  },
]

// image: file inside public/Project-img/. Replace these cover pictures with real screenshots any time
// (save the screenshot there and change the file name below).
// For projects without their own repo link, the GitHub button opens your repositories page.
// Replace it with the exact repo link, e.g. 'https://github.com/saumyamallelwar1/book-my-train'.
const reposPage = 'https://github.com/saumyamallelwar1?tab=repositories'

export const projects = [
  {
    title: 'Gram Panchayat Digital Portal',
    image: '/Project-img/gram.png',
    text: 'A village governance website for Gram Panchayat Metaumari that puts local services, government schemes and community updates online. I worked on the responsive interface so residents can find information easily on any device.',
    tech: ['React.js', 'Node.js', 'HTML', 'CSS', 'MySQL'],
    github: reposPage,
    demo: 'https://gpmetaumarigirola.zpnagpur.org/',
  },
  {
    title: 'Book My Train',
    image: '/Project-img/train.png',
    text: 'A train booking system written in Core Java. Separate Train, Passenger and Booking classes handle validation, and encapsulation, inheritance and abstraction keep the booking logic organised.',
    tech: ['Core Java', 'OOP', 'Encapsulation', 'Inheritance', 'Abstraction'],
    github: reposPage,
    demo: '',
  },
  {
    title: 'Portfolio Website',
    image: '/Project-img/portfolio.png',
    text: 'My personal portfolio with light and dark themes, an animated particle background, scroll animations, achievement counters and a contact form that opens a ready-to-send email. All its text comes from one data file.',
    tech: ['React', 'Vite', 'CSS', 'Canvas API', 'Git/GitHub'],
    github: reposPage,
    demo: 'https://portfolio-three-lemon-38jfj11y60.vercel.app/',
  },
]

export const education = [
  {
    title: 'B.Tech in Computer Science & Engineering',
    place: 'Tulsiramji Gaikwad Patil College of Engineering & Technology, Nagpur (RTMNU)',
    meta: 'Nov 2022 – May 2026. CGPA 8.00 / 10',
  },
  {
    title: 'HSC and SSC',
    place: 'Inspire Jr. College of Science and Sanjo Convent CBSE School, Chandrapur',
    meta: '2010 – 2022. HSC 73%, SSC 75%',
  },
]

// One block per certificate. link = online URL, image = file in public/Certificates/ (both optional).
// Google Drive links must be shared as "Anyone with the link can view", or visitors will see an access error.
export const certifications = [
  {
    title: 'Software Engineering Job Simulation',
    issuer: 'Forage',
    year: '',
    link: 'https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/E6McHJDKsQYh79moz_Sj7temL583QAYpHXD_69257a7e1772f87d40df8b98_1764066225942_completion_certificate.pdf',
    image: '',
  },
  {
    title: 'Internship Completion Certificate',
    issuer: 'First Impression Technology',
    year: '2025',
    link: 'https://drive.google.com/file/d/1Av76hXiJfIZMHTUAB5OeiG91b2ngVp7W/view',
    image: '',
  },
  {
    title: 'Internship Completion Certificate',
    issuer: 'S S Infotech',
    year: '2026',
    link: 'https://drive.google.com/file/d/1LR9AMgFmEo8mtSgurX4z52c7vV8zs9fG/view',
    image: '',
  },
]

export const nav = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Certifications', 'Education', 'Contact']
