import React, { useContext } from 'react'
import { ToDoContext } from './context'
import { Link, useNavigate } from 'react-router-dom'

const ToDo = () => {
    const nav = useNavigate()
    const { todo, removeTask } = useContext(ToDoContext)

    // console.log(data)
    return (
        <div>
            <Link to="/add">go to add Task</Link>
            <ul>
                {todo.map((value, index) => (
                    <li key={value.id}>{value.task} 
                     <button onClick={() => {
                        removeTask(value.id)
                    }}>Remove</button> 
                    <button onClick={() => {
                        nav(`/update/${value.id}`)
                    }}>   update Task</button></li>
                ))
                }
            </ul >
        </div >
    )
}

export default ToDo
