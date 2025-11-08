import { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setShowFinished] = useState(true);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  const saveToLS = (newTodos) => {
    localStorage.setItem("todos", JSON.stringify(newTodos));
  };

  const handleAddOrEdit = () => {
    if (todo.trim().length < 3) return;

    let newTodos;
    if (editId) {
      newTodos = todos.map((t) =>
        t.id === editId ? { ...t, todo } : t
      );
      setEditId(null);
    } else {
      newTodos = [...todos, { id: uuidv4(), todo, isCompleted: false }];
    }

    setTodos(newTodos);
    saveToLS(newTodos);
    setTodo("");
  };

  const handleDelete = (id) => {
    const newTodos = todos.filter((item) => item.id !== id);
    setTodos(newTodos);
    saveToLS(newTodos);
  };

  const handleCheckbox = (id) => {
    const newTodos = todos.map((item) =>
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    );
    setTodos(newTodos);
    saveToLS(newTodos);
  };

  const handleEdit = (id) => {
    const t = todos.find((item) => item.id === id);
    setTodo(t.todo);
    setEditId(id);
  };

  const handleClearCompleted = () => {
    const newTodos = todos.filter((item) => !item.isCompleted);
    setTodos(newTodos);
    saveToLS(newTodos);
  };

  return (
    <>
      <Navbar />
      <div className="mx-3 container md:mx-auto my-5 rounded-xl p-3 bg-violet-100 min-h-[80vh] md:w-1/2 shadow-lg">
        <h1 className="font-bold text-center text-3xl text-violet-900">
          iTask - Manage Your Todos
        </h1>

        {/* Add Todo */}
        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">Add a Todo</h2>
          <div className="flex">
            <input
              onChange={(e) => setTodo(e.target.value)}
              value={todo}
              type="text"
              placeholder="Write your task..."
              className="w-full rounded-full px-5 py-2 border border-violet-300 focus:ring-2 focus:ring-violet-600 outline-none"
            />
            <button
              onClick={handleAddOrEdit}
              disabled={todo.trim().length < 3}
              className="bg-violet-800 mx-2 hover:bg-violet-950 disabled:bg-violet-500 p-4 py-2 text-sm font-bold text-white rounded-full"
            >
              {editId ? "Update" : "Save"}
            </button>
          </div>
        </div>

        {/* Show Finished */}
        <div className="flex items-center gap-2 my-3">
          <input
            type="checkbox"
            checked={showFinished}
            onChange={() => setShowFinished(!showFinished)}
          />
          <label>Show Finished</label>
        </div>

        {/* Clear Completed Button */}
        <button
          onClick={handleClearCompleted}
          className="bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 rounded-md my-2"
        >
          Clear Completed
        </button>

        <div className="border-t border-gray-400 my-3"></div>

        {/* Todos List */}
        <h2 className="text-2xl font-semibold">Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && (
            <div className="m-5 text-gray-500">No Todos to display</div>
          )}
          {todos
            .filter((item) => showFinished || !item.isCompleted)
            .map((item) => (
              <div
                key={item.id}
                className="todo flex justify-between items-center bg-white p-3 rounded-lg shadow-sm my-2"
              >
                <div className="flex items-center gap-3">
                  <input
                    onChange={() => handleCheckbox(item.id)}
                    type="checkbox"
                    checked={item.isCompleted}
                  />
                  <div
                    className={`${
                      item.isCompleted
                        ? "line-through text-gray-500"
                        : "text-gray-800"
                    }`}
                  >
                    {item.todo}
                  </div>
                </div>
                <div className="buttons flex gap-2">
                  <button
                    onClick={() => handleEdit(item.id)}
                    className="bg-blue-600 hover:bg-blue-700 p-2 text-white rounded-md"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="bg-red-600 hover:bg-red-700 p-2 text-white rounded-md"
                  >
                    <AiFillDelete />
                  </button>
                </div>
              </div>
            ))}
        </div>

        {/* Summary */}
        <div className="mt-4 text-sm text-gray-700">
          Total: {todos.length} | Completed:{" "}
          {todos.filter((t) => t.isCompleted).length}
        </div>
      </div>
    </>
  );
}

export default App;
