import React from "react";
import { FiEdit } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";

type TodoItem = {
  text: string;
  completed: boolean;
};
type FilterType = "all" | "active" | "completed";

const Todo = () => {
  const [todos, setTodos] = React.useState<TodoItem[]>([]);

  const [input, setInput] = React.useState("");
  const [isEditing, setIsEditing] = React.useState<number | null>(null);
  const [filter, setFilter] = React.useState<FilterType>("all");
  const [search, setSearch] = React.useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input) return;

    if (isEditing !== null) {
      const updatedTodos = todos.map((todo, index) =>
        index === isEditing ? { ...todo, text: input } : todo
      );
      setTodos(updatedTodos);
      setIsEditing(null);
    } else {
      setTodos([...todos, { text: input, completed: false }]);
    }

    setInput("");
  };

  const filteredTodos = todos.filter((todo) => {
    const matchFilter =
      filter === "all"
        ? true
        : filter === "active"
        ? !todo.completed
        : todo.completed;

    const matchSearch = todo.text.toLowerCase().includes(search.toLowerCase());

    return matchFilter && matchSearch;
  });

  const handleEdit = (index: number) => {
    setInput(todos[index].text);
    setIsEditing(index);
  };

  const handleDelete = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const handleComplete = (index: number) => {
    const updatedTodos = todos.map((todo, i) =>
      i === index ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  };

  return (
    <div className="min-h-screen  flex items-center justify-center text-white px-4">
      <div className="w-full max-w-md bg-zinc-900 p-6 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6">
          📝 Todo App {todos.length}
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            placeholder="Enter todo..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
            required
          />
          <button
            type="submit"
            className={`px-4 py-2 rounded-lg font-medium transition ${
              isEditing !== null
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {isEditing !== null ? "Update" : "Add"}
          </button>
        </form>
        {/* Filters */}

        <div className="flex justify-center gap-2 mt-4">
          {["all", "active", "completed"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type as FilterType)}
              className={`px-3 py-1 rounded-lg text-sm capitalize transition ${
                filter === type
                  ? "bg-blue-500 text-white"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <div className="mt-6 space-y-3">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search todos..."
            className="w-full px-4 py-2 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Todo List */}
        <div className="mt-6 space-y-3">
          {filteredTodos.length === 0 && (
            <p className="text-center text-zinc-400">No todos</p>
          )}

          {filteredTodos.map((todo, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-zinc-800 px-4 py-3 rounded-lg hover:bg-zinc-700 transition
            
              "
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="mr-3"
                  onClick={() => handleComplete(index)}
                />
                <span
                  className={`wrap-break-word ${
                    todo.completed ? "line-through text-zinc-400" : "text-white"
                  }`}
                >
                  {todo.text}
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => handleEdit(index)}
                  disabled={todo.completed}
                  className={`${
                    todo.completed
                      ? "text-zinc-500 cursor-not-allowed"
                      : "text-blue-400 hover:text-blue-300"
                  }`}
                >
                  <FiEdit size={18} />
                </button>
                <button
                  onClick={() => handleDelete(index)}
                  className="text-red-400 hover:text-red-300"
                >
                  <MdDeleteOutline size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Todo;
