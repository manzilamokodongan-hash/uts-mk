import { useState, useEffect } from "react";
import "./App.css"; // kita pakai file CSS terpisah untuk styling

const API_URL = "http://localhost:5000";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/todos`)
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  const addTodo = () => {
    if(input.trim() === "") return;

    fetch(`${API_URL}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ todo: input })
    })
    .then(() => {
      setTodos([...todos, { todo: input }]);
      setInput("");
    })
    .catch(err => console.log(err));
  };

  const deleteTodo = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  return (
    <div className="container">
      <h1>My Todo List</h1>
      <div className="input-area">
        <input 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          placeholder="Tulis tugas..." 
        />
        <button onClick={addTodo}>Tambah</button>
      </div>
      <ul>
        {todos.map((t, i) => (
          <li key={i}>
            {t.todo}
            <button onClick={() => deleteTodo(i)}>Hapus</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
