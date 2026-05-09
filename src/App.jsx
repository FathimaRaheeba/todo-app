import { useState } from 'react'

import './App.css'

function App() {
 
 const [task, setTask] = useState("")
 const [tasks,setTasks]=useState([])

//  add task
 const addTask=()=>{
  if(task===""){
    return
  }
    setTasks([...tasks,task])
    setTask("")
 }

//  delete task
const deleteTask=(indexValue)=>{
  const updatedTasks =tasks.filter((item,index)=>{
    return index!==indexValue
  })
  setTasks(updatedTasks)
}

  return (
    
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

  <div className="bg-white p-6 rounded-xl shadow-md w-[450px]">

     <h1 className='text-4xl font-bold text-center'>
       Todo List</h1>

     <div className='flex justify-center gap-3 mt-5'>

     <input type='text'
      placeholder='Enter task'
      className='border p-2 rounded w-72'
      value={task}
      onChange={(e)=>setTask(e.target.value)}
      onKeyDown={(e)=>{
        if(e.key==="Enter"){
          addTask()
          }
          }}/> 

     <button
      className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded"
     onClick={addTask}>
      Add
      </button>

     </div>

     <div className='mt-5'>
      
        {
    tasks.length === 0 ? (

      <h2 className="text-center text-gray-500">
        No tasks added
      </h2>

    ) : (
        tasks.map((item,index)=>(
        
          <div
          key={index}
          className="bg-white border border-gray-300 p-3 rounded w-80 mx-auto mt-3 flex justify-between">
            <h2>{item}</h2>

           
            <button
            className="bg-red-500 hover:bg-red-600 text-white px-2 rounded"
          onClick={() => deleteTask(index)}>
            Delete
          </button>
          </div>
        ))
      )
      }

     </div>
     </div>
     </div>
   
  )
}

export default App
