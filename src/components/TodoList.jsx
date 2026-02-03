import { useSelector, useDispatch } from 'react-redux'
import { deleteTodo } from '../features/todo/todoSlice'


const TodoList = () => {
const todos = useSelector(state => state.todo.todos)
const dispatch = useDispatch()


return (
<ul className="todo-list">
{todos.map(todo => (
<li key={todo.id}>
<span>{todo.text}</span>
<button onClick={() => dispatch(deleteTodo(todo.id))}>Delete</button>
</li>
))}
</ul>
)
}


export default TodoList