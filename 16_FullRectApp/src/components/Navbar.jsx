import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
    <header>
      <div className="container grid header-grid">
        <div className="logo">
          <Link to={"/"}>
          <h1>WorldAtlas</h1>
          </Link>
        </div>
        <nav>
          <ul>
            <NavLink to="/"><li>Home</li></NavLink>
            <NavLink to="/about"><li>About</li></NavLink>
            <NavLink to="/country"><li>Country</li></NavLink>
            <NavLink to="/contact"><li>Contact</li></NavLink>
          </ul>
        </nav>
      </div>
    </header>
    </>
  )
}

export default Navbar