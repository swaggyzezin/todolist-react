import { useState } from "react";

const initialList = [
  {
    text: "Learn React",
    complete: false,
    id: 1,
  },
];

function App() {
  const [toDoItems, setToDoItems] = useState(initialList);

  function handleAddTodo(item) {
    setToDoItems([...toDoItems, item]);
  }

  return (
    <div>
      <TodoAdd onAddtext={handleAddTodo} />
      <TodoList toDoItems={toDoItems} />
    </div>
  );
}

function TodoAdd({ onAddtext }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!text) return;

    const newItem = { text, complete: false, id: Math.random() };
    onAddtext(newItem);

    setText("");
  }

  return (
    <form>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" onClick={handleSubmit}>
        Add
      </button>
    </form>
  );
}

function TodoList({ toDoItems }) {
  return (
    <ul>
      {toDoItems.map((item) => (
        <TodoItem key={item.id} item={item} />
      ))}
    </ul>
  );
}

function TodoItem({ item }) {
  const [completed, setCompleted] = useState(false);

  function onComplete() {
    setCompleted((cur) => !cur);
  }

  return (
    <li>
      <input type="checkbox" checked={completed} onChange={onComplete} />
      <label>{item.text}</label>
    </li>
  );
}

export default App;
