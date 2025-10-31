import React from 'react'
import "../Style/Skills.css"
import htmlLogo from '../Images/html.png'
import cssLogo from '../Images/css.png'
import jsLogo from '../Images/js.png'
import reactLogo from '../Images/reactjs.png'
import javaLogo from '../Images/java.png'
import springBootLogo from '../Images/springboot.png'
import mySQLLogo from '../Images/mysql.png'
import gitLogo from '../Images/git.png'


export default function Skills() {
  const skills = [
    { name: 'HTML', logo: htmlLogo },
    { name: 'CSS', logo: cssLogo },
    { name: 'JavaScript', logo: jsLogo },
    { name: 'ReactJS', logo: reactLogo },
    { name: 'Java', logo: javaLogo },
    { name: 'SpringBoot', logo: springBootLogo },
    { name: 'MySQL', logo: mySQLLogo },
    { name: 'Git & GitHub', logo: gitLogo },
  ]

  return (
    <section id="skills">
      <h1>My Skills</h1>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <img src={skill.logo} alt={`${skill.name} logo`} />
            <h3>{skill.name}</h3>
            
          </div>
        ))}
      </div>
    </section>
  )
}