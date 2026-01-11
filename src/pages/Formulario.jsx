import React from 'react'
import Header from "../components/Header.jsx"
import Title from "../components/Title.jsx"
import Nav from "../components/Nav.jsx"
import Formulariocomponente from "../components/Formulariocomponente.jsx"
import { useLocation } from 'react-router-dom'
function Formulario() {
     const location= useLocation()
        const {comida} = location.state
return (
    <>
    <div className='sm:hidden flex flex-col gap-5 bg-linear-to-b from-red-300 via-red-100 to-red-50'>
    <Header></Header>
    <Title name= 'Escoje tu cita'></Title>
    <Formulariocomponente ></Formulariocomponente>
    <Nav></Nav>
   </div>
    </>
  )}
  


export default Formulario