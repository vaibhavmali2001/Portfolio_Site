import React, { useState } from 'react'
import "../Style/NavBar.css"

export default function NavBar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleNavClick = (e, id) => {
        e.preventDefault();
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setIsMenuOpen(false);
    };

    return (
        <div className='navBar'>
            <div className="navItems">
                <div className="navLogo">Vaibhav Mali</div>

                <div className="hamburger" onClick={toggleMenu}>
                    <span>☰</span>
                </div>

                <ul className={isMenuOpen ? 'active' : ''}>
                    <li><a href="#home" onClick={(e) => handleNavClick(e, 'home')}>Home</a></li>
                    <li><a href="#about" onClick={(e) => handleNavClick(e, 'about')}>About</a></li>
                    <li><a href="#skills" onClick={(e) => handleNavClick(e, 'skills')}>Skills</a></li>
                    <li><a href="#projects" onClick={(e) => handleNavClick(e, 'project')}>Projects</a></li>
                    <li><a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a></li>
                </ul>
            </div>
        </div>
    )
}