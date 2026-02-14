import { useState } from "react";
import { EditTodoInput } from "./edit-todo-input";

const TodoItem = ({ todo, editTodo, onDelete, toggleTodo, categories }) => {
  const [isEditing, setIsEditing] = useState(false);
  

  return (
    <div
      className={`todo-item ${todo.completed ? "completed" : ""}`}
      onDoubleClick={() => setIsEditing(true)}
    >
      <div className="todo-content">
        {isEditing ? (
          <EditTodoInput
            todo={todo}
            categories={categories}
            editTodo={editTodo}
            closeEdit={() => setIsEditing(false)}
          />
        ) : (
          <>
            <button
              className={`todo-checkbox ${todo.completed ? "checked" : ""}`}
              onClick={() => toggleTodo(todo.id)}
            >
              {todo.completed && <span className="checkmark">✓</span>}
            </button>

            <span
              className={`todo-text ${todo.completed ? "strikethrough" : ""}`}
            >
              {todo.text}
            </span>

            <span
              className="todo-category"
              style={{ backgroundColor: todo.categoryColor }}
            >
              {todo.category}
            </span>

            <button
              className="delete-btn"
              title="Delete Task"
              onClick={() => {
                if (window.confirm("Silmek istediğine emin misin?")) {
                  onDelete(todo.id);
                }
              }}
            >
              x
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export { TodoItem };
