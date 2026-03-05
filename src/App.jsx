import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter,Routes,Link,Route} from 'react-router-dom'
import Login from './Login'
import Register from './Register'


function App() {

  return (
          <BrowserRouter>
          <Link to="/login">Login</Link>
          
          <Routes>
            <Route path="/login" element={<Login/>}></Route>
            <Route path="/register" element={<Register/>}></Route>
          </Routes>
          </BrowserRouter>
  )
}

export default App
