import { useState } from "react";

export const EditTodoInput = ({ todo, categories, editTodo, closeEdit }) => {
  const [text, setText] = useState(todo.text);
  const [category, setCategory] = useState(todo.category);

  const handleSave = () => {
    const selected = categories.find((c) => c.name === category);
    editTodo(todo.id, todo.docId, text, selected.name, selected.color);
    closeEdit();
  };

  return (
    <div className="edit-todo-container">
      <input
        type="text"
        className="todo-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Görev giriniz"
      />
      <select
        className="category-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map((c) => (
          <option key={c.name} value={c.name}>
            {c.name}
          </option>
        ))}
      </select>
      <button className="add-btn" onClick={handleSave}>
        Güncelle
      </button>
    </div>
  );
};
