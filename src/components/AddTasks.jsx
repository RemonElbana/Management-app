    import { useState } from "react";

    export default function NewTask({ add, tasks, clearTask }) {
        const [newTaskText, setNewTaskText] = useState("");
    
        function handleInputChange(event) {
        setNewTaskText(event.target.value);
        }
    
        function handleAddTask() {
        if (newTaskText.trim()) {
            add(newTaskText);  // Add the task only to the selected project
            setNewTaskText(""); // Clear the input after adding
        }
        }
    
        return (
        <article className="mt-20 w-4/5">
            <h2 className="text-4xl uppercase font-bold mb-8 text-neutral-950">Tasks</h2>
            <div className="flex justify-between items-center mb-8">
            <input
                type="text"
                onChange={handleInputChange}
                value={newTaskText}
                className="w-4/5 p-4 text-xl bg-gray-200 rounded-sm border-b-2 border-gray-300 focus:border-gray-500 focus:outline-none"
                placeholder="Enter Task"
            />
            <button
                className="bg-yellow-950 text-orange-200 rounded-md py-3 px-4 text-xl hover:bg-yellow-900 hover:text-orange-100"
                onClick={handleAddTask}
            >
                Add Task
            </button>
            </div>
            <article>
            {tasks.map((task) => (
                <div key={task.id} className="rounded-md mb-2 text-xl bg-stone-200 p-3 flex justify-between font-bold text-stone-600">
                {task.text}
                <span
                    className="hover:text-red-600 cursor-pointer text-md font-medium"
                    onClick={() => clearTask(task.id)}  // Pass task id to clearTask
                >
                    Clear
                </span>
                </div>
            ))}
            </article>
        </article>
        );
    }
    