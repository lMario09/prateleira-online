import React from 'react';
import Titulo from './Titulo';
import SpecialButton from './SpecialButton';

const Header = () => {
  return (
    <header className='bg-sky-700 flex h-16 items-center justify-center '>
        <nav className='w-10/12 flex flex-row justify-between items-center'>
            <Titulo>Prateleira Online</Titulo>
            <SpecialButton />
        </nav>
    </header>
  )
}

export default Header
