'use client'

import Link from 'next/link'
import { Github, Linkedin, Mail } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-beige-200 bg-beige-50 dark:border-dark-green-800 dark:bg-dark-green-900 py-8">
      <div className="mx-auto max-w-4xl px-6">
        <div className="grid gap-8 md:grid-cols-3 md:gap-12 mb-8">
          {/* About */}
          <div>
            <h3 className="font-semibold text-dark-green-800 dark:text-beige-300 mb-3">
              About
            </h3>
            <p className="text-sm text-dark-green-600 dark:text-beige-400">
              A dedicated BSIT student passionate about web development and emerging technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-dark-green-800 dark:text-beige-300 mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-dark-green-600 hover:text-dark-green-800 dark:text-beige-400 dark:hover:text-beige-200"
                >
                  Profile
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-dark-green-600 hover:text-dark-green-800 dark:text-beige-400 dark:hover:text-beige-200"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-dark-green-600 hover:text-dark-green-800 dark:text-beige-400 dark:hover:text-beige-200"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold text-dark-green-800 dark:text-beige-300 mb-3">
              Connect
            </h3>
            <div className="flex gap-4">
              <a
                href="https://github.com/DwightRTM"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-dark-green-600 text-beige-50 hover:bg-dark-green-700 dark:bg-beige-500 dark:text-dark-green-900 dark:hover:bg-beige-400 transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/dwightrt-mongaya-9085552b4"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-dark-green-600 text-beige-50 hover:bg-dark-green-700 dark:bg-beige-500 dark:text-dark-green-900 dark:hover:bg-beige-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:dwightmongaya@spup.edu.ph"
                className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-dark-green-600 text-beige-50 hover:bg-dark-green-700 dark:bg-beige-500 dark:text-dark-green-900 dark:hover:bg-beige-400 transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-beige-200 dark:border-dark-green-800 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-dark-green-600 dark:text-beige-400">
            <p>
              © {currentYear} Dwight Mongaya. All rights reserved.
            </p>
            <p>
              Built with <span className="text-dark-green-700 dark:text-beige-300">❤️</span> using Next.js 16 & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
