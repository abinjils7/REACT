import {useState} from 'react'
 import { useNavigate } from 'react-router-dom'

const CreateBlog = ({blogs,setBlogs}) => {
    const[title,setTitle]=useState('')
    const[body,setBody]=useState('')
    const navigate=useNavigate()

    const handleSubmit=(e)=>{
        e.preventDefault();
        const newBlog={
            id:Date.now().toString(),
            title,
            body
        };
        setBlogs([...blogs,newBlog])
        navigate('/blogs');//redirect
    }
  return (
    <div>
        <h2>Create a Blog</h2>
        <form onSubmit={handleSubmit}>
          <input
          type="text"
          placeholder='Blog Title'
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
          />
          <br/>
          <textarea
            placeholder='Blog body'
            value={body}
            onChange={(e)=>setBody(e.target.value)}
            />
            <br/>
            <button type="submit">Add Blog</button>
            
        </form>
    </div>
  )
}

export default CreateBlog