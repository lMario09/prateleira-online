import React from 'react'

const Button = ({children}) => {
  return (
    <button className='bg-sky-700 text-sky-50 px-6 py-2 text-sm font-bold rounded-md hover:bg-sky-800 transition shadow-md'>{children}</button>
  )
}

export default Button
