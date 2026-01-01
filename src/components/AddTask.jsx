import React, { useContext, useState } from 'react'
import { ToDoContext } from './context';
import { useNavigate } from 'react-router-dom';

const AddTask = () => {
    const [text, setText] = useState("");
    const { todo, addTask } = useContext(ToDoContext)

    const nav = useNavigate()
    return (
        <div>
            <form onSubmit={(e) => {
                e.preventDefault();
                if (text.trim() === "") { return; }
                addTask(text)
                setText("")
                nav("/todo")
            }}>
                <input type="text" onChange={(e) => {
                    setText(e.target.value)
                }} />
                <button type='submit'>Add Task</button>
            </form>
        </div>
    )
}

export default AddTask
