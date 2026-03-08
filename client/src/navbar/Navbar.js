import './Navbar.css'
import React from 'react'
import { useState } from 'react';
import logo from '../assets/logo/logo.png'
import { Link } from 'react-router-dom'


function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);


  return (
    <div className='navbar'> 
      <div className='logo' >
        <img src={logo}></img>
      </div>
      <div className='header'>
        <h2>Blod Bank</h2>
      </div>
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link activeClass='active' to='/' spy={true} smooth={true} offset={-100} duration={500} >Home</Link>
        <Link activeClass='active' to='donation' spy={true} smooth={true} offset={-100} duration={500} >Donation Process</Link>
        <Link activeClass='active' to='ourVolunteers' spy={true} smooth={true} offset={-100} duration={500}> Our Leaders</Link>
        <Link activeClass='active' to='AddNewVolunteer' spy={true} smooth={true} offset={-100} duration={500}> Add Donator</Link>
      </div>
      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>
    </div>
       
  )
}

export default Navbar