// Khushal's portfolio content, based on the three role-specific resumes.

export const EMAIL = 'khushalsolanki2022@gmail.com'
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'https://github.com/khushalsolanki001')
export const SITE_NAME = 'Khushal Solanki'
export const SOCIALS = [
  'https://github.com/khushalsolanki001',
  'https://www.linkedin.com/in/khushal-solanki01/',
]

export type Project = {
  slug: string
  title: string
  kind: string
  category: string
  year: string
  description: string
  tools: string[]
  source?: string
  tone: string
  featured: boolean
  image?: string
  gallery?: string[]
}

export const allProjects: Project[] = [
  {
    slug: 'openkhata',
    title: 'OpenKhata',
    kind: 'Product',
    category: 'Offline-First Billing & Inventory SaaS',
    year: '2025–2026',
    description:
      'Cross-platform billing and inventory software for Android, web, and Windows. Offline-first storage synchronizes to the cloud, with GST workflows, financial reports, PDF invoices, and A4, A5, and thermal printing.',
    tools: ['Flutter', 'Dart', 'Riverpod', 'Drift / SQLite', 'Supabase'],
    source: 'https://openkhata.vercel.app',
    tone: 'project-red',
    featured: true,
    image: '/projects/openkhata.png',
    gallery: [
      '/projects/openkhata.png',
      '/projects/openkhata-dashboard.png',
      '/projects/openkhata-settings.png',
    ],
  },
  {
    slug: 'chillgpt-empire',
    title: 'ChillGPT Empire',
    kind: 'Game',
    category: 'AI / Web3 Idle Tycoon · GameDev.js Jam 2026',
    year: '2026',
    description:
      'A playable browser game pairing economic simulation and AI-model progression with dynamic markets. Includes a custom visual scene editor and Solidity smart contracts on Ethereum Sepolia. Placed #2 in the Ethereum Challenge and #4 in the Phaser Challenge.',
    tools: ['JavaScript', 'Phaser', 'Node.js', 'Express', 'Solidity', 'Ethereum Sepolia'],
    source: 'https://chillgpt-empire.vercel.app',
    tone: 'project-violet',
    featured: true,
    image: '/projects/chillgpt-game.png',
    gallery: [
      '/projects/chillgpt-game.png',
      '/projects/chillgpt-web.png',
      '/projects/chillgpt-rankings.png',
    ],
  },
  {
    slug: 'uniflow',
    title: 'UniFlow',
    kind: 'Product',
    category: 'Multi-Tenant College ERP',
    year: '2025–2026',
    description:
      'Cross-platform college ERP spanning 89 screens and 43 services, with role-based portals for administrators, teachers, students, and visitors. Includes tenant isolation, realtime messaging, notifications, and migration CI.',
    tools: ['Flutter', 'Supabase', 'PostgreSQL', 'Row Level Security'],
    source: 'https://uniflow-erp.vercel.app',
    tone: 'project-blue',
    featured: true,
    image: '/projects/uniflow.gif',
    gallery: [
      '/projects/uniflow.gif',
      '/projects/uniflow.png',
      '/projects/uniflow-features.png',
      '/projects/uniflow-mobile.png',
    ],
  },
  {
    slug: 'factara',
    title: 'Factara',
    kind: 'Game',
    category: '3D Sketchbook Factory Automation · OpenGame',
    year: '2026',
    description:
      'A 3D factory-automation browser game published on OpenGame. Place mining drills, manage power grids, smelt ore, and restore the terrain with stylized cel-shaded visuals and custom rigged 3D characters.',
    tools: ['Three.js', 'JavaScript', 'Blender', 'Game Development', 'OpenGame'],
    source: 'https://opengame.io/g/wxt7g4wvqd',
    tone: 'project-sand',
    featured: true,
    image: '/projects/factara-title.png',
    gallery: [
      '/projects/factara-title.png',
      '/projects/factara.png',
      '/projects/factara-cover.png',
      '/projects/factara-blender.png',
    ],
  },
  {
    slug: 'volphy-studio',
    title: 'Volphy Studio',
    kind: 'Web app',
    category: '3D Brand Site & Studio Identity',
    year: '2026',
    description:
      'Studio brand website built with Next.js and React Three Fiber featuring an interactive 3D particle fox centerpiece, alongside Discord and Telegram bots and Blender 3D character pipelines.',
    tools: ['Next.js', 'React Three Fiber', 'Three.js', 'Blender', 'Web Development'],
    source: 'https://volphy.vercel.app',
    tone: 'project-sand',
    featured: true,
    image: '/projects/volphy-studio.gif',
    gallery: [
      '/projects/volphy-studio.gif',
      '/projects/volphy-fox-rig.png',
      '/projects/volphy-fox-mesh.png',
    ],
  },
  {
    slug: 'independence-day',
    title: 'Swatantrata Diwas · 15 Aug',
    kind: 'Web app',
    category: 'Interactive Cultural Web Experience',
    year: '2026',
    description:
      'An interactive Independence Day of India web tribute celebrating 15 August 2026, pairing atmospheric motion, live celebration counter, and integrated Spotify and YouTube Music patriotic playlists.',
    tools: ['React', 'JavaScript', 'Spotify / YT Music', 'Interactive UI'],
    source: 'https://15ind.vercel.app/',
    tone: 'project-red',
    featured: false,
    image: '/projects/independence-day.png',
    gallery: ['/projects/independence-day.png'],
  },
]

