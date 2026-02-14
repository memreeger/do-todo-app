import React, { useEffect, useState } from "react";
import "./styles.css";
import { TodoInput } from "./todo-input";
import { TodoItem } from "./todo-item";
import { addData, deleteData } from "../../services/firebase";
import { firebaseDB } from "../../config/firebase";
import { collection, query, onSnapshot, doc, updateDoc } from "firebase/firestore";

const categories = [
  { name: "Work", color: "#2196F3" },
  { name: "Study", color: "#FF9800" },
  { name: "Sports", color: "#9C27B0" },
  { name: "Groceries", color: "#4CAF50" },
  { name: "Personal", color: "#E91E63" },
];

const defaultCategory = categories[0];

const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [newCategory, setNewCategory] = useState(defaultCategory.name);
  const [newCategoryColor, setNewCategoryColor] = useState(defaultCategory.color);

  useEffect(() => {
    const q = query(collection(firebaseDB, "todos"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const tempTodos = [];
      querySnapshot.forEach((doc) => {
        tempTodos.push({ ...doc.data(), docId: doc.id });
      });
      setTodos(tempTodos);
    });

    return () => unsubscribe();
  }, []);

  const addTodo = async () => {
    if (!newTask.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: newTask,
      completed: false,
      category: newCategory,
      categoryColor: newCategoryColor,
    };

    await addData("todos", newTodo);
    setNewTask("");
  };

  const editTodo = async (id, docId, text, category, color) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text, category, categoryColor: color } : todo
      )
    );

    if (docId) {
      const todoRef = doc(firebaseDB, "todos", docId);
      await updateDoc(todoRef, {
        text,
        category,
        categoryColor: color,
      });
    }
  };

  const deleteTodo = async (id) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    await deleteData("todos", todo.docId);
  };

  const toggleTodo = async (id) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

    if (todo.docId) {
      const todoRef = doc(firebaseDB, "todos", todo.docId);
      await updateDoc(todoRef, { completed: !todo.completed });
    }
  };

  const handleCategoryChange = (categoryName) => {
    const selected = categories.find((cat) => cat.name === categoryName);
    if (!selected) return;
    setNewCategory(selected.name);
    setNewCategoryColor(selected.color);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") addTodo();
  };

  // Tamamlanmış ve tamamlanmamış görevleri ayıralım
  const completedTodos = todos.filter((todo) => todo.completed);
  const remainingTodos = todos.filter((todo) => !todo.completed);

  return (
    <div className="todo-app">
      <div className="todo-container">
        <h1 className="todo-title">Tüm Görevler</h1>

        <TodoInput
          newTask={newTask}
          setNewTask={setNewTask}
          addTodo={addTodo}
          handleKeyPress={handleKeyPress}
          categories={categories}
          newCategory={newCategory}
          handleCategoryChange={handleCategoryChange}
        />

        {/* Tamamlanmamış görevler */}
        <div className="todo-list">
          {remainingTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              editTodo={editTodo}
              onDelete={deleteTodo}
              toggleTodo={toggleTodo}
              categories={categories}
            />
          ))}
        </div>

        {/* Tamamlanmış görevler */}
        <div className="todo-list" style={{ marginTop: '10px' }}>
          {completedTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              editTodo={editTodo}
              onDelete={deleteTodo}
              toggleTodo={toggleTodo}
              categories={categories}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TodoApp;
