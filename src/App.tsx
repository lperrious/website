import { useEffect, useState } from 'react'
import {
  footerLinks,
  mediaItems,
  profile,
  workItems,
} from './content'

type Theme = 'light' | 'dark'

function getInitialTheme(): Theme {
  const savedTheme = window.localStorage.getItem('theme')

  return savedTheme === 'dark' ? 'dark' : 'light'
}

function ThemeIcon({ theme }: { theme: Theme }) {
  return (
    <svg
      className="theme-icon"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      data-theme={theme}
    >
      <g className="sun-icon">
        <circle cx="12" cy="12" r="4" fill="currentColor" />
        <line
          x1="12"
          y1="1"
          x2="12"
          y2="4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="12"
          y1="20"
          x2="12"
          y2="23"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="1"
          y1="12"
          x2="4"
          y2="12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="12"
          x2="23"
          y2="12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
      <g className="moon-icon">
        <path
          d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
          fill="currentColor"
        />
      </g>
    </svg>
  )
}

function App() {
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme())
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.body.dataset.theme = theme
    window.localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setLoaded(true)
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [])

  return (
    <div className={`page${loaded ? ' loaded' : ''}`}>
      <header>
        <div className="header-identity">
          <img
            src="/profile.png"
            alt=""
            className="avatar"
            aria-hidden="true"
            width="26"
            height="26"
          />
          <span>{profile.name}</span>
        </div>

        <div className="header-right">
          <div className="status-indicator">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.location}</span>
          </div>
          <button
            className="theme"
            type="button"
            aria-label="Toggle theme"
            onClick={() =>
              setTheme((currentTheme) =>
                currentTheme === 'light' ? 'dark' : 'light',
              )
            }
          >
            <ThemeIcon theme={theme} />
          </button>
        </div>
      </header>

      <main>
        <div className="hero">
          <h1>{profile.role}</h1>
          <p className="subtitle">{profile.summary}</p>
          <p className="education">{profile.education}</p>
        </div>

        <section>
          <h2 id="work-heading">Work</h2>
          <div className="projects">
            {workItems.map((item) => (
              <a
                key={item.name}
                className="project"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                <div className="project-info">
                  <span className="project-name">{item.name}</span>
                  <span className="project-tag">{item.tag}</span>
                </div>
                <span className="project-stars">{item.stars}</span>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 id="media-heading">Media</h2>
          <div className="media">
            {mediaItems.map((item) => (
              <a
                key={item.title}
                className="media-item"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                <span className="media-title">{item.title}</span>
                <span className="media-source">{item.source}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="activity-section">
          <h2 id="activity-heading">Activity</h2>
          <div className="github-contributions">
            <img
              src="https://ghchart.rshah.org/lperrious"
              alt="GitHub contributions"
            />
          </div>
        </section>
      </main>

      <footer>
        {footerLinks.map((item) => (
          <a
            key={item.text}
            href={item.href}
            target={item.href.startsWith('mailto:') ? undefined : '_blank'}
            rel={item.href.startsWith('mailto:') ? undefined : 'noreferrer'}
          >
            {item.text}
          </a>
        ))}
      </footer>
    </div>
  )
}

export default App
