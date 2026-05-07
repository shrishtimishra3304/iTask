import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
function App() {
  const [todo, setTodo] = useState("");
    const [todos, setTodos] = useState(() => {
    // This function runs only ONCE when the component first loads
    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
      return JSON.parse(storedTodos);
    }
    return []; // Return empty array if nothing is in local storage
  });
  const [isEditing, setIsEditing] = useState(false);
  const [showFinished, setShowFinished] = useState(false);
  // Add / Save Todo
  const handleAdd = () => {
    if (todo.trim() === "") return;

    setTodos([...todos, { todo, isCompleted: false, id: Date.now() }]);

    setTodo("");

    // Change Save back to Add Todo
    setIsEditing(false);
  };

  // Edit Todo
  const handleEdit = (id) => {
    const selectedTodo = todos.find((item) => item.id === id);

    setTodo(selectedTodo.todo);

    const newTodos = todos.filter((item) => item.id !== id);

    setTodos(newTodos);

    setIsEditing(true);
  };

  // Delete Todo
  const handleDelete = (id) => {
    const newTodos = todos.filter((item) => {
      return item.id !== id;
    });

    setTodos(newTodos);
  };

  const handleCheckbox = (id) => {
    const newTodos = todos.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          isCompleted: !item.isCompleted,
        };
      }

      return item;
    });

    setTodos(newTodos);
  };


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const filteredTodos = todos.filter((item) => {
    if (showFinished) {
      return true;
    }

    return item.isCompleted === false;
  });

  return (
    <div className="min-h-screen bg-linear-to-br from-cyan-100 to-blue-100">
      <Navbar />

      <div className="container mx-auto max-w-3xl my-10 bg-white rounded-2xl shadow-lg p-8">
        {/* Add Todo Section */}
        <h1 className="text-3xl font-bold text-slate-800 mb-6">
          {isEditing ? "Edit Todo" : "Add Todo"}
        </h1>

        <div className="flex gap-4 mb-10">
          <input
            type="text"
            placeholder="Enter your task..."
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-cyan-400"
          />

          <button
            onClick={handleAdd}
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            {isEditing ? "Save" : "Add Todo"}
          </button>
        </div>
        <button
          onClick={() => setShowFinished(!showFinished)}
          className="mb-6 bg-slate-700 hover:bg-slate-800 text-white px-5 py-2 rounded-xl font-medium transition"
        >
          {showFinished ? "Show Unfinished" : "Show All"}
        </button>

        {/* Your Todos Section */}
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Your Todos</h2>

        {filteredTodos.length === 0 ? (
          <div className="bg-slate-100 text-slate-500 text-center py-6 rounded-xl">
            Nothing is here ✨
          </div>
        ) : (
          filteredTodos
            .map((item) => {
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-slate-100 p-5 rounded-xl mb-4"
                >
                  {/* Checkbox + Todo Text */}
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={item.isCompleted}
                      onChange={() => handleCheckbox(item.id)}
                      className="w-5 h-5 cursor-pointer"
                    />

                    <p
                      className={`text-slate-800 font-medium ${
                        item.isCompleted ? "line-through text-slate-400" : ""
                      }`}
                    >
                      {item.todo}
                    </p>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleEdit(item.id)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg font-medium transition"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })
        )}
      </div>
    </div>
  );
}

export default App;
