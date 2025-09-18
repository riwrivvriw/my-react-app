import { useState } from 'react'
import Bmi from './Bmi.jsx'
import Hello from './Hello.jsx'
import About from './About.jsx'
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom' 

export default function App() {

  return (
    <>
      <BrowserRouter>
        <div>
          <h1>Hello This is Router page</h1>
          <ul>
            <li><Link to="/Bmi">BMI Calculator</Link></li>
            <li><Link to="/Hello">Hello</Link></li>
            <li><Link to="/Hello?fname=pongpipat&lname=angart">Pongpipat</Link></li>
            <li><Link to="/About">About me</Link></li>
            <li><Link to="/Hello/pongpipat/angart">Pongpipat</Link></li>
          </ul>
          <Routes>
            <Route path="/About" element={<About></About>}></Route>
            <Route path="/Bmi" element={<Bmi></Bmi>}></Route>
            <Route path="/Hello" element={<Hello></Hello>}></Route>
            <Route path="/Hello/:fname/:lname" element={<Hello />} />
          </Routes>
        </div>
      </BrowserRouter>
    </>
  )
}