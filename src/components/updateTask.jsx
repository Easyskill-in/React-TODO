import React, { useContext, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { ToDoContext } from './context';

const UpdateTask = () => {

    const { todo, updateTask } = useContext(ToDoContext)

    const { id } = useParams()

    const numericId = Number(id);
    const data = todo.find(x => x.id === numericId);
    if (!data) {
        return <h2>Task not found</h2>;
    }

    const [text, setText] = useState(data ? data.task : "");
    console.log(data)

    const nav = useNavigate()
    return (
        <div>
            <form onSubmit={(e) => {
                e.preventDefault();
                updateTask(numericId, text)
                setText("")
                nav("/todo")
            }}>
                <input type="text" value={text} onChange={(e) => {
                    setText(e.target.value)
                }} />
                <button type='submit'>Update Task</button>
            </form>
        </div>
    )
}

export default UpdateTask