export const featuredProjects = allProjects.filter((project) => project.featured)

export const toolGroups = [
  { label: 'AI-assisted building', items: ['Claude', 'Cursor', 'OpenCode', 'Antigravity', 'Prompt engineering', 'Reusable agent workflows'] },
  { label: 'Product development', items: ['Flutter', 'Dart', 'JavaScript', 'Python', 'SQL', 'Node.js', 'Express.js', 'Phaser'] },
  { label: 'Data & integrations', items: ['Supabase', 'PostgreSQL', 'SQLite / Drift', 'REST APIs', 'Authentication', 'Realtime', 'Solidity', 'Ethereum', 'Solana'] },
  { label: 'Build, ship & quality', items: ['Git', 'GitHub', 'Docker', 'Linux', 'GitHub Actions', 'Vercel', 'Manual testing', 'Postman', 'Jira', 'Zephyr'] },
]

export const marqueeWords = ['Flutter', 'Supabase', 'AI-assisted building', 'Offline-first', 'Phaser', 'PostgreSQL', 'Rapid prototyping', 'Ethereum']

export const certifications: { name: string; issuer: string }[] = []
export const focusAreas = ['AI-assisted product building', 'Rapid prototyping', 'Cross-platform software', 'Offline-first systems', 'Web3 experiments']
export const processSteps = [
  { title: 'Discover', text: 'Turn an idea into a clear user need, scope, and first useful milestone.' },
  { title: 'Prototype', text: 'Build the smallest interactive version to make workflows tangible.' },
  { title: 'Build', text: 'Develop the product across frontend, backend, data, and integrations.' },
  { title: 'Validate', text: 'Test real flows, fix defects, and refine the product with feedback.' },
  { title: 'Ship', text: 'Deploy a working release with the notes and handoff needed to keep moving.' },
]

const ips = ['185.220.101.4', '45.155.205.233', '193.32.162.71', '103.145.12.9', '91.240.118.50', '222.186.30.14']
const users = ['root', 'admin', 'ubuntu', 'test', 'oracle', 'postgres', 'git', 'pi']
export const rawLogs: { text: string; hot: boolean }[] = Array.from({ length: 36 }, (_, i) => {
  const seconds = i * 17
  const time = `03:${String(12 + Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
  const ip = ips[i % ips.length]
  const user = users[(i * 3) % users.length]
  const pid = 2200 + i * 3
  const port = 40000 + i * 137
  const head = `Nov 10 ${time} srv-02`
  switch (i % 5) {
    case 0: return { text: `${head} sshd[${pid}]: Failed password for ${user} from ${ip} port ${port} ssh2`, hot: true }
    case 1: return { text: `${head} sshd[${pid}]: Invalid user ${user} from ${ip} port ${port}`, hot: false }
    case 2: return { text: `${head} kernel: [UFW AUDIT] IN=eth0 SRC=${ip} DST=10.0.4.12 PROTO=TCP DPT=22`, hot: false }
    case 3: return { text: `${head} sshd[${pid}]: Connection closed by authenticating user ${user} ${ip} port ${port} [preauth]`, hot: false }
    default: return { text: `${head} CRON[${pid}]: pam_unix(cron:session): session opened for user root`, hot: false }
  }
})
export const attemptBars = [8, 10, 14, 22, 38, 64, 92, 100, 88, 40, 12, 6]
