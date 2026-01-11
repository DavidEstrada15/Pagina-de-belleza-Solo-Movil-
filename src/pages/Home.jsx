import React from 'react'
import Header from "../components/Header.jsx"
import Title from "../components/Title.jsx"
import Services from "../components/Services.jsx"
import Nav from "../components/Nav.jsx"
import Auth from "../components/Auth.jsx"

import { supabase } from '../supaBaseclient.js'
import { useEffect, useState } from 'react'
function Home() {
   let [user,setUser] = useState(null)
  
      useEffect(() =>{
          supabase.auth.getSession().then(({
              data: {session}
          }) =>{
              setUser(session?.user ?? null)
          })
  
          const {data: listener} = supabase.auth.onAuthStateChange((_event, session) =>{
              setUser(session?.user ?? null)
          })
  
          return () =>{
              listener.subscription.unsubscribe()
          }
          
         
      })
  if (!user) {
    return (
    <div className='sm:hidden flex flex-col gap-5 bg-gradient-to-b from-red-300 via-red-100 to-red-50 h-screen place-content-center'>
      <h2 className='text-2xl place-self-center font-bold'>Inicia sesion con Google</h2>
   <Auth></Auth>
   </div>
  )
  }else{
    return (
    <div className='sm:hidden flex flex-col gap-5 bg-gradient-to-b from-red-300 via-red-100 to-red-50'>
    <Header></Header>
    <Title name= 'ESPECIALISTAS'></Title>
    <Services name={user.identities[0].identity_data.name}></Services>
    <Nav></Nav>
   </div>
  )}
  
}

export default Home