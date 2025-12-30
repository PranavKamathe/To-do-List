import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { FaEdit } from "react-icons/fa"
import { AiFillDelete } from "react-icons/ai"
import { v4 as uuidv4 } from 'uuid'

function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(true)

  // Load todos from Local Storage
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos")
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos))
    }
  }, [])

  // Save todos to Local Storage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  const handleAdd = () => {
    if (todo.trim().length <= 3) return

    setTodos([
      ...todos,
      { id: uuidv4(), todo: todo.trim(), isCompleted: false }
    ])

    setTodo("")
  }

  const handleEdit = (id) => {
    const t = todos.find(item => item.id === id)
    if (!t) return

    setTodo(t.todo)
    setTodos(todos.filter(item => item.id !== id))
  }

  const handleDelete = (id) => {
    setTodos(todos.filter(item => item.id !== id))
  }

  const handleCheckbox = (id) => {
    setTodos(
      todos.map(item =>
        item.id === id
          ? { ...item, isCompleted: !item.isCompleted }
          : item
      )
    )
  }

  const toggleFinished = () => {
    setShowFinished(!showFinished)
  }

  return (
    <>
      <Navbar />

      <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] md:w-[35%]">

        <h1 className="font-bold text-center text-3xl">
          iTask - Manage your todos at one place
        </h1>

        {/* Add Todo */}
        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className="text-2xl font-bold">Add a Todo</h2>

          <div className="flex">
            <input
              type="text"
              value={todo}
              onChange={(e) => setTodo(e.target.value)}
              className="w-full rounded-full px-5 py-1"
              placeholder="Enter your task"
            />

            <button
              onClick={handleAdd}
              disabled={todo.trim().length <= 3}
              className="bg-violet-800 mx-2 rounded-full hover:bg-violet-950 disabled:bg-violet-500 p-4 py-2 text-sm font-bold text-white"
            >
              Save
            </button>
          </div>
        </div>

        {/* Show Finished */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={showFinished}
            onChange={toggleFinished}
          />
          <label>Show Finished</label>
        </div>

        <div className="h-px bg-black/20 w-[90%] mx-auto my-2"></div>



        {/* Todos List */}
        <h2 className="text-2xl font-bold">Your Todos</h2>

        <div className="todos">
          {todos.length === 0 && (
            <div className="m-5 text-center">No Todos to display</div>
          )}

          {todos.map(item => (
            (showFinished || !item.isCompleted) && (
              <div
                key={item.id}
                className="todo flex my-3 justify-between items-center"
              >
                <div className="flex gap-4 items-center">
                  <input
                    type="checkbox"
                    checked={item.isCompleted}
                    onChange={() => handleCheckbox(item.id)}
                  />

                  <span className={item.isCompleted ? "line-through" : ""}>
                    {item.todo}
                  </span>
                </div>

                <div className="buttons flex gap-2">
                  <button
                    onClick={() => handleEdit(item.id)}
                    className="bg-violet-800 hover:bg-violet-950 p-2 text-white rounded-md"
                  >
                    <FaEdit />
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="bg-violet-800 hover:bg-violet-950 p-2 text-white rounded-md"
                  >
                    <AiFillDelete />
                  </button>
                </div>
              </div>
            )
          ))}
        </div>

      </div>
    </>
  )
}

export default App

