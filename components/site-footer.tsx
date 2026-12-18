'use client'

import Link from 'next/link'
import RandomLetterSwap from './ui/random-letter-swap'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Khushal Solanki</span>
      <nav className="footer-links" aria-label="Footer">
        <Link href="/projects">
          <RandomLetterSwap label="Projects" trigger="parent" />
        </Link>
        <a href="https://github.com/khushalsolanki001" target="_blank" rel="noreferrer">
          <RandomLetterSwap label="GitHub" trigger="parent" />
        </a>
      </nav>
      <a href="#top">Back to top ↑</a>
    </footer>
  )
}
