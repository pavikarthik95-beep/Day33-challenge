import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'


const App = () => {
return (
<div className="container">
<h1>📝 Todo App (Redux Toolkit)</h1>
<TodoInput />
<TodoList />
</div>
)
}


export default App