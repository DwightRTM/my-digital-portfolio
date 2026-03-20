'use client'

import Link from 'next/link'
import { ExternalLink, Github } from 'lucide-react'

export default function ProjectsPage() {
  const projects = [
    {
      title: 'Digital Portfolio Website',
      description: 'A modern, responsive CV website built with Next.js 15 and Shadcn UI. Features dark/light mode toggle with a custom color scheme (dark green & beige), comprehensive profile sections, and mobile-friendly design.',
      technologies: ['Next.js 15', 'React 19', 'Tailwind CSS', 'TypeScript'],
      status: 'In Progress',
      year: '2025',
      image: '🌐',
      links: {
        github: 'https://github.com/DwightRTM',
      }
    },
    {
      title: 'Web Development Projects',
      description: 'Collection of responsive websites and web applications built using HTML5, CSS3, and JavaScript. Projects demonstrate proficiency in modern web standards, UI/UX principles, and responsive design patterns.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      status: 'Under Development',
      year: '2024-2025',
      image: '💻',
    },
    {
      title: 'Programming Assignments',
      description: 'Academic projects completed in Python, C++, and Java. Focus on algorithms, data structures, and problem-solving. Demonstrates strong foundation in core computer science concepts.',
      technologies: ['Python', 'C++', 'Java', 'Algorithms', 'Data Structures'],
      status: 'Completed',
      year: '2024-2025',
      image: '⚙️',
    },
    {
      title: 'Robotics & Automation',
      description: 'Hands-on experience with robotic programming and automation through immersion training. Practical application of programming skills in real-world robotics scenarios.',
      technologies: ['Robotics', 'Programming', 'Automation', 'Logic Design'],
      status: 'Completed',
      year: '2024',
      image: '🤖',
    },
  ]

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="border-b border-beige-200 bg-gradient-to-br from-beige-50 to-beige-100 dark:border-dark-green-800 dark:from-dark-green-800 dark:to-dark-green-900 px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-green-900 dark:text-beige-50 mb-3">
            Projects & Portfolio
          </h1>
          <p className="text-lg text-dark-green-700 dark:text-beige-300">
            A showcase of my academic and personal projects demonstrating technical skills and creativity.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-6">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-beige-200 overflow-hidden dark:border-dark-green-700 dark:bg-dark-green-800/50 hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    {project.image && <span className="text-3xl">{project.image}</span>}
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-dark-green-900 dark:text-beige-50">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-dark-green-100 text-dark-green-700 dark:bg-dark-green-700 dark:text-beige-300">
                          {project.status}
                        </span>
                        <span className="text-sm text-dark-green-600 dark:text-beige-400">
                          {project.year}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-dark-green-700 dark:text-beige-300 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-dark-green-800 dark:text-beige-400 mb-2">
                      Technologies:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-2 py-1 rounded bg-beige-100 text-dark-green-700 dark:bg-dark-green-700 dark:text-beige-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  {project.links && (
                    <div className="flex gap-3">
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-green-600 text-beige-50 hover:bg-dark-green-700 dark:bg-beige-500 dark:text-dark-green-900 dark:hover:bg-beige-400 font-medium transition-colors"
                        >
                          <Github className="h-4 w-4" />
                          View on GitHub
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Coming Soon */}
          <div className="mt-12 rounded-lg border-2 border-dashed border-beige-300 p-8 text-center dark:border-dark-green-700">
            <p className="text-lg font-semibold text-dark-green-700 dark:text-beige-400 mb-2">
              More Projects Coming Soon
            </p>
            <p className="text-dark-green-600 dark:text-beige-400">
              Additional projects will be added as I continue to build my portfolio throughout my academic journey.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-beige-200 dark:border-dark-green-800 px-6 py-12 bg-beige-50 dark:bg-dark-green-800/50">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold text-dark-green-900 dark:text-beige-50 mb-4">
            Interested in My Work?
          </h2>
          <p className="text-dark-green-700 dark:text-beige-400 mb-6">
            Check out my GitHub for more projects and code samples.
          </p>
          <a
            href="https://github.com/DwightRTM"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-dark-green-600 text-beige-50 hover:bg-dark-green-700 dark:bg-beige-500 dark:text-dark-green-900 dark:hover:bg-beige-400 font-medium transition-colors"
          >
            <Github className="h-5 w-5" />
            Visit GitHub Profile
          </a>
        </div>
      </section>
    </main>
  )
}
