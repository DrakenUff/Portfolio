import React, { useState } from 'react'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="header">
      <div className="header-inner glass-card">
        <div className="logo">
          <span className="logo-text">
            <span className="text-gradient">✦</span> Rikesh Khatri
          </span>
          <span className="tag logo-tag">Data Analyst</span>
        </div>

        <nav className="nav">
          <a href="#hero" className="nav-link">Home</a>
          <a href="#skills" className="nav-link">Skills</a>
          <a href="#projects" className="nav-link">Work</a>
          <a href="#contact" className="nav-link">Contact</a>
          <a
            href="/Rikesh_Khatri_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn-primary btn-resume"
          >
            Resume
          </a>
        </nav>

        <button
          onClick={() => setIsOpen(true)}
          className="mobile-toggle"
          aria-label="Open menu"
        >
          ☰
        </button>
      </div>

      {/* These are now siblings of the glass-card box, not descendants — fixes the containing-block bug */}
      <div
        className={`mobile-overlay ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(false)}
      />

      <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        <button
          onClick={() => setIsOpen(false)}
          className="mobile-menu-close"
          aria-label="Close menu"
        >
          ✕
        </button>
        <a href="#hero" className="nav-link" onClick={() => setIsOpen(false)}>Home</a>
        <a href="#skills" className="nav-link" onClick={() => setIsOpen(false)}>Skills</a>
        <a href="#projects" className="nav-link" onClick={() => setIsOpen(false)}>Work</a>
        <a href="#contact" className="nav-link" onClick={() => setIsOpen(false)}>Contact</a>
        <a
          href="/Rikesh_Khatri_Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="btn-primary"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setIsOpen(false)}
        >
          Resume
        </a>
      </div>
    </header>
  )
}

export default Header