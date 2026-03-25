import React from 'react'

const Titulo = ({children}) => {
  return (
    <h1 className='font-bold text-2xl sm:text-3xl md:text-3xl lg:text-3xl xl:text-3xl w-16 sm:w-60 md:w-60 lg:w-60 xl:w-60 text-slate-200'>{children}</h1>
  )
}

export default Titulo
