import React from 'react';
import './CreateTodoButton.css';

function CreateTodoButton({ setOpenModal }) {
  return (
    <button
      className='create-button'
      onClick={
        () => {
          setOpenModal(state => !state);
        }
      }
    >
      +
    </button>
  );
}

export { CreateTodoButton };