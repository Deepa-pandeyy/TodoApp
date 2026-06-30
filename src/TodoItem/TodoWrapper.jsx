import { useState } from "react";
import CreateTodo from "./CreateTodo/CreateTodo";
import DisplayTodo from "./DisplayTodo/DisplayTodo";
import style from "./TodoWrapper.module.css"
const TodoWrapper = () => {
  const [todo, setTodo] = useState("");
  const [allTodo, setAllTodo] = useState(() => {
    let todos = localStorage.getItem("todos");
    return todos ? JSON.parse(todos) : [];
  });
  const [editItem, setEditItem] = useState(null);
  console.log(allTodo);
  const handleCreateTodo = (e) => {
    e.preventDefault();
    console.log("todo created");
    if (editItem) {
      const updatedItem = allTodo.map((ele) => {
        if (ele.id === editItem) {
          return { ...ele, text: todo.trim() };
        }
        return ele;
      });
      setAllTodo(updatedItem);
      localStorage.setItem("todos", JSON.stringify(updatedItem));
      setEditItem(null);
      setTodo("");
      return;
    }
    const newTodo = {
      id: Date.now(),
      text: todo.trim(),
    };
    console.log(newTodo);
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.push(newTodo);
    localStorage.setItem("todos", JSON.stringify(todos));
    setAllTodo(todos);
    setTodo("");
  };
  const handleDeleteTodo = (id) => {
    const todos = [...allTodo];
    const todoToBeDeleted = todos.filter((ele) => ele.id !== id);
    setAllTodo(todoToBeDeleted);
    localStorage.setItem("todos", JSON.stringify(todoToBeDeleted));
  };
  const handleEditTodo = (id) => {
    const todos = [...allTodo];
    const todoToBeEdited = todos.find((ele) => ele.id === id);
    setTodo(todoToBeEdited.text);
    setEditItem(id);
  };
  return (
    <>
      <h1 className={style.heading}>Todo App</h1>
      <CreateTodo
        todo={todo}
        setTodo={setTodo}
        handleCreateTodo={handleCreateTodo}
        editItem={editItem}
      />
      <DisplayTodo
        allTodo={allTodo}
        handleDeleteTodo={handleDeleteTodo}
        handleEditTodo={handleEditTodo}
      />
    </>
  );
};
export default TodoWrapper;
