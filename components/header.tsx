'use client'

import Link from 'next/link'
import { ThemeToggle } from './theme-toggle'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-beige-200 bg-light dark:border-dark-green-800 dark:bg-dark-green-900">
      <div className="mx-auto max-w-4xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-dark-green-500 dark:bg-beige-500" />
          <span className="text-lg font-bold text-dark-green-700 dark:text-beige-300">
            Dwight
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-dark-green-600 hover:text-dark-green-800 dark:text-beige-400 dark:hover:text-beige-200"
          >
            Profile
          </Link>
          <Link
            href="/projects"
            className="text-sm font-medium text-dark-green-600 hover:text-dark-green-800 dark:text-beige-400 dark:hover:text-beige-200"
          >
            Projects
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium text-dark-green-600 hover:text-dark-green-800 dark:text-beige-400 dark:hover:text-beige-200"
          >
            Contact
          </Link>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  )
}
