import React, { useState } from 'react'

const Todo = () => {
  const [text, setText] = useState("")
  const [todo, setTodo] = useState([])
  const [priority, setPriority] = useState("")

  const handleTodo = () => {
    let todoList = {
      id: Date.now(),
      text: text,
      priority: priority,
      status: false,
    }
    const todoArr = [...todo, todoList]
    setTodo(todoArr)
    setText('')
    setPriority('')
  }

  const handleText = (e) => setText(e.target.value)
  const handlePriority = (e) => setPriority(e.target.value)

  const handleToggle = (id) => {
    var newArr = todo.map((e) =>
      e.id === id ? { ...e, status: !e.status } : e
    )
    setTodo(newArr)
  }

  const handleDelete = (id) => {
    var dltArr = todo.filter((e) => e.id !== id)
    setTodo(dltArr)
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Input Form */}
      <div className="flex gap-2 mb-6">
        <input
          value={text}
          onChange={handleText}
          type="text"
          placeholder="Enter task here..."
          className="border rounded-lg px-3 py-2 w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          value={priority}
          onChange={handlePriority}
          type="text"
          placeholder="Enter priority..."
          className="border rounded-lg px-3 py-2 w-1/4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition disabled:bg-gray-400"
          onClick={handleTodo}
          disabled={text === ""}
        >
          Add
        </button>
      </div>

      {/* Table */}
      <table className="w-full border-collapse border border-gray-300 shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-300 px-4 py-2 text-left">Task</th>
            <th className="border border-gray-300 px-4 py-2 text-left">Priority</th>
            <th className="border border-gray-300 px-4 py-2 text-left">Status</th>
            <th className="border border-gray-300 px-4 py-2 text-left">Delete</th>
          </tr>
        </thead>
        <tbody>
          {todo.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">{item.text}</td>
              <td className="border border-gray-300 px-4 py-2">{item.priority}</td>
              <td className="border border-gray-300 px-4 py-2">
                <button
                  onClick={() => handleToggle(item.id)}
                  className={`px-3 py-1 rounded-lg text-white transition ${item.status ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"
                    }`}
                >
                  {item.status ? "Done" : "Not Done"}
                </button>
              </td>
              <td className="border border-gray-300 px-4 py-2 text-center">
                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-gray-300 hover:bg-gray-400 text-black px-3 py-1 rounded-lg transition"
                >
                  X
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Todo
