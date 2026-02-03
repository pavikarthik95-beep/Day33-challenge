import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlice'


const TodoInput = () => {
const [text, setText] = useState('')
const dispatch = useDispatch()


const handleAdd = () => {
if (text.trim() !== '') {
dispatch(addTodo(text))
setText('')
}
}


return (
<div className="input-box">
<input
type="text"
placeholder="Enter todo"
value={text}
onChange={(e) => setText(e.target.value)}
/>
<button onClick={handleAdd}>Add</button>
</div>
)
}
export default TodoInput