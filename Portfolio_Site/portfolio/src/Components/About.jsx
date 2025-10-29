import React from 'react'
import "../Style/About.css"
import aboutImg from "../Images/aboutMe.png"

export default function About() {
  return (
    <div>
       <section id="about" className="about">
      <h2>About Me</h2>
      <div className="aboutContent">
      
      <div className="about-info">
      <p>
        I’m <strong>Vaibhav Mali</strong>, a passionate and detail-oriented
        Full Stack Java Developer. I completed my PG-Diploma in Advanced
        Computing from CDAC Pune and hold a B.Tech (Agril.) from Dr. Balasaheb
        Sawant Kokan Krishi Vidyapeeth, Dapoli.
      </p>
      <p>
        I enjoy working on both frontend and backend technologies, focusing on
        smooth user experiences and efficient backend systems.
      </p>
        <ul>
          <li><strong>Location:</strong> Sangli, Maharashtra</li>
          <li><strong>Email:</strong> vaibhavmali2387@gmail.com</li>
          <li><strong>Phone:</strong> +91 93709 96007</li>
          <li>
            <strong>LinkedIn:</strong>{" "}
            <a href="https://www.linkedin.com/in/vaibhav-mali-950a73241" target="_blank" rel="noreferrer">
              linkedin.com/in/vaibhav-mali
            </a>
          </li>
          <li>
            <strong>GitHub:</strong>{" "}
            <a href="https://github.com/vaibhavmali2001" target="_blank" rel="noreferrer">
              github.com/vaibhavmali2001
            </a>
          </li>
        </ul>
      </div>
      <img src={aboutImg}/>
      </div>
    </section>
    </div>
  )
}
