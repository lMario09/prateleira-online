import React, { useState } from 'react';
import SubTitulo from './SubTitulo';
import Button from './Button';

const AddItem = ({ dadosForm, setDadosForm, onSubmit }) => {
  const [modal, setModal] = useState(false);

  const toggleModal = () => {
    setModal(!modal);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDadosForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(dadosForm);
    toggleModal();
  }

  return (
    <>
      <section>
        <button
          className='w-full sm:w-auto bg-sky-700 text-sky-50 px-4 sm:px-6 py-2 sm:py-3 text-sm font-bold rounded-md'
          onClick={toggleModal}
        >
          + Adicionar Item
        </button>

        {modal && (
          <section className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm'>
            <div className='w-full max-w-lg rounded-3xl bg-white shadow-2xl'>
              <nav className='flex items-center justify-between border-b px-6 py-4'>
                <SubTitulo>Adicionar Item</SubTitulo>
                <button
                  onClick={toggleModal}
                  className='text-gray-400 hover:text-gray-600 transition'
                >
                  X
                </button>
              </nav>

              <form className='space-y-4 px-6 py-5' onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="nome">Nome</label>
                  <input
                    className='w-full rounded-md border border-gray-500 px-3 py-2 text-sm shadow-sm focus:border-sky-600 focus:ring-1 focus:ring-sky-600 outline-none'
                    type="text"
                    name="nome"
                    value={dadosForm.nome}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="descricao">Descrição</label>
                  <textarea
                    className='w-full rounded-md border border-gray-500 px-3 py-2 text-sm shadow-sm focus:border-sky-600 focus:ring-1 focus:ring-sky-600 outline-none'
                    name="descricao"
                    rows="4"
                    cols="50"
                    value={dadosForm.descricao}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="preco">Preço</label>
                  <input
                    className='w-full rounded-md border border-gray-500 px-3 py-2 text-sm shadow-sm focus:border-sky-600 focus:ring-1 focus:ring-sky-600 outline-none'
                    type="number"
                    name="preco"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    value={dadosForm.preco}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <Button type="submit" onClick={toggleModal}>Enviar</Button>
                </div>
              </form>
            </div>
          </section>
        )}
      </section>
    </>
  );
};

export default AddItem;
