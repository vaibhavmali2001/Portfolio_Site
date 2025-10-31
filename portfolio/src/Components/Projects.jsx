import React from 'react'
import "../Style/Projects.css"
import websitePic from "../Images/globalrobotics.png"

export default function Projects() {
  return (
    <section id="project">
      <h1>Projects</h1>
      
    <div className="projects-container">
      <div className="card" style={{ width: "18rem" }}>
  <img
    src={websitePic}
    className="card-img-top"
    alt="Global Robotics & AI Research Company Website"
  />
  <div className="card-body">
    <h4 className="card-title">Global Robotics & AI Research Company</h4>
    <p className="card-text">
      A modern and responsive website designed for Global Robotics & AI Research Company. 
      It showcases robotics innovations, AI solutions, training programs, and industry collaborations. 
      The site is optimized for performance, SEO, and user engagement.
    </p>
    <a
      href="https://globalroboticsai.co.in/"
      className="btn btn-primary"
      target="_blank"
      rel="noopener noreferrer"
    >
      Visit Website
    </a>
  </div>
</div>

     <div className="card" style={{ width: "18rem" }}>
  <img
    src={websitePic}
    className="card-img-top"
    alt="Peteria Project Thumbnail"
  />
  <div className="card-body">
    <h4 className="card-title">Peteria – Pet Care Management System</h4>
    <p className="card-text">
      Peteria is a full-stack web application developed for managing pet care services, 
      including veterinary appointments, pet hostel bookings, and breed information. 
      Built using Spring Boot, ReactJS, and MySQL, it streamlines interactions between 
      pet owners and service providers.
    </p>
    <a
      href="https://github.com/ShubhamTipale/Peteria--The-Platform-for-all-Pet-Related-Care-and-Needs.git"
      className="btn btn-primary"
      target="_blank"
      rel="noopener noreferrer"
    >
      View Project
    </a>
  </div>
</div>

    <div className="card" style={{ width: "18rem" }}>
  <img
    src={websitePic}
    className="card-img-top"
    alt="Book Mart Project Thumbnail"
  />
  <div className="card-body">
    <h4 className="card-title">Book Mart – Online Bookstore Application</h4>
    <p className="card-text">
      Book Mart is a full-stack online bookstore platform that allows users to browse, 
      purchase, and manage books with ease. Built using Spring Boot, ReactJS, and MySQL, 
      it features secure user authentication, dynamic book listings, and order management.
    </p>
    <a
      href="https://github.com/vaibhavmali2001/Book_Mart.git"
      className="btn btn-primary"
      target="_blank"
      rel="noopener noreferrer"
    >
      View Project
    </a>
  </div>
</div>

     
    </div>
    </section>
  )
}