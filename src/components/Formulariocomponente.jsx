import React, { useEffect } from 'react'
import { supabase } from '../supaBaseclient'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
function Formulario() {
  const [repetido, setRepetido]= useState(false)
  const location= useLocation()
          const {name} = location.state
          console.log(name)
  const [formulario, setFormulario] = useState({
    telefono: "",
    fecha: "",
    hora: "",
    servicio: "",
    observaciones: ""
  })
  const [opciones, setOpciones]= useState([])

  const handleOptions= async () =>{
    const {data,error}= await supabase
    .from("servicio")
    .select("*")

    if (error) {
      console.log(error)
    }else{
          setOpciones(data)
    }

  }

  useEffect(
    ()=>{
      handleOptions()
    }
  )

  const handleChange= (e) =>{
    setFormulario(
      {
        ...formulario,
        [e.target.name]: e.target.value,
      }
    )
handlenorepeat()
  }

  const handlenorepeat = async () =>{
        const {data,error}= await supabase.from('citas').select("*").eq("servicio", formulario.servicio).eq("hora", formulario.hora);
        if (data.length > 0) {
          setRepetido(true)
        }else{
              setRepetido(false)
        }
  }

  useEffect(

  () =>{
    handlenorepeat()
  }
  )
  const handleSubmit= async (e) => {
    handlenorepeat()
    e.preventDefault()

if (repetido) {
  alert("Ponlo en otra hora")
}else{
 const {data,error}= await supabase.from("citas")
    .insert([{
      nombre: name,
      telefono: formulario.telefono,
      hora: formulario.hora,
      servicio: formulario.servicio,
      fecha: formulario.fecha,
      observaciones: formulario.observaciones
    }])

    if (error){
      console.log(error)
    }
    location.reload()
}
   
  }
  return (
    <form onSubmit={handleSubmit} className='flex flex-col w-screen gap-2'>
       <label className='text-2xl ml-10' htmlFor="telefono:">Telefono:</label>
        <input onChange={handleChange} required className='border-2 py-2 bg-transparent place-self-center w-[70%]' name='telefono' id='telefono' type="text" />
        <label className='text-2xl ml-10' htmlFor="fecha">Fecha:</label>
        <input onChange={handleChange} required className='border-2 py-2 bg-transparent place-self-center w-[70%]' type="date" name="fecha" id="fecha" />
        <label className='text-2xl ml-10' htmlFor="hora">Hora:</label>
        <select value={formulario.hora} onChange={handleChange} required className='border-2 py-2 bg-transparent place-self-center w-[70%]' name="hora" id='hora'>
        <option disabled selected value="">Eliga una hora</option>
        <option value="09:00">09:00</option>
        <option value="09:30">09:30</option>
        <option value="10:00">10:00</option>
        <option value="10:30">10:30</option>
        <option value="14:00">14:00</option>
        <option value="14:30">14:30</option>
        <option value="17:00">17:00</option>
        <option value="18:00">18:00</option>
        </select>
        <label className='text-2xl ml-10' htmlFor="servicio">Servicio:</label>
        <select value={formulario.servicio} onChange={handleChange}  required className='border-2 py-2 bg-transparent place-self-center w-[70%]' name="servicio" id='servicio'>
{
opciones.map(opcion => (
  <option key={opcion.id} value={opcion.nombreservicio}>{opcion.nombreservicio}</option>
))
}
        </select>
        <label className='text-2xl ml-10' htmlFor="observaciones">Observaciones:</label>
        <textarea required value={formulario.observaciones} onChange={handleChange} className='border-2 py-2 bg-transparent place-self-center w-[70%]' name="observaciones" id='observaciones'></textarea>
        <button className='text-white bg-black place-self-center w-[70%] py-2'>Agendar Cita</button>
    </form>
  )
}

export default Formulario