import React from 'react'

function Title(props) {
  return (
    <>
    <div>
    <h2 className='text-4xl ml-5 text-center'>{props.name}</h2>
    <hr className='bg-black h-0.5 w-[90%] ml-5' /></div>
    </>
  )
}

export default Title