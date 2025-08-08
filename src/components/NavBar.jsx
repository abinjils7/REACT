 import React from 'react'
 import { Link } from 'react-router-dom'
 
 const NavBar = () => {
   return (
     <nav>
       <h1> My Blog</h1> 
       <Link to="/CreateBlog">Create Blog</Link> | <Link to="/blogs">All Blogs</Link>
    </nav>
   )
 }
 
 export default NavBar