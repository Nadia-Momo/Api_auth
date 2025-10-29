import React from 'react'
import { createRoutesFromElements, Route, RouterProvider } from 'react-router'
import { createBrowserRouter } from 'react-router'

import { ToastContainer } from 'react-toastify'
import Register from './Components/Registration'
import Login from './Components/Login'



const App = () => {
  const myRoute=createBrowserRouter(createRoutesFromElements(
   <Route>
     <Route path='/' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
   </Route>
   
  ))
  return (
    <>
     <ToastContainer />
<RouterProvider router={myRoute}/>
    </>
  )
}

export default App