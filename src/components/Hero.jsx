import progileImg from '../profile.jpg'
import React from 'react'
import heroImg from '../assets/hero.png'

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Hi, I'm <span className="text-gradient">Rikesh Khatri</span> —
          Data Analyst & Aspiring Data Scientist
        </h1>

        <p className="hero-subtitle">
          I turn raw data into insights using Python, Pandas, and scikit-learn.
          Currently building projects in exploratory data analysis, visualization, and machine learning.
        </p>

        <div className="hero-actions">
          <button className="btn-primary">View Work</button>
          <a href="#contact" className="btn-secondary">Get in Touch</a>
        </div>
      </div>

      <div className="hero-image-wrap">
        <img src="/profile.jpeg" alt="Portrait" className="hero-image" />
        <span className="base">🐍 Python</span>
        <span className="framework">🐼 Pandas</span>
        <span className="vite">🤖 scikit-learn</span>
        <span className="hero-eyebrow hero-eyebrow-under">✦ Open to Data Analyst / Data Scientist roles</span> 
      </div>
    </section>
  )
}

export default Hero