import React from 'react'
import { Link } from 'react-router-dom'

const BlogList = ({blogs}) => {
  return (
    <div>
        <h2>All blogs</h2>
        {blogs.map((blog)=>(
          <div key={blog.id}>
            <h3>{blog.title}</h3>
            <Link to={`/blogs/${blog.id}`}>Read More</Link>
            <hr/>
            </div>
        ))}
    </div>
  )
}

export default BlogList