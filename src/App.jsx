import React from 'react'
import { Route, Routes } from 'react-router-dom'
import ToDo from './components/ToDo'
import AddTask from './components/AddTask'
import UpdateTask from './components/updateTask'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<h1>Hello H1</h1>} />
        <Route path='/todo' element={<ToDo />} />
        <Route path='/add' element={<AddTask />} />
        <Route path='/update/:id' element={<UpdateTask />} />
      </Routes>
    </div>
  )
}

export default App
