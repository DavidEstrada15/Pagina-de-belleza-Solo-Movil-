import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from "./pages/Home.jsx"
import Formulario from "./pages/Formulario.jsx"
function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Home></Home>}></Route>
      <Route path='/Formulario' element={<Formulario></Formulario>}></Route>
    </Routes>
    </>
  )
}

export default App
