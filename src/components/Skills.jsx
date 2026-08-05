import React from 'react'

const skills = [
  { icon: '🐍', name: 'Python', level: 'Advanced' },
  { icon: '📊', name: 'Matplotlib', level: 'Advanced' },
  { icon: '📈', name: 'Power BI', level: 'Advanced' },
  { icon: '🗄️', name: 'MySQL', level: 'Advanced' },
  { icon: '🔧', name: 'Git & GitHub', level: 'Advanced' },
  { icon: '🐼', name: 'Pandas', level: 'Basics' },
  { icon: '🔢', name: 'NumPy', level: 'Basics' },
  { icon: '🤖', name: 'Scikit-learn', level: 'Basics' },
]

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <h2 className="section-heading">Skills</h2>
      <p className="section-subheading">Tools and technologies I work with</p>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill.name} className="skill-card glass-card">
            <div className="skill-icon">{skill.icon}</div>
            <div className="skill-name">{skill.name}</div>
            <div className="skill-level">{skill.level}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills