import React from 'react';
import './TodoSearch.css';

function TodoSearch({ searchValue, setSearchValue, loading }) {
    return (
        <input
            className="search-input"
            value={searchValue}
            placeholder="Cortar Cebollas"
            onChange={
                (event) => {
                    setSearchValue(event.target.value);
                }
            }
            disabled={loading}
        />
    );
}

export { TodoSearch };