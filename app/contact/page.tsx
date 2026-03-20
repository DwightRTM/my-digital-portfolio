'use client'

import { Mail, MapPin, Github, Linkedin } from 'lucide-react'

export default function ContactPage() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="border-b border-beige-200 bg-gradient-to-br from-beige-50 to-beige-100 dark:border-dark-green-800 dark:from-dark-green-800 dark:to-dark-green-900 px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-green-900 dark:text-beige-50 mb-3">
            Get In Touch
          </h1>
          <p className="text-lg text-dark-green-700 dark:text-beige-300">
            Feel free to reach out through these channels for collaborations and opportunities.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-6 py-12">
        <div className="mx-auto max-w-2xl">
          {/* Contact Information */}
          <div>
            <h2 className="text-2xl font-bold text-dark-green-900 dark:text-beige-50 mb-6">
              Contact Information
            </h2>

            <div className="space-y-4">
              {/* Email */}
              <a
                href="mailto:dwightmongaya@spup.edu.ph"
                className="flex items-start gap-4 p-4 rounded-lg border border-beige-200 hover:bg-beige-50 dark:border-dark-green-700 dark:hover:bg-dark-green-800/50 transition-colors"
              >
                <Mail className="h-5 w-5 text-dark-green-600 dark:text-beige-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-dark-green-800 dark:text-beige-300">Email</p>
                  <p className="text-sm text-dark-green-600 dark:text-beige-400 break-all">
                    dwightmongaya@spup.edu.ph
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-start gap-4 p-4 rounded-lg border border-beige-200 dark:border-dark-green-700">
                <MapPin className="h-5 w-5 text-dark-green-600 dark:text-beige-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-dark-green-800 dark:text-beige-300">Location</p>
                  <p className="text-sm text-dark-green-600 dark:text-beige-400">
                    Cagayan, Philippines
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8">
              <h3 className="font-semibold text-dark-green-800 dark:text-beige-300 mb-4">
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
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
