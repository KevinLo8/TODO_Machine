import React from 'react';
import './TodoCounter.css';

function TodoCounter({ totalTodos, completedTodos, loading }) {
    return (

        totalTodos == 0 ?

            <h1 className={`notification ${!!loading && "TodoCounter--loading"}`} >No existe ningun ToDo</h1>

            :

            (
                totalTodos == completedTodos ?

                    <h1 className={`notification ${!!loading && "TodoCounter--loading"}`} >
                        Felicidades, has completado todas tu ToDos
                    </h1>

                    :

                    <h1 className={`notification ${!!loading && "TodoCounter--loading"}`} >
                        Has Completado <span className='completed-span'>{completedTodos}</span> de <span className='total-span'>{totalTodos}</span> ToDos
                    </h1>
            )

    );
}

export { TodoCounter };