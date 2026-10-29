const projects = [
  {
    name: 'Once Upon a Focus',
    context: 'Winner, Best Novice Hack @ HackTX &middot; oct 2026',
    bullets: [
      'Won Best Novice Hack (out of 238 submissions and 900+ hackers across 62 universities) by building a TypeScript/React Chrome extension in under 24 hours that delivers focus, AI tutoring, and social breaks via a Shadow DOM-isolated AI study buddy.',
      'Eliminated AI tutor timeouts and reduced model quota usage by designing an 8-model Gemini fallback cascade with 12s timeout caps, automatic rate-limit cool-downs, and smart tiered routing that offloads background tasks to cost-efficient models.',
      'Drove social accountability across 6 real-time multiplayer features (study rooms, friend nudges, mini-games) by pairing instant login via Firebase Anonymous Auth with Firestore listeners to sync game states and sessions across open tabs and devices.',
    ],
    tech: ['TypeScript', 'React', 'Chrome Extensions', 'Shadow DOM', 'Gemini API', 'Firebase', 'Firestore'],
    link: { label: 'view devpost', href: 'https://devpost.com/software/once-upon-a-focus' },
  },
  {
    name: 'ReadEasy',
    context: 'SASE Roots Competition &middot; apr 2026',
    bullets: [
      'Won 1st place at the SASE Roots case competition by pitching a $0-cost accessibility tool addressing a market of 780M+ people with reading difficulties, backed by a feature-by-feature comparison against current solutions on the market',
      'Drove competitive positioning by benchmarking the product against Adobe Acrobat, Read&amp;Write, Natural Reader, and 3 others across 6 criteria (OCR, dyslexia fonts, read-aloud, cost, account requirement, bionic reading), surfacing the gap no incumbent filled.',
      'Owned the product end-to-end — from user research on dyslexia accessibility needs through implementation (OCR pipeline, PDF rendering, text-to-speech integration) to the go-to-market pitch — as technical product lead on a 4-person team.',
    ],
    tech: ['OCR', 'PDF rendering', 'Text-to-speech', 'Python'],
    link: { label: 'view presentation', href: 'https://canva.link/8r83yb99qyuuelh' },
  },
  {
    name: 'Proxi',
    context: 'Texas Convergent &middot; sept – dec 2025',
    bullets: [
      'Engineered a privacy-first IoT screen-time tracker that alerts users if screen time limits are exceeded or they sit too close to screens, achieving a >95% payload reduction by running YOLO object detection locally on a Raspberry Pi so 0 camera frames leave the device.',
      'Developed a cross-platform mobile app (React Native, TypeScript) allowing users to set custom time limits and view real-time usage analytics across 4 device types (laptop, TV, tablet, phone), powered by a secure 18-endpoint REST API (Node/Express, MongoDB).',
    ],
    tech: ['Raspberry Pi', 'Python', 'YOLO', 'MQTT', 'Flask', 'Node.js', 'Express', 'React Native', 'TypeScript', 'MongoDB'],
    link: { label: 'view presentation', href: 'https://canva.link/z5te5a0rid06tu3' },
  },
  {
    name: 'GovSafe',
    context: 'HackTX &middot; oct 2025',
    bullets: [
      'Drove rapid product delivery in a 24-hour hackathon, building an AI Chrome extension that simplified complex government portals for elderly demographics with a custom HTML/CSS/JS frontend and auto-fill capabilities.',
      'Architected real-time AI pipelines integrating Gemini API for dynamic text summarization and ElevenLabs API for natural voice synthesis, engineering an accessible, low-friction experience for visually and cognitively impaired users.',
    ],
    tech: ['Gemini API', 'ElevenLabs', 'HTML/CSS/JS'],
    link: { label: 'view presentation', href: 'https://canva.link/dgo1iene0hfdz3v' },
  },
  {
    name: 'Python Face Recognition Attendance',
    context: 'feb – apr 2025',
    bullets: [
      'Built an automated attendance tracking system using facial recognition with OpenCV and Dlib for accurate facial landmark detection and embeddings.',
    ],
    tech: ['Python', 'OpenCV', 'Dlib'],
    link: { label: 'view presentation', href: 'https://canva.link/suvn4isy4obbdim' },
  },
]

function renderProject(p) {
  return /* html */`
    <div class="entry">
      <div class="entry-meta">
        <div>
          <p class="entry-org">${p.name}</p>
          <p class="entry-role">${p.context}</p>
        </div>
        ${p.link ? `<a class="entry-link" href="${p.link.href}" target="_blank" rel="noopener noreferrer">${p.link.label} ↗</a>` : ''}
      </div>
      <ul class="entry-bullets" aria-label="Highlights" style="margin-top: 5px;">
        ${p.bullets.map(b => `<li>${b}</li>`).join('')}
      </ul>
      <div class="chips" style="margin-top: 8px;">
        ${p.tech.map(t => `<span class="chip">${t}</span>`).join('')}
      </div>
    </div>
  `
}

export default function projects_section() {
  return /* html */`
    <section class="section section--projects" aria-label="Projects">
      <h2 class="section-title">projects</h2>
      <hr class="section-rule" />
      <div class="entry-list">
        ${projects.map(renderProject).join('')}
      </div>
    </section>
  `
}
