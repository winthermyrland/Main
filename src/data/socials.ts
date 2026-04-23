import type { IconType } from 'react-icons'
import {
  FaGithub,
  FaLinkedin,
  FaDiscord,
  FaTelegram,
  FaXTwitter,
} from 'react-icons/fa6'

export interface Social {
  label: string
  href: string
  Icon: IconType
  brand: string
}

export const socials: readonly Social[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/winthermyrland',
    Icon: FaGithub,
    brand: '#f5f5f5',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/placeholder/',
    Icon: FaLinkedin,
    brand: '#0a66c2',
  },
  {
    label: 'X',
    href: 'https://x.com/placeholder',
    Icon: FaXTwitter,
    brand: '#ffffff',
  },
  {
    label: 'Telegram',
    href: 'https://t.me/placeholder',
    Icon: FaTelegram,
    brand: '#26a5e4',
  },
  {
    label: 'Discord',
    href: 'https://discord.com/users/000000000000000000',
    Icon: FaDiscord,
    brand: '#5865f2',
  },
]
