import React from 'react'

const projects = [
  {
    title: 'Project One',
    desc: 'A short description of what this project does and the problem it solves.',
    tags: ['React', 'Node.js', 'MongoDB'],
    image: '',
    live: '#',
    code: '#',
  },
  {
    title: 'Project Two',
    desc: 'A short description of what this project does and the problem it solves.',
    tags: ['Next.js', 'Tailwind'],
    image: '',
    live: '#',
    code: '#',
  },
  {
    title: 'Project Three',
    desc: 'A short description of what this project does and the problem it solves.',
    tags: ['Vite', 'Express'],
    image: '',
    live: '#',
    code: '#',
  },
]

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <h2 className="section-heading">Projects</h2>
      <p className="section-subheading">Some things I've built recently</p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.title} className="project-card glass-card">
            {project.image && (
              <img src={project.image} alt={project.title} className="project-image" />
            )}
            <div className="project-body">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.live} className="project-link">Live Demo →</a>
                <a href={project.code} className="project-link">Code →</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects