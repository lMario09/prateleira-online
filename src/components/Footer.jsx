import React from 'react';
import Titulo from './Titulo';

const Footer = () => {
  return (
    <footer className='bg-sky-700 text-white flex flex-col h-20 items-center justify-center'>
        <div className='w-10/12 flex flex-row justify-between items-center'>
        <h2 className='font-bold text-2xl text-white'>Prateleira Online</h2>
        <p>Desenvolvido com React e Tailwind CSS</p>
        </div>
        <p>&copy; 2026 Luis M. M. Leal. Todos os direitos reservados.</p>
    </footer>
  )
}

export default Footer
