import './TodoList.css';

function TodoList(props) {
    return (
        <section className='TodoList-container'>
            {props.error && props.onError()}
            {props.loading && props.onLoading()}

            {(!props.loading && !props.totalTodos) && props.onEmptyTodos()}

            {(!!props.totalTodos && !props.searchedTodos.length) && props.onEmptySearch(props.searchText)}

            {(!props.loading && !props.error) && props.searchedTodos.map(props.render)}

            <ul className="list">
                {props.children}
            </ul>
        </section>
    );
}

export { TodoList };