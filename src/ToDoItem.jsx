import React, { useState } from "react";
import ToDoList from "./ToDoList";


const ToDoItem = ({ task, onDelete, onEdit, onToggleComplete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(task.name);

  function handleUpdate() {
    let trimmedTask = editedTask.trim();

    if (trimmedTask === "") {
      alert("Task cannot be empty");
      return;
    }

    onEdit(task.id, trimmedTask);
    setIsEditing(false);
  }
  return (
    <div className="mx-3  bg-cyan-100">
      <li className="bg-blue-900 text-white font-bold text-lg mb-4 p-4 rounded flex flex-col md:flex-row md:justify-between md:items-center gap-3">
        {!isEditing && (
          <>
            <span className={`break-words flex-1 ${task.isCompleted ? "line-through text-gray-400" : ""}`}>

              {task.name}
            </span>

            <div className="flex flex-wrap gap-2 md:ml-4">
              <button
                onClick={() => onToggleComplete(task.id)}
                className={`px-3 py-1 text-sm rounded font-semibold ${
                  task.isCompleted
                    ? "bg-green-200 text-green-800 hover:bg-green-300"
                    : "bg-green-500 text-white hover:bg-green-600"
                }`}
              >
                {task.isCompleted ? "Undo" : "Done"}
              </button>
               <button
              onClick={() => setIsEditing(true)}
              className="bg-yellow-500 text-white px-3 py-1 text-sm rounded hover:bg-yellow-600"
            >
              Edit
            </button>

              <button
              onClick={() => onDelete(task.id)}
              className="text-white-500  hover:text-amber-50 text-sm rounded px-3 py-1  bg-red-600"
              aria-label="Delete"
            >
             Delete
            </button>
            </div>
          </>
        )}

        {isEditing && (
        <div className="w-full flex flex-col md:flex-row items-center gap-2">
          <input
            type="text"
            value={editedTask}
            onChange={(e) => setEditedTask(e.target.value)}
            className="text-white border-2 border-white px-2 py-1 rounded w-full md:w-2/3"
          />
          <div className="flex flex-wrap gap-2">
            <button
              className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
              onClick={handleUpdate}
            >
              Update
            </button>
            <button
              className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </li>
    </div>
  );
};

export default ToDoItem;