export type ProjectItem = {
  name: string
  tag: string
  stars: string
  href: string
}

export type MediaItem = {
  title: string
  source: string
  href: string
}

export type FooterLink = {
  text: string
  href: string
}

export const profile = {
  name: 'Louis Rob',
  location: 'Paris, FR',
  role: 'Head of Data at HyLight',
  summary: 'Monitoring strategic facilitaties with AI',
  education:
    'Computer Science graduate, National Technical University «INSA Lyon» in France',
}

export const workItems: ProjectItem[] = [
  {
    name: 'LiDAR pipeline automation',
    tag: 'Fun weekend project',
    stars: '4.3k ★',
    href: 'https://github.com/whoiskatrin/sql-translator',
  },
  {
    name: 'Powerlines defaults detection automation',
    tag: 'Maintainer',
    stars: '4.8k ★',
    href: 'https://github.com/cloudflare/agents',
  },
  {
    name: 'Towers Powerlines Shooting Automation from UAV',
    tag: 'Maintainer',
    stars: '986 ★',
    href: 'https://github.com/cloudflare/sandbox-sdk',
  },
  {
    name: 'Loop Crew',
    tag: 'Co-founder',
    stars: '2M $',
    href: 'https://loopcrew.com',
  },
]

export const mediaItems: MediaItem[] = [
  {
    title: 'Agents Have Their Own Computers with Sandboxes GA',
    source: 'Cloudflare Blog',
    href: 'https://blog.cloudflare.com/sandbox-ga/',
  },
  {
    title: 'Skills for Organizations, Partners, the Ecosystem',
    source: 'Anthropic Blog',
    href: 'https://claude.com/blog/organization-skills-and-directory',
  },
  {
    title: 'Building Agents with OpenAI',
    source: 'Cloudflare Blog',
    href: 'https://blog.cloudflare.com/building-agents-with-openai-and-cloudflares-agents-sdk/',
  },
  {
    title: "Dry Run: You've Got Mail",
    source: 'Cloudflare TV',
    href: 'https://cloudflare.tv/event/dry-run-you-ve-got-mail/1Zr8G4vO',
  },
  {
    title: 'Strategies For Builders Becoming AI Founders',
    source: 'AI Unveiled Podcast',
    href: 'https://open.spotify.com/episode/0UdmG7CRxbUf5axciSmwhK',
  },
]

export const footerLinks: FooterLink[] = [
  { text: 'Email', href: 'mailto:louis.r@hylight.aero' },
  { text: 'GitHub', href: 'https://github.com/lperrious' },
  { text: 'Twitter', href: 'https://x.com/louisrob_' },
  { text: 'LinkedIn', href: 'https://www.linkedin.com/in/louis-rob/' },
]
