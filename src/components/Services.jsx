import React from 'react'
import corte from "../assets/corte.png"
import maquillaje from "../assets/maquillaje.png"
import piel from "../assets/piel.png"
import { Link } from 'react-router-dom'
function Services(props) {
  return (
    <section className='flex flex-col gap-5 w-screen place-items-center'>

        <article className='flex gap-10'>

            <div className='flex flex-col gap-2'>
                <h2 className='text-center text-3xl'>Maquillaje</h2>
                <p className='line-clamp-1 text-center'>Anna Leonchart</p>
                <button className='border-2 py-3 place-self-center px-5'>Desde $20</button>
            </div>
            <img className='w-[40%] rotate-8' src={maquillaje} alt="" />
        </article>
        <article className='flex gap-10'>
<img className='w-[40%] rotate-8' src={piel} alt="" />
            <div className='flex flex-col gap-2' >
                <h2 className='text-center text-3xl'>Cuidado de piel</h2>
                <p className='line-clamp-1 text-center'>Mia Lissa</p>
                <button className='border-2 py-3 place-self-center px-5'>Desde $50</button>
            </div>
            
        </article> <article className='flex gap-10'>

            <div className='flex flex-col gap-2'>
                <h2 className='text-center text-3xl'>Corte de cabello</h2>
                <p className='line-clamp-1 text-center'>Eren Akerman</p>
                <button className='border-2 py-3 place-self-center px-5'>Desde $20</button>
            </div>
            <img className='w-[40%] ' src={corte} alt="" />
        </article>
        <Link to="/Formulario" state={props}><button className='border-2 py-3 px-5 place-self-center'>Agendar cita</button></Link>
    </section>
  )
}

export default Services