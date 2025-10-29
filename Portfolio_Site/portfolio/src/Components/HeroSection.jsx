import React from 'react'
import "../Style/HeroSection.css"
import profilePic from "../Images/profilePic.png"
export default function HeroSection() {
    return (
        <div className='heroSection'>
            <div className="imageSection">
                <img src={profilePic} alt="Vaibhav Mali" />
            </div>
            <div className="textSection">
                <h1>Hi, I'm Vaibhav Mali</h1>
                <br />
                <p>A Full Stack Java Developer specializing in Spring Boot, ReactJS, and MySQL.
                    I love turning ideas into functional and user-friendly web applications.</p>
                <br />
                <button>Contact Me</button>
            </div>
        </div>
    )
}
