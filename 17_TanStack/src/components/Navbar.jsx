import React from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <ul className='nav'>
            <li><Link to={"/"}>Home</Link></li>
            <li><Link to={"/api"}>Api</Link></li>
            <li><Link to={"/pagi"}>pagination</Link></li>
            <li><Link to={"/infi"}>infinite-Scroll</Link></li>
        </ul>
    </div>
  )
}

export default Navbar