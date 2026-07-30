import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-text">© {new Date().getFullYear()} Your Name. All rights reserved.</span>
        <div className="footer-links">
          <a href="#hero">Home</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Work</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer