import React, { useState, useEffect } from "react";

const ToDoList = () => {

    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("tasks");
        return savedTasks ? JSON.parse(savedTasks) : [];
    });
    const [newTask, setNewTask] = useState("");


    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function addTask() {
        if (newTask.trim() !== "") {
            const taskObject = {
                id: Date.now(),
                text: newTask,
                completed: false
            };
            setTasks(t => [...t, taskObject]);
            setNewTask("");
        }
    }

    function deleteTask(id) {
        setTasks(t => t.filter(task => task.id !== id));
    }

    function toggleComplete(id) {
        setTasks(t => t.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    }

    function moveTaskUp(index) {
        if (index === 0) return;
        const updated = [...tasks];
        [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
        setTasks(updated);
    }

    function moveTaskDown(index) {
        if (index === tasks.length - 1) return;
        const updated = [...tasks];
        [updated[index + 1], updated[index]] = [updated[index], updated[index + 1]];
        setTasks(updated);
    }

    return (
        <div className="to-do-list">
            <h1>My Tasks</h1>
            <div className="input-container">
                <input
                    type="text"
                    placeholder="Add Task"
                    value={newTask}
                    onChange={handleInputChange}
                    onKeyPress={(e) => e.key === 'Enter' && addTask()}
                />
                <button className="add-button" onClick={addTask}>Add</button>
            </div>
            <ol>
                {tasks.map((task, index) => (
                    <li key={task.id}>
                        <span
                            className={`text ${task.completed ? "completed" : ""}`}
                            onClick={() => toggleComplete(task.id)}
                        >
                            {task.text}
                        </span>
                        <button className="move-button" onClick={() => moveTaskUp(index)}>☝️</button>
                        <button className="move-button" onClick={() => moveTaskDown(index)}>👇</button>
                        <button className="delete-button" onClick={() => deleteTask(task.id)}>💥</button>
                    </li>
                ))}
            </ol>
        </div>
    );
};

export default ToDoList;