import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { GiHamburgerMenu } from "react-icons/gi";

const Navbar = () => {

  const [show, setShow] = useState(false)
  return (
    <>
    <header>
      <div className="container grid header-grid">
        <div className="logo">
          <Link to={"/"}>
          <h1>WorldAtlas</h1>
          </Link>
        </div>
        <nav className={show? "menu-mob" : "menu-web"}>
          <ul>
            <NavLink to="/"><li>Home</li></NavLink>
            <NavLink to="/about"><li>About</li></NavLink>
            <NavLink to="/country"><li>Country</li></NavLink>
            <NavLink to="/contact"><li>Contact</li></NavLink>
          </ul>
        </nav>
        <button className='ham-btn btn' onClick={()=>{setShow(!show)}}>
            <GiHamburgerMenu />
        </button>
      </div>
    </header>
    </>
  )
}

export default Navbar