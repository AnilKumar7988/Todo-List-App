import React, { useState } from "react";
import ToDoItem from "./ToDoItem";


const ToDoList = () => {
  let [todolist, setTodolist] = useState([]);
  let [idCounter,setIdCounter] = useState(1);

  function saveToDoList(event) {
    let taskName = document.querySelector("#taskName").value.trim();

    if (taskName === "") {
      alert("Task cannot be empty");
      return;
    }
    const isDuplicate = todolist.some((task)=> task.name === taskName);
    if (isDuplicate) {
      alert("This task already exists.");
      return;
    } 

    const newTask = {
      id:idCounter,
      name:taskName,
    };
    setTodolist([...todolist,newTask]);
    setIdCounter(idCounter + 1);

      document.querySelector("#taskName").value = "";
    }
  
  function deleteTask(taskId) {
    let updatedList = todolist.filter((task) => task.id !== taskId);
    setTodolist(updatedList);
  }
function editTask(taskId, newName) {
  if (newName.trim() === "") {
    alert("Task cannot be empty");
    return;
  }

  const isDuplicate = todolist.some(
    (task) => task.name === newName && task.id !== taskId
  );

  if (isDuplicate) {
    alert("Task already exists.");
    return;
  }

  const updatedTasks = todolist.map((task) => {
    if (task.id === taskId) {
      return { ...task, name: newName };
    }
    return task;
  });

  setTodolist(updatedTasks);
}

function toggleComplete(taskId) {
  const updatedList = todolist.map((task) => {
    if (task.id === taskId) {
      return { ...task, isCompleted: !task.isCompleted };
    }
    return task;
  });
  setTodolist(updatedList);
}

  return (
    <div>
      <form className="w-full max-w-4xl  flex flex-col sm:flex-row gap-2 px-4">
        <input
          type="text"
          id="taskName"
          placeholder="Enter a new task........."
          className="w-lg border m-1 p-2 rounded text-xl"
        />
        <button
          type="button"
          className="border p-2 m-1 font-bold rounded"
          onClick={saveToDoList}
        >
          Save
        </button>
      </form>
      <div className="toDoItems w-[1170px] mt-5 ">
        <ul className="m-0 p-0 list-none">
          {todolist.map((task, index) => (
            <ToDoItem key={task.id} task={task} onDelete={deleteTask} onEdit={editTask} onToggleComplete = {toggleComplete} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ToDoList;
