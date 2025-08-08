import React from 'react'
import { useParams } from 'react-router-dom'

const BlogDetails = ({blogs}) => {
    const {id}=useParams();
    const blog=blogs.find((b)=>b.id===id);
    if(!blog){
        return<h2>Blog NOt Found</h2>;
    }
  return (
    <div>
        <h2> {blog.title}</h2>
         <p>{blog.body}</p>  
       
    </div>
  )
}

export default BlogDetails