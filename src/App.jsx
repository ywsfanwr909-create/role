import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout'
// import { Children } from 'react'
import Home from './Components/Home'
import Contact from './Components/Contact'
import About from './Components/About'
import NotFound from './Components/NotFound'
import Post from './Components/Post'
import Lamp from './Components/Lamp'
import All from './Components/All'
import Portrait from './Components/Portrait'
import Natural from './Components/Natural'
import Technical from './Components/Technical'
import Equipment from './Components/Equipment'


const routing  =createBrowserRouter([
  {path:"/", element: <Layout/>,
  children: [
    {index: true, element: <Home/> },
    {path:"المدونة", element: <Contact/>,
      children:[
        {index: true, element: <All/> },
        {path:"إضاءة", element: <Lamp/>},
        {path:"بورتريه", element: <Portrait/>},
        {path:"مناظر طبيعية", element: <Natural/>},
        {path:"تقنيات", element: <Technical/>},
        {path:"معدات", element: <Equipment/>},
        
      ]
    },
    {path:"من نحن", element: <About/>},
    {path:"post/:slug", element: <Post/>},
    {path:"*", element: <NotFound/>},
  ]}
])
function App() {

  return (
    <>
      <RouterProvider  router={routing}/>
    </>
  )
}

export default App
