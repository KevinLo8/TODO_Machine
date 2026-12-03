import React from 'react';
import { useTodos } from './CustomHooks/useTodos';
import { CreateTodoButton } from '../Components/CreateTodoButton';
import { TodoCounter } from '../Components/TodoCounter';
import { TodoItem } from '../Components/TodoItem';
import { TodoList } from '../Components/TodoList';
import { TodoHeader } from '../Components/TodoHeader';
import { TodoSearch } from '../Components/TodoSearch';
import { TodosLoading } from '../Components/TodosLoading';
import { TodosError } from '../Components/TodosError';
import { TodosEmpty } from '../Components/TodosEmpty';
import { TodoForm } from '../Components/TodoForm';
import { SearchedEmpty } from '../Components/SearchedEmpty';
import { ChangeAlert } from '../Components/ChangeAlert'
import { Modal } from '../Components/TodoModal';

function App() {
  const {
    searchedTodos,
    completeTodo,
    deleteTodo,
    loading,
    error,
    openModal,
    totalTodos,
    completedTodos,
    searchValue,
    setSearchValue,
    addTodo,
    setOpenModal,
    sincronizeTodos
  } = useTodos();

  return (
    <React.Fragment>
      <TodoHeader loading={loading}>

        <TodoCounter
          totalTodos={totalTodos}
          completedTodos={completedTodos}
        />

        <TodoSearch
          searchValue={searchValue}
          setSearchValue={setSearchValue}
        />

      </TodoHeader>

      <TodoList

        error={error}
        loading={loading}
        searchedTodos={searchedTodos}
        totalTodos={totalTodos}
        searchText={searchValue}

        onError={() => <TodosError />}
        onLoading={() => <TodosLoading />}
        onEmptyTodos={() => <TodosEmpty />}
        onEmptySearch={(searchText) => <SearchedEmpty searchText={searchText} />}

        render={todo => (

          <TodoItem
            key={todo.text}
            text={todo.text}
            completed={todo.completed}
            onComplete={() => completeTodo(todo.text)}
            onDelete={() => deleteTodo(todo.text)}
          />
        )}
      />

      <CreateTodoButton
        setOpenModal={setOpenModal}
      />

      {openModal && (
        <Modal>

          <TodoForm
            addTodo={addTodo}
            setOpenModal={setOpenModal}
          />

        </Modal>

      )}

      <ChangeAlert sincronize={sincronizeTodos} />

    </React.Fragment>
  );
}

export default App