import React from "react";

function UseLocalStorage(itemName, InitialValue) {
  const [sincronizedItem, setSincronizedItem] = React.useState(true);
  const [item, setItem] = React.useState(InitialValue);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);

  React.useEffect(() => {
    setTimeout(() => {
      try {
        const localStorageTodos = localStorage.getItem(itemName);

        let parsedItem;

        if (!localStorageTodos) {
          localStorage.setItem(itemName, JSON.stringify(InitialValue));
          parsedItem = InitialValue;
        } else {
          parsedItem = JSON.parse(localStorageTodos);
          setItem(parsedItem);
        }
      } catch (error) {
        setError(true);
      } finally {
        setLoading(false);
        setSincronizedItem(true)
      }

    }, 2000);
  }, [sincronizedItem])

  const updateItem = (newTodos) => {
    localStorage.setItem(itemName, JSON.stringify(newTodos));
    setItem(newTodos);
  }

  const sincronizeItem = () => {
    setLoading(true);
    setSincronizedItem(false);
  }

  return {
    item,
    updateItem,
    loading,
    error,
    sincronizeItem
  };
}

export { UseLocalStorage };