import React from 'react'

const projects = [
  {
    title: 'Diwali Sales Analysis',
    desc: 'Cleaned and explored sales data to find purchasing patterns across states, age groups, customer segments, and product categories, then visualized the findings to support business decisions.',
    tags: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    image: '',
    code: 'https://github.com/DrakenUff/data-visualization/blob/main/Diwali_Sales_Analysis.ipynb',
    live: '',
  },
  {
    title: 'Life Expectancy Analysis',
    desc: 'Analyzed global life expectancy data, handled missing values, and studied correlations to understand how healthcare, education, and economic indicators affect life expectancy.',
    tags: ['Python', 'Pandas', 'Seaborn'],
    image: '',
    code: 'https://github.com/DrakenUff/data-visualization/blob/main/Life_Expectancy_Analysis.ipynb',
    live: '',
  },
  {
    title: 'Nepal Football Performance Analysis',
    desc: 'Analyzed international football match data, engineered features like goal difference and goals conceded, and built interactive Power BI dashboards to track performance trends.',
    tags: ['Python', 'Power BI', 'Matplotlib'],
    image: '',
    code: 'https://github.com/DrakenUff/data-visualization/blob/main/Nepal_Football_Analysis.ipynb',
    live: '',
  },
]

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <h2 className="section-heading">Projects</h2>
      <p className="section-subheading">Data analysis projects I've built</p>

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
                {project.live && (
                  <a href={project.live} className="project-link" target="_blank" rel="noreferrer">
                    Dashboard →
                  </a>
                )}
                {project.code && (
                  <a href={project.code} className="project-link" target="_blank" rel="noreferrer">
                     Notebook →
                  </a>
              )}
                
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects