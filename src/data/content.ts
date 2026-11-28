// All visible copy and facts for Mission Menu.
// Source of truth: Leon's main portfolio (https://leon-trueman.vercel.app) content model.
// Rule: facts only. No invented levels, stats or claims. NeverBux is never described as built solo.

export const PORTFOLIO_URL = 'https://leon-trueman.vercel.app'

export const profile = {
  name: 'Leon Trueman Tambunan',
  initials: 'LT',
  role: 'Web Developer',
  focus: 'Laravel · PHP · MySQL',
  email: 'tambunanleon76@gmail.com',
  github: 'https://github.com/Leon-Trueman',
  githubHandle: 'Leon-Trueman',
  linkedin: 'https://www.linkedin.com/in/leon-trueman-b68a02379/',
  cv: `${PORTFOLIO_URL}/CV_Leon_Trueman_Tambunan.pdf`,
  location: 'Depok, West Java, Indonesia',
}

export type ScreenId = 'missions' | 'skills' | 'about' | 'comms'

export const menu: { id: ScreenId; label: string; operator: string }[] = [
  { id: 'missions', label: 'Missions', operator: 'Two missions on record. One live, one closed with grade A.' },
  { id: 'skills', label: 'Skills', operator: 'Loadout check. Every item is tied to a real project or a course.' },
  { id: 'about', label: 'About', operator: 'Opening the operative file. Short and factual.' },
  { id: 'comms', label: 'Comms', operator: 'Direct channels. Email, GitHub, LinkedIn and the CV.' },
]

export const boot = {
  title: 'LT // MISSION MENU',
  lines: [
    'init operator.......... ok',
    'mount /missions [2].... ok',
    'load loadout........... ok',
    'open comms link........ ok',
  ],
  skip: 'Press any key or click to skip',
}

export const ui = {
  back: 'Back',
  confirm: 'Confirm',
  select: 'Select',
  sound: 'Sound',
  on: 'On',
  off: 'Off',
  operator: 'Operator',
  skipLink: 'Skip to content',
}

export interface Mission {
  id: string
  code: string
  title: string
  type: string
  period: string
  status: string
  statusLive: boolean
  role: string
  stack: string[]
  brief: string
  operator: string
  objectives: string[]
  part?: { label: string; items: string[] }
  flow?: { label: string; steps: { name: string; note: string }[] }
  rules?: { label: string; items: string[] }
  links: { label: string; href: string; primary?: boolean }[]
}

export const missions: Mission[] = [
  {
    id: 'neverbux',
    code: 'OP-01',
    title: 'NeverBux',
    type: 'Client project · Freelance',
    period: 'Sep 2026 – present',
    status: 'Live · Midtrans Production Approved',
    statusLive: true,
    role: 'Freelance full-stack developer',
    stack: ['Laravel', 'PHP', 'Blade', 'Alpine.js', 'MySQL', 'Midtrans Snap (QRIS)', 'Roblox Public API'],
    brief:
      'Robux top-up website for a client. A customer enters a Roblox username, confirms the account, picks an amount and pays with QRIS. Payment is confirmed automatically by the payment gateway.',
    operator: 'Live target. Payments run through Midtrans Snap with QRIS.',
    objectives: [
      'Roblox account lookup, confirmed before checkout',
      'Server-side pricing with a 0.9% platform fee and time-limited promo codes',
      'QRIS payment through Midtrans Snap',
      'Payment notification (webhook) with signature_key verification and idempotent processing',
      'Order tracking',
      'Role-based admin panel (Owner / Admin) with a revenue dashboard',
    ],
    part: {
      label: 'My part',
      items: [
        'Wrote the product requirements (PRD)',
        'Designed the database and the order status flow',
        'Integrated the Roblox API and the payment gateway',
        'Built the UI to match the client brand',
        'Set up hosting and the domain',
      ],
    },
    links: [
      { label: 'Open dossier', href: `${PORTFOLIO_URL}/#case-neverbux`, primary: true },
      { label: 'neverbux.com', href: 'https://neverbux.com' },
    ],
  },
  {
    id: 'planet-cellular',
    code: 'OP-02',
    title: 'Planet Cellular',
    type: 'Thesis · Universitas Gunadarma',
    period: '2026',
    status: 'Complete · Grade A',
    statusLive: false,
    role: 'Thesis author',
    stack: ['Laravel 12', 'PHP', 'Blade', 'MySQL', 'UML / Rule-Based System', 'SDLC Waterfall', 'Blackbox Testing & UAT'],
    brief:
      'Penerapan Rule-Based Expert System pada Sistem Informasi Penjualan dan Stok Barang Berbasis Web di Planet Cellular. A sales and stock system that analyses each product after every sale.',
    operator: 'Closed mission. The rule engine runs in the same request as the sale.',
    objectives: [
      'Sale saved in a database transaction with row locking and a stock check',
      'Each sold product analysed by a rule engine right after the sale',
      'Status and message stored on the product, every run logged',
      'Owners notified when a product is not normal',
    ],
    flow: {
      label: 'Run flow (sync)',
      steps: [
        { name: 'TransactionController::store()', note: 'saves the sale in DB::transaction()' },
        { name: 'TransactionCreated', note: 'event fired after the sale' },
        { name: 'RunAIAnalysis', note: 'listener, not queued, runs in the request' },
        { name: 'StockAnalysisService', note: 'analyze() per product, first rule that matches wins' },
      ],
    },
    rules: {
      label: '7 rules, first match',
      items: ['Out of stock', 'New product', 'Dead stock', 'Slow moving', 'Low stock', 'Fast selling', 'Normal'],
    },
    links: [{ label: 'Open technical doc', href: `${PORTFOLIO_URL}/#case-thesis`, primary: true }],
  },
]

export interface LoadoutItem {
  name: string
  source: string
  trainingOnly?: boolean
}

export const loadout: { category: string; slot: string; items: LoadoutItem[] }[] = [
  {
    category: 'Backend',
    slot: 'Primary',
    items: [
      { name: 'Laravel', source: 'NeverBux · Planet Cellular' },
      { name: 'PHP', source: 'NeverBux · Planet Cellular' },
      { name: 'Go-Lang', source: 'LEPKOM courses', trainingOnly: true },
      { name: 'C# ASP.NET', source: 'LEPKOM courses', trainingOnly: true },
    ],
  },
  {
    category: 'Frontend',
    slot: 'Secondary',
    items: [
      { name: 'Blade', source: 'NeverBux · Planet Cellular' },
      { name: 'Alpine.js', source: 'NeverBux' },
    ],
  },
  {
    category: 'Data',
    slot: 'Core',
    items: [{ name: 'MySQL', source: 'NeverBux · Planet Cellular' }],
  },
  {
    category: 'Integrations',
    slot: 'Gadget',
    items: [
      { name: 'Midtrans Snap (QRIS)', source: 'NeverBux' },
      { name: 'Roblox API', source: 'NeverBux' },
      { name: 'REST API & Webhooks', source: 'NeverBux' },
    ],
  },
  {
    category: 'Method',
    slot: 'Support',
    items: [
      { name: 'UML / Rule-Based System', source: 'Planet Cellular' },
      { name: 'Requirements (PRD)', source: 'NeverBux' },
      { name: 'SDLC Waterfall', source: 'Planet Cellular' },
      { name: 'Blackbox Testing & UAT', source: 'Planet Cellular' },
    ],
  },
  {
    category: 'Tooling',
    slot: 'Utility',
    items: [{ name: 'Git & GitHub', source: 'NeverBux' }],
  },
]

export const loadoutNote = 'Training only = learned in a LEPKOM Universitas Gunadarma course, not used in a project yet.'

export const about = {
  channel: 'Operator channel',
  thread: [
    { from: 'operator', text: 'Identify yourself.' },
    { from: 'lt', text: 'Leon Trueman Tambunan. Web Developer working with Laravel, PHP and MySQL.' },
    { from: 'operator', text: 'Training record?' },
    { from: 'lt', text: 'S1 Sistem Informasi, Universitas Gunadarma, 2026. GPA 3.64 / 4.00. Thesis graded A.' },
    { from: 'operator', text: 'Extra courses?' },
    { from: 'lt', text: 'Eight LEPKOM courses: Go-Lang, C#, web programming, HTML5, networking and business intelligence.' },
    { from: 'operator', text: 'Current assignment?' },
    { from: 'lt', text: 'Freelance on NeverBux, a live top-up site for a client, since September 2026.' },
    { from: 'operator', text: 'Base and availability?' },
    { from: 'lt', text: 'Depok, West Java. Open to on-site, hybrid or remote work. Ready to start immediately.' },
  ] as { from: 'operator' | 'lt'; text: string }[],
  facts: [
    { k: 'Role', v: 'Web Developer' },
    { k: 'Degree', v: 'S1 Sistem Informasi' },
    { k: 'School', v: 'Universitas Gunadarma · 2026' },
    { k: 'GPA', v: '3.64 / 4.00' },
    { k: 'Base', v: 'Depok, West Java' },
    { k: 'Status', v: 'Available · start immediately' },
  ],
}

export const comms = {
  operator: 'Pick a channel. No forms here, just direct lines.',
  copy: 'Copy',
  copied: 'Email copied',
  copyFailed: 'Copy failed, select the address instead',
  channels: [
    { id: 'email', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { id: 'github', label: 'GitHub', value: `github.com/${profile.githubHandle}`, href: profile.github },
    { id: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/leon-trueman', href: profile.linkedin },
    { id: 'cv', label: 'CV (PDF)', value: 'CV_Leon_Trueman_Tambunan.pdf', href: profile.cv },
    { id: 'portfolio', label: 'Portfolio', value: 'leon-trueman.vercel.app', href: PORTFOLIO_URL },
  ],
}
