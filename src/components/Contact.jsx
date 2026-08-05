import React, { useState } from 'react'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(form)
  }

  return (
    <section id="contact" className="contact">
      <h2 className="section-heading">Get in Touch</h2>
      <p className="section-subheading">
        Have a project in mind or just want to say hi? My inbox is open.
      </p>

      <form className="contact-form glass-card" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="eg.Balen Shah"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="eg.balen@gmail.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Describe here..."
            value={form.message}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>
          Send Message
        </button>
      </form>

      <div className="contact-socials">
        <a href="https://github.com/DrakenUff" className="social-link" aria-label="GitHub">🐙</a>
        <a href="https://www.linkedin.com/in/rikesh-khatri-5b36723a1/" className="social-link" aria-label="LinkedIn">💼</a>
        <a href="mailto:rikeshkhatri2003@gmail.com" className="social-link" aria-label="Email">✉️</a>
      </div>
    </section>
  )
}

export default Contact