import { createContext, useContext, useState } from "react";


const ToDoContext = createContext()

function TodoProvider({ children }) {



    const [todo, setTodo] = useState([])

    function addTask(task) {
        setTodo([...todo, { id: Date.now(), task }])
    }

    function removeTask(id) {
        setTodo(todo.filter((value, index) => value.id !== id))
    }

    function updateTask(id, newTask) {
        console.log(id, newTask)
        setTodo(todo.map((value) => value.id === id ? { ...value, task: newTask } : value))
    }



    return (<ToDoContext.Provider value={{ todo, addTask, removeTask, updateTask }}>
        {children}
    </ToDoContext.Provider>)
}



export { ToDoContext };


export default TodoProvider;