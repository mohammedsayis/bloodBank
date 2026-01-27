import './Navbar.css'
import React from 'react'
import { useState } from 'react';
import logo from '../assets/logo/logo.png'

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
        <a href='/'>Home</a>
        <a href='/donation'>Donators</a>
        <a href='ourVolunteers'> Our Leaders</a>
        <a href='/AddNewVolunteer'> Add Donator</a>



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