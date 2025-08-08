 import React,{useState} from 'react'
 import{BrowserRouter,Routes,Route} from 'react-router-dom'
import NavBar from './components/NavBar'
import BlogDetails from './pages/BlogDetails'
import CreateBlog from './pages/CreateBlog'
import BlogList from './pages/BlogList'
 
 const App = () => {

  const [blogs,setBlogs]=useState([])
  
   return (
     <div>
      <BrowserRouter> 
       <NavBar/>
         <Routes>
             <Route path="/createblog" element={<CreateBlog blogs={blogs} setBlogs={setBlogs}/>}/>
             <Route path="/blogs"  element={<BlogList blogs={blogs}/>}/>
             <Route path="/blogs/:id"  element={<BlogDetails blogs={blogs}/>}>
             </Route>
         </Routes>
      </BrowserRouter>
     

     </div>
   )
 }
 
 export default App